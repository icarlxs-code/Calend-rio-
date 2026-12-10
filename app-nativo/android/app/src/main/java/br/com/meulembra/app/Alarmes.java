package br.com.meulembra.app;

import android.app.AlarmManager;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.ContentResolver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Alarme em tela cheia na hora do compromisso (opcional, desligado de fábrica).
 * O app manda a lista; aqui fica guardada e agendada no AlarmManager (volta sozinha depois de reiniciar o celular).
 */
final class Alarmes {
    static final String PREFS = "lembra_alarmes";
    static final String CANAL = "lembra-alarme";
    static final String DISPARA = "br.com.meulembra.app.ALARME";
    static final String SILENCIA = "br.com.meulembra.app.ALARME_SILENCIA";
    static final String CONCLUI = "br.com.meulembra.app.ALARME_CONCLUI";
    static final String ADIA = "br.com.meulembra.app.ALARME_ADIA";
    private static final int MAX = 40;

    private Alarmes() {}

    static boolean podeExato(Context c) {
        if (Build.VERSION.SDK_INT < 31) return true;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        return am != null && am.canScheduleExactAlarms();
    }

    private static SharedPreferences prefs(Context c) { return c.getSharedPreferences(PREFS, Context.MODE_PRIVATE); }

    static JSONArray lista(Context c) {
        try { return new JSONArray(prefs(c).getString("itens", "[]")); } catch (Exception e) { return new JSONArray(); }
    }

    private static void salva(Context c, JSONArray a) { prefs(c).edit().putString("itens", a.toString()).apply(); }

    static int req(String id) { return 0x3A000000 ^ id.hashCode(); }

    static PendingIntent piDispara(Context c, String id) {
        Intent i = new Intent(c, AlarmeReceiver.class).setAction(DISPARA).putExtra("id", id);
        i.setData(Uri.parse("lembra-alarme://" + Uri.encode(id)));
        return PendingIntent.getBroadcast(c, req(id), i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static PendingIntent piAcao(Context c, String acao, String id) {
        Intent i = new Intent(c, AlarmeReceiver.class).setAction(acao).putExtra("id", id);
        i.setData(Uri.parse("lembra-alarme://" + acao.hashCode() + "/" + Uri.encode(id)));
        return PendingIntent.getBroadcast(c, req(id) ^ acao.hashCode(), i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    /** Troca a lista inteira (o app sempre manda tudo de novo): cancela os velhos e agenda os novos. */
    static synchronized int substitui(Context c, String json) {
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        JSONArray velhos = lista(c);
        for (int i = 0; i < velhos.length(); i++) {
            JSONObject o = velhos.optJSONObject(i);
            if (o != null && am != null) am.cancel(piDispara(c, o.optString("id")));
        }
        JSONArray novos = new JSONArray();
        try {
            JSONArray a = new JSONArray(json);
            long agora = System.currentTimeMillis();
            for (int i = 0; i < a.length() && novos.length() < MAX; i++) {
                JSONObject o = a.optJSONObject(i);
                if (o == null || o.optString("id").isEmpty() || o.optLong("at") < agora - 60000) continue;
                novos.put(o);
            }
        } catch (Exception ignored) { /* lista vazia */ }
        salva(c, novos);
        for (int i = 0; i < novos.length(); i++) agenda(c, novos.optJSONObject(i));
        return novos.length();
    }

    static void reagendaTodos(Context c) {
        JSONArray a = lista(c);
        for (int i = 0; i < a.length(); i++) agenda(c, a.optJSONObject(i));
    }

    static void agenda(Context c, JSONObject o) {
        if (o == null) return;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        long at = o.optLong("at");
        if (at < System.currentTimeMillis() - 60000) return;
        String id = o.optString("id");
        PendingIntent pi = piDispara(c, id);
        try {
            if (podeExato(c)) {
                PendingIntent mostra = PendingIntent.getActivity(c, req(id) ^ 77, Fila.abre(c, "abrir", o.optString("url"), o.optString("ev")), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, mostra), pi);
            } else {
                am.setWindow(AlarmManager.RTC_WAKEUP, at, 60000, pi);
            }
        } catch (Exception e) {
            am.set(AlarmManager.RTC_WAKEUP, at, pi);
        }
    }

    static JSONObject item(Context c, String id) {
        JSONArray a = lista(c);
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o != null && id.equals(o.optString("id"))) return o;
        }
        return null;
    }

    static synchronized void remove(Context c, String id) {
        JSONArray a = lista(c), b = new JSONArray();
        for (int i = 0; i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o != null && !id.equals(o.optString("id"))) b.put(o);
        }
        salva(c, b);
    }

    /** Adiar: o mesmo alarme volta daqui a X minutos. */
    static synchronized long adia(Context c, String id, int minutos) {
        JSONObject o = item(c, id);
        if (o == null) return 0;
        long at = System.currentTimeMillis() + minutos * 60000L;
        try { o.put("at", at); o.put("adiado", true); } catch (Exception ignored) { /* nada */ }
        JSONArray a = lista(c), b = new JSONArray();
        for (int i = 0; i < a.length(); i++) {
            JSONObject x = a.optJSONObject(i);
            if (x != null && !id.equals(x.optString("id"))) b.put(x);
        }
        b.put(o);
        salva(c, b);
        agenda(c, o);
        return at;
    }

    static void canal(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null || nm.getNotificationChannel(CANAL) != null) return;
        NotificationChannel ch = new NotificationChannel(CANAL, "Alarme na hora", NotificationManager.IMPORTANCE_HIGH);
        ch.setDescription("Tela cheia na hora do compromisso, mesmo com o celular bloqueado");
        Uri som = Uri.parse(ContentResolver.SCHEME_ANDROID_RESOURCE + "://" + c.getPackageName() + "/" + R.raw.sininho);
        ch.setSound(som, new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
        ch.enableVibration(true);
        ch.setVibrationPattern(new long[] {0, 500, 300, 500, 300, 500});
        ch.setLockscreenVisibility(android.app.Notification.VISIBILITY_PUBLIC);
        ch.setBypassDnd(false);
        nm.createNotificationChannel(ch);
    }
}
