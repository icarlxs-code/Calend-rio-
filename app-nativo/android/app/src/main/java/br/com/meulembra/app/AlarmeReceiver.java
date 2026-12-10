package br.com.meulembra.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.widget.Toast;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONObject;

/** Dispara o alarme (aviso que abre em tela cheia) e trata Concluir / Adiar 10 min. */
public class AlarmeReceiver extends BroadcastReceiver {
    static int notifId(String id) { return 0x2B000000 ^ id.hashCode(); }

    @Override
    public void onReceive(Context c, Intent i) {
        String id = i.getStringExtra("id");
        String a = i.getAction();
        if (id == null || a == null) return;
        if (Alarmes.DISPARA.equals(a)) dispara(c, id, true);
        else if (Alarmes.SILENCIA.equals(a)) dispara(c, id, false);
        else if (Alarmes.CONCLUI.equals(a)) { conclui(c, id); }
        else if (Alarmes.ADIA.equals(a)) {
            long at = adia(c, id);
            if (at > 0) Toast.makeText(c, "Adiado para " + new SimpleDateFormat("HH:mm", Locale.US).format(new Date(at)), Toast.LENGTH_SHORT).show();
        }
    }

    static void conclui(Context c, String id) {
        JSONObject o = Alarmes.item(c, id);
        NotificationManagerCompat.from(c).cancel(notifId(id));
        if (o != null) {
            try {
                JSONObject acao = new JSONObject();
                acao.put("tipo", "feito");
                acao.put("id", o.optString("ev"));
                acao.put("data", o.optString("data"));
                Fila.poe(c, acao);
            } catch (Exception ignored) { /* nada */ }
        }
        Alarmes.remove(c, id);
        Toast.makeText(c, "Marcado como feito ✓", Toast.LENGTH_SHORT).show();
    }

    static long adia(Context c, String id) {
        NotificationManagerCompat.from(c).cancel(notifId(id));
        return Alarmes.adia(c, id, 10);
    }

    static boolean ativa(Context c, int nid) {
        if (Build.VERSION.SDK_INT < 23) return true;
        try {
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm == null) return false;
            for (android.service.notification.StatusBarNotification s : nm.getActiveNotifications()) if (s.getId() == nid) return true;
        } catch (Exception ignored) { /* nada */ }
        return false;
    }

    /** toca = primeira vez (som repetindo até a pessoa agir, por até 1 min e meio); senão, só deixa o aviso quieto na barra */
    static void dispara(Context c, String id, boolean toca) {
        JSONObject o = Alarmes.item(c, id);
        if (o == null) return;
        if (!toca && !ativa(c, notifId(id))) return; // já concluiu, adiou ou dispensou: não volta
        Alarmes.canal(c);
        String titulo = o.optString("titulo", "Hora do compromisso");
        String texto = o.optString("texto", "");
        Intent tela = new Intent(c, AlarmeActivity.class).putExtra("id", id)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_NO_USER_ACTION | Intent.FLAG_ACTIVITY_EXCLUDE_FROM_RECENTS);
        PendingIntent piTela = PendingIntent.getActivity(c, Alarmes.req(id) ^ 11, tela, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        PendingIntent piAbrir = PendingIntent.getActivity(c, Alarmes.req(id) ^ 13, Fila.abre(c, "abrir", o.optString("url"), o.optString("ev")), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, Alarmes.CANAL)
            .setSmallIcon(R.drawable.ic_stat_lembra)
            .setColor(0xFFFF6B1A)
            .setContentTitle(titulo)
            .setContentText(texto)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(texto))
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setContentIntent(piAbrir)
            .setAutoCancel(true)
            .addAction(0, "Concluir", Alarmes.piAcao(c, Alarmes.CONCLUI, id))
            .addAction(0, "Adiar 10 min", Alarmes.piAcao(c, Alarmes.ADIA, id))
            .addAction(0, "Abrir", piAbrir);
        if (toca) {
            b.setFullScreenIntent(piTela, true);
        } else {
            b.setOnlyAlertOnce(true).setSilent(true);
        }
        Notification n = b.build();
        if (toca) n.flags |= Notification.FLAG_INSISTENT;
        try {
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null) nm.notify(notifId(id), n);
        } catch (SecurityException e) {
            return; // sem permissão de notificação
        }
        if (toca) {
            // depois de 90 s o som para (o aviso continua na barra, quietinho)
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            if (am != null) {
                long quando = System.currentTimeMillis() + 90000;
                PendingIntent pi = Alarmes.piAcao(c, Alarmes.SILENCIA, id);
                try {
                    if (Build.VERSION.SDK_INT >= 23) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, quando, pi);
                    else am.set(AlarmManager.RTC_WAKEUP, quando, pi);
                } catch (Exception ignored) { /* nada */ }
            }
        }
    }
}
