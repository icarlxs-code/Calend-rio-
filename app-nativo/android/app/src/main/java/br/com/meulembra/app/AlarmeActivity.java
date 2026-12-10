package br.com.meulembra.app;

import android.app.KeyguardManager;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.TextView;
import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.NotificationManagerCompat;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONObject;

/** Tela cheia do alarme (aparece por cima da tela de bloqueio): Concluir, Adiar 10 min ou Abrir. */
public class AlarmeActivity extends AppCompatActivity {
    private String id;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        if (Build.VERSION.SDK_INT >= 27) {
            setShowWhenLocked(true);
            setTurnScreenOn(true);
        } else {
            getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED | WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON);
        }
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        setContentView(R.layout.lembra_alarme);
        mostra(getIntent());
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() { finish(); } // voltar só fecha a tela: o aviso fica na barra
        });
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        mostra(i);
    }

    private void mostra(Intent i) {
        id = i.getStringExtra("id");
        JSONObject o = id == null ? null : Alarmes.item(this, id);
        if (o == null) { finish(); return; }
        ((TextView) findViewById(R.id.al_hora)).setText(new SimpleDateFormat("HH:mm", Locale.US).format(new Date()));
        ((TextView) findViewById(R.id.al_titulo)).setText(o.optString("titulo", "Hora do compromisso"));
        String t = o.optString("texto", "");
        TextView tx = findViewById(R.id.al_texto);
        tx.setText(t);
        tx.setVisibility(t.isEmpty() ? android.view.View.GONE : android.view.View.VISIBLE);
        final String url = o.optString("url");
        final String ev = o.optString("ev");
        Button concluir = findViewById(R.id.al_concluir), adiar = findViewById(R.id.al_adiar), abrir = findViewById(R.id.al_abrir);
        concluir.setOnClickListener(v -> { AlarmeReceiver.conclui(this, id); finish(); });
        adiar.setOnClickListener(v -> {
            long at = AlarmeReceiver.adia(this, id);
            if (at > 0) android.widget.Toast.makeText(this, "Adiado para " + new SimpleDateFormat("HH:mm", Locale.US).format(new Date(at)), android.widget.Toast.LENGTH_SHORT).show();
            finish();
        });
        abrir.setOnClickListener(v -> {
            NotificationManagerCompat.from(this).cancel(AlarmeReceiver.notifId(id));
            Intent app = Fila.abre(this, "abrir", url, ev);
            KeyguardManager km = (KeyguardManager) getSystemService(Context.KEYGUARD_SERVICE);
            if (km != null && km.isKeyguardLocked() && Build.VERSION.SDK_INT >= 26) {
                km.requestDismissKeyguard(this, new KeyguardManager.KeyguardDismissCallback() {
                    @Override public void onDismissSucceeded() { startActivity(app); finish(); }
                });
            } else {
                startActivity(app);
                finish();
            }
        });
    }
}
