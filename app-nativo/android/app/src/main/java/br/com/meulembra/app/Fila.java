package br.com.meulembra.app;

import android.content.ClipData;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Build;
import android.os.Parcelable;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Fila de ações que chegam de fora do app (atalhos do ícone, toque no widget, "Compartilhar" de outros apps,
 * botões da tela de alarme). Fica guardada no aparelho até o app (o lado web) buscar com Lembra.pegaAcoes(),
 * então nada se perde se o app estiver fechado quando a pessoa toca.
 */
final class Fila {
    static final String PREFS = "lembra_acoes";
    static final String EXTRA_ACAO = "lembra_acao";
    static final String EXTRA_URL = "lembra_url";
    static final String EXTRA_ID = "lembra_id";
    private static final String LIDO = "lembra_lido";
    private static final long MAX_BYTES = 12L * 1024 * 1024;

    private Fila() {}

    static synchronized void poe(Context c, JSONObject acao) {
        try {
            SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            JSONArray velho = new JSONArray(p.getString("fila", "[]"));
            JSONArray novo = new JSONArray();
            // guarda no máximo as 30 mais recentes (e nada com mais de 2 dias)
            long agora = System.currentTimeMillis();
            for (int i = Math.max(0, velho.length() - 29); i < velho.length(); i++) {
                JSONObject a = velho.optJSONObject(i);
                if (a != null && agora - a.optLong("em", agora) < 2L * 86400000L) novo.put(a);
            }
            acao.put("em", agora);
            novo.put(acao);
            p.edit().putString("fila", novo.toString()).apply();
        } catch (Exception ignored) {
            // segue: uma ação perdida não pode derrubar o app
        }
        LembraPlugin.avisa();
    }

    static synchronized JSONArray tira(Context c) {
        SharedPreferences p = c.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        try {
            JSONArray a = new JSONArray(p.getString("fila", "[]"));
            p.edit().remove("fila").apply();
            return a;
        } catch (Exception e) {
            p.edit().remove("fila").apply();
            return new JSONArray();
        }
    }

    /** Lê o que veio no Intent (uma vez só) e põe na fila. Arquivos compartilhados são copiados fora da thread principal. */
    static void leIntent(final Context ctx, final Intent intent) {
        if (intent == null || intent.getBooleanExtra(LIDO, false)) return;
        final String acao = intent.getStringExtra(EXTRA_ACAO);
        final String tipo = intent.getAction();
        if (acao == null && !Intent.ACTION_SEND.equals(tipo) && !Intent.ACTION_SEND_MULTIPLE.equals(tipo)) return;
        intent.putExtra(LIDO, true);
        if (acao != null) {
            try {
                JSONObject a = new JSONObject();
                a.put("tipo", acao);
                if (intent.getStringExtra(EXTRA_URL) != null) a.put("url", intent.getStringExtra(EXTRA_URL));
                if (intent.getStringExtra(EXTRA_ID) != null) a.put("id", intent.getStringExtra(EXTRA_ID));
                poe(ctx, a);
            } catch (Exception ignored) {
                // sem ação
            }
            return;
        }
        final Context app = ctx.getApplicationContext();
        new Thread(() -> {
            try {
                JSONObject a = new JSONObject();
                a.put("tipo", "compartilhar");
                CharSequence texto = intent.getCharSequenceExtra(Intent.EXTRA_TEXT);
                String assunto = intent.getStringExtra(Intent.EXTRA_SUBJECT);
                if (texto != null) a.put("texto", texto.toString());
                if (assunto != null) a.put("assunto", assunto);
                JSONArray arquivos = new JSONArray();
                for (Uri u : uris(intent)) {
                    if (arquivos.length() >= 4) break;
                    JSONObject f = copia(app, u);
                    if (f != null) arquivos.put(f);
                }
                if (arquivos.length() > 0) a.put("arquivos", arquivos);
                if (texto == null && assunto == null && arquivos.length() == 0) return;
                poe(app, a);
            } catch (Exception ignored) {
                // sem ação
            }
        }).start();
    }

    @SuppressWarnings("deprecation")
    private static List<Uri> uris(Intent i) {
        List<Uri> out = new ArrayList<>();
        try {
            if (Intent.ACTION_SEND_MULTIPLE.equals(i.getAction())) {
                ArrayList<Parcelable> l = i.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
                if (l != null) for (Parcelable p : l) if (p instanceof Uri) out.add((Uri) p);
            } else {
                Parcelable p = i.getParcelableExtra(Intent.EXTRA_STREAM);
                if (p instanceof Uri) out.add((Uri) p);
            }
        } catch (Exception ignored) {
            // sem arquivos
        }
        if (out.isEmpty() && i.getClipData() != null) {
            ClipData cd = i.getClipData();
            for (int k = 0; k < cd.getItemCount(); k++) if (cd.getItemAt(k).getUri() != null) out.add(cd.getItemAt(k).getUri());
        }
        return out;
    }

    /** Copia a imagem compartilhada para a pasta do app (o app lê depois e apaga o que tiver mais de 1 dia). */
    private static JSONObject copia(Context c, Uri u) {
        try {
            String mime = c.getContentResolver().getType(u);
            if (mime == null || !mime.startsWith("image/")) return null;
            File dir = new File(c.getFilesDir(), "compartilhado");
            if (!dir.exists() && !dir.mkdirs()) return null;
            File[] velhos = dir.listFiles();
            if (velhos != null) for (File v : velhos) if (System.currentTimeMillis() - v.lastModified() > 86400000L) v.delete();
            String ext = mime.contains("png") ? ".png" : mime.contains("webp") ? ".webp" : mime.contains("gif") ? ".gif" : ".jpg";
            File f = new File(dir, System.currentTimeMillis() + "_" + Math.abs(u.hashCode() % 10000) + ext);
            long total = 0;
            try (InputStream in = c.getContentResolver().openInputStream(u); FileOutputStream out = new FileOutputStream(f)) {
                if (in == null) return null;
                byte[] buf = new byte[64 * 1024];
                int n;
                while ((n = in.read(buf)) > 0) {
                    total += n;
                    if (total > MAX_BYTES) { out.close(); f.delete(); return null; }
                    out.write(buf, 0, n);
                }
            }
            JSONObject o = new JSONObject();
            o.put("caminho", f.getAbsolutePath());
            o.put("tipo", mime);
            o.put("tamanho", total);
            return o;
        } catch (Exception e) {
            return null;
        }
    }

    /** Intent que abre o app com uma ação (atalhos, widget, alarme). */
    static Intent abre(Context c, String acao, String url, String id) {
        Intent i = new Intent(c, MainActivity.class);
        i.setAction("br.com.meulembra.app.ABRIR");
        i.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        i.putExtra(EXTRA_ACAO, acao);
        if (url != null) i.putExtra(EXTRA_URL, url);
        if (id != null) i.putExtra(EXTRA_ID, id);
        // dado único por destino: o Android não reaproveita o PendingIntent de outro item
        i.setData(Uri.parse("lembra-interno://" + acao + "/" + (id != null ? id : url != null ? Uri.encode(url) : "")));
        return i;
    }

    static boolean apiAtLeast(int v) { return Build.VERSION.SDK_INT >= v; }
}
