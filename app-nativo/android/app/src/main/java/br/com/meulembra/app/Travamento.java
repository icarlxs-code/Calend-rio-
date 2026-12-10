package br.com.meulembra.app;

import android.content.Context;
import android.content.SharedPreferences;

/** Guarda o último travamento do app (sem dados do usuário) para o Lembra avisar o painel do dono na próxima abertura. */
final class Travamento {
    private static final String PREFS = "lembra_travamento";
    private Travamento() {}

    static void instala(final Context ctx) {
        final Thread.UncaughtExceptionHandler anterior = Thread.getDefaultUncaughtExceptionHandler();
        final Context app = ctx.getApplicationContext();
        Thread.setDefaultUncaughtExceptionHandler(new Thread.UncaughtExceptionHandler() {
            @Override
            public void uncaughtException(Thread t, Throwable e) {
                try {
                    StringBuilder sb = new StringBuilder();
                    sb.append(e.getClass().getName());
                    StackTraceElement[] st = e.getStackTrace();
                    for (int i = 0; i < st.length && i < 4; i++) sb.append(" @ ").append(st[i].getClassName()).append('.').append(st[i].getMethodName()).append(':').append(st[i].getLineNumber());
                    String msg = sb.toString();
                    app.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString("msg", msg.length() > 280 ? msg.substring(0, 280) : msg).putLong("em", System.currentTimeMillis()).commit();
                } catch (Throwable ignorado) { /* nada: não pode travar de novo */ }
                if (anterior != null) anterior.uncaughtException(t, e);
            }
        });
    }

    /** devolve e apaga o travamento guardado (ou null) */
    static String tira(Context ctx) {
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String m = p.getString("msg", null);
        if (m != null) p.edit().remove("msg").remove("em").apply();
        return m;
    }
}
