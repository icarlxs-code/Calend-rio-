package br.com.meulembra.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Celular ligou de novo, o app foi atualizado ou o relógio mudou: volta os alarmes e o widget. */
public class LigouReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        try { Alarmes.reagendaTodos(c); } catch (Exception ignored) { /* nada */ }
        try { AgendaWidget.atualizaTodos(c); AgendaWidget.garanteRotinas(c); } catch (Exception ignored) { /* nada */ }
    }
}
