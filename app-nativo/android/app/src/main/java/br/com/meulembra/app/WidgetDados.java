package br.com.meulembra.app;

import android.content.Context;
import android.graphics.Color;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * O que o widget mostra. O app grava aqui (sem internet) alguns dias de compromissos de uma vez,
 * então à meia-noite o widget já troca para o dia novo mesmo com o app fechado.
 */
final class WidgetDados {
    static final String PREFS = "lembra_widget";
    static final Locale BR = new Locale("pt", "BR");

    static final class Item {
        String id, hora, titulo, sub, url;
        int cor;
        boolean feito, passou;
    }

    private WidgetDados() {}

    static void grava(Context c, String json) {
        c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("dados", json).apply();
    }

    static String chave(Calendar d) {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(d.getTime());
    }

    static boolean temDados(Context c) {
        return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).contains("dados");
    }

    /** Compromissos de hoje, já na ordem (dia todo primeiro, depois por horário). */
    static List<Item> deHoje(Context c) {
        List<Item> out = new ArrayList<>();
        Calendar agora = Calendar.getInstance();
        String hoje = chave(agora);
        int minAgora = agora.get(Calendar.HOUR_OF_DAY) * 60 + agora.get(Calendar.MINUTE);
        try {
            JSONObject raiz = new JSONObject(c.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString("dados", "{}"));
            JSONObject dias = raiz.optJSONObject("dias");
            JSONArray arr = dias == null ? null : dias.optJSONArray(hoje);
            if (arr == null) return out;
            for (int i = 0; i < arr.length() && out.size() < 60; i++) {
                JSONObject o = arr.optJSONObject(i);
                if (o == null) continue;
                Item it = new Item();
                it.id = o.optString("id", "i" + i);
                it.hora = o.optString("h", "");
                it.titulo = o.optString("titulo", "");
                if (it.titulo.isEmpty()) it.titulo = "Compromisso";
                it.sub = o.optString("sub", "");
                it.url = o.optString("url", "");
                it.feito = o.optBoolean("feito", false);
                try { it.cor = Color.parseColor(o.optString("cor", "#FF6B1A")); } catch (Exception e) { it.cor = 0xFFFF6B1A; }
                if (it.hora.length() == 5) {
                    try {
                        int m = Integer.parseInt(it.hora.substring(0, 2)) * 60 + Integer.parseInt(it.hora.substring(3, 5));
                        it.passou = m + 30 < minAgora; // passou há mais de meia hora: fica mais clarinho
                    } catch (Exception ignored) { /* sem hora */ }
                }
                out.add(it);
            }
        } catch (Exception ignored) {
            // dados ruins: mostra vazio em vez de quebrar o widget
        }
        Collections.sort(out, (a, b) -> {
            String ha = a.hora.isEmpty() ? "00:00-" : a.hora, hb = b.hora.isEmpty() ? "00:00-" : b.hora;
            return ha.compareTo(hb);
        });
        return out;
    }

    static String dataLonga(Calendar d) {
        String s = new SimpleDateFormat("EEEE, d 'de' MMMM", BR).format(d.getTime());
        return s.isEmpty() ? s : Character.toUpperCase(s.charAt(0)) + s.substring(1);
    }

    static String dataCurta(Calendar d) {
        String s = new SimpleDateFormat("EEE, d MMM", BR).format(d.getTime()).replace(".", "");
        return s.isEmpty() ? s : Character.toUpperCase(s.charAt(0)) + s.substring(1);
    }
}
