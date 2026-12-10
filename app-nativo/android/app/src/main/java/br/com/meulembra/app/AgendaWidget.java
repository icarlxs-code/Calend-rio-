package br.com.meulembra.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import androidx.work.ExistingPeriodicWorkPolicy;
import androidx.work.PeriodicWorkRequest;
import androidx.work.WorkManager;
import java.util.Calendar;
import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * Widget "Hoje" da tela inicial: os compromissos do dia, direto do aparelho (sem internet).
 * Atualiza quando o app muda algo, de hora em hora (WorkManager) e logo depois da meia-noite.
 */
public class AgendaWidget extends AppWidgetProvider {
    static final String MEIA_NOITE = "br.com.meulembra.app.WIDGET_MEIA_NOITE";
    private static final String TRABALHO = "lembra-widget-hora";

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        for (int id : ids) m.updateAppWidget(id, monta(c, m, id));
        m.notifyAppWidgetViewDataChanged(ids, R.id.wg_lista);
        garanteRotinas(c);
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle novas) {
        m.updateAppWidget(id, monta(c, m, id));
    }

    @Override
    public void onEnabled(Context c) {
        garanteRotinas(c);
    }

    @Override
    public void onDisabled(Context c) {
        try { WorkManager.getInstance(c).cancelUniqueWork(TRABALHO); } catch (Exception ignored) { /* nada */ }
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(meiaNoitePI(c));
    }

    @Override
    public void onReceive(Context c, Intent i) {
        super.onReceive(c, i);
        String a = i.getAction();
        if (MEIA_NOITE.equals(a) || Intent.ACTION_DATE_CHANGED.equals(a) || Intent.ACTION_TIME_CHANGED.equals(a)
            || Intent.ACTION_TIMEZONE_CHANGED.equals(a) || Intent.ACTION_LOCALE_CHANGED.equals(a)) {
            atualizaTodos(c);
            agendaMeiaNoite(c);
        }
    }

    static int[] ids(Context c) {
        return AppWidgetManager.getInstance(c).getAppWidgetIds(new ComponentName(c, AgendaWidget.class));
    }

    static int quantos(Context c) {
        try { return ids(c).length; } catch (Exception e) { return 0; }
    }

    /** Redesenha todos os widgets "Hoje" (chamado quando o app grava dados novos). */
    static void atualizaTodos(Context c) {
        try {
            AppWidgetManager m = AppWidgetManager.getInstance(c);
            int[] ids = ids(c);
            if (ids.length == 0) return;
            for (int id : ids) m.updateAppWidget(id, monta(c, m, id));
            m.notifyAppWidgetViewDataChanged(ids, R.id.wg_lista);
        } catch (Exception ignored) {
            // launcher ocupado: a próxima rodada atualiza
        }
    }

    /** Rotinas que mantêm o widget certo com o app fechado: de hora em hora e na virada do dia. */
    static void garanteRotinas(Context c) {
        if (quantos(c) == 0) return;
        try {
            PeriodicWorkRequest r = new PeriodicWorkRequest.Builder(WidgetTrabalho.class, 1, TimeUnit.HOURS).build();
            WorkManager.getInstance(c).enqueueUniquePeriodicWork(TRABALHO, ExistingPeriodicWorkPolicy.KEEP, r);
        } catch (Exception ignored) { /* sem WorkManager: segue com a meia-noite */ }
        agendaMeiaNoite(c);
    }

    private static PendingIntent meiaNoitePI(Context c) {
        Intent i = new Intent(c, AgendaWidget.class).setAction(MEIA_NOITE);
        return PendingIntent.getBroadcast(c, 7001, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void agendaMeiaNoite(Context c) {
        if (quantos(c) == 0) return;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        Calendar k = Calendar.getInstance();
        k.add(Calendar.DAY_OF_YEAR, 1);
        k.set(Calendar.HOUR_OF_DAY, 0);
        k.set(Calendar.MINUTE, 0);
        k.set(Calendar.SECOND, 20);
        k.set(Calendar.MILLISECOND, 0);
        PendingIntent pi = meiaNoitePI(c);
        try {
            if (Alarmes.podeExato(c)) am.setExactAndAllowWhileIdle(AlarmManager.RTC, k.getTimeInMillis(), pi);
            else am.setAndAllowWhileIdle(AlarmManager.RTC, k.getTimeInMillis(), pi);
        } catch (Exception e) {
            am.set(AlarmManager.RTC, k.getTimeInMillis(), pi);
        }
    }

    private static PendingIntent abre(Context c, int req, String acao, String url) {
        return PendingIntent.getActivity(c, req, Fila.abre(c, acao, url, null), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static RemoteViews monta(Context c, AppWidgetManager m, int id) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_agenda);
        Bundle op = m.getAppWidgetOptions(id);
        int larg = op == null ? 250 : op.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250);
        boolean estreito = larg > 0 && larg < 200;
        Calendar hoje = Calendar.getInstance();

        List<WidgetDados.Item> itens = WidgetDados.deHoje(c);
        int pend = 0;
        for (WidgetDados.Item it : itens) if (!it.feito) pend++;
        v.setViewVisibility(R.id.wg_mascote, estreito ? View.GONE : View.VISIBLE);
        v.setTextViewText(R.id.wg_data, estreito ? WidgetDados.dataCurta(hoje) : WidgetDados.dataLonga(hoje));
        if (itens.isEmpty() || estreito) {
            v.setViewVisibility(R.id.wg_conta, View.GONE);
        } else {
            v.setViewVisibility(R.id.wg_conta, View.VISIBLE);
            String t = pend == 0 ? "Tudo feito ✓" : pend == 1 ? "1 pendente" : pend + " pendentes";
            v.setTextViewText(R.id.wg_conta, t);
            v.setContentDescription(R.id.wg_conta, pend == 1 ? "1 compromisso pendente" : pend + " compromissos pendentes");
        }
        v.setViewVisibility(R.id.wg_vazio_sub, WidgetDados.temDados(c) ? View.VISIBLE : View.GONE);
        v.setTextViewText(R.id.wg_vazio_sub, "Toque para adicionar");
        v.setViewVisibility(R.id.wg_vazio_abrir, WidgetDados.temDados(c) ? View.GONE : View.VISIBLE);

        // lista (ListView + serviço: funciona do Android 7 ao 16; ids estáveis evitam piscar)
        Intent svc = new Intent(c, AgendaWidgetService.class);
        svc.putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, id);
        svc.putExtra("estreito", estreito);
        svc.setData(Uri.parse(svc.toUri(Intent.URI_INTENT_SCHEME)));
        v.setRemoteAdapter(R.id.wg_lista, svc);
        v.setEmptyView(R.id.wg_lista, R.id.wg_vazio);
        // abre já no próximo compromisso (o que passou fica acima, a um deslize)
        int prox = 0;
        for (int k = 0; k < itens.size(); k++) { WidgetDados.Item it = itens.get(k); if (!it.feito && !it.passou) { prox = k; break; } }
        if (prox > 0) v.setScrollPosition(R.id.wg_lista, prox);

        // toque num compromisso: abre o app nele (o item completa este molde com o endereço)
        Intent molde = Fila.abre(c, "abrir", null, null);
        molde.setData(Uri.parse("lembra-interno://widget/" + id));
        int flag = PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 31 ? PendingIntent.FLAG_MUTABLE : 0);
        v.setPendingIntentTemplate(R.id.wg_lista, PendingIntent.getActivity(c, 8000 + id, molde, flag));

        v.setOnClickPendingIntent(R.id.wg_topo, abre(c, 8100 + id, "hoje", null));
        v.setOnClickPendingIntent(R.id.wg_novo, abre(c, 8200 + id, "novo", null));
        v.setOnClickPendingIntent(R.id.wg_vazio, abre(c, 8300 + id, WidgetDados.temDados(c) ? "novo" : "hoje", null));
        return v;
    }
}
