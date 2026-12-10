package br.com.meulembra.app;

import android.content.pm.PackageInfo;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import androidx.core.content.ContextCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // ponte nativa do Lembra (widget, atalhos, compartilhar, alarme, cadeado, avaliação e atualização)
        registerPlugin(LembraPlugin.class);
        Travamento.instala(this);
        super.onCreate(savedInstanceState);

        // Tela de ponta a ponta com as barras do sistema transparentes.
        // No Android 15+ o próprio sistema já faz isso. Nos anteriores, só liga quando o WebView
        // é novo o bastante para informar as áreas seguras ao CSS (senão o conteúdo ficaria por
        // baixo das barras e o teclado não empurraria a tela) — aí fica o layout clássico.
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.VANILLA_ICE_CREAM && versaoWebView() >= 140) {
            EdgeToEdge.enable(
                this,
                SystemBarStyle.auto(Color.TRANSPARENT, Color.TRANSPARENT),
                SystemBarStyle.auto(Color.TRANSPARENT, Color.TRANSPARENT)
            );
        }

        // Respeita o tamanho de fonte escolhido no celular, com um teto para o layout não quebrar
        try {
            float escala = getResources().getConfiguration().fontScale;
            int zoom = Math.round(Math.max(0.85f, Math.min(escala, 1.4f)) * 100);
            WebView wv = getBridge().getWebView();
            // fundo do WebView na cor do tema do celular: nada de clarão branco no modo escuro
            wv.setBackgroundColor(ContextCompat.getColor(this, R.color.lembra_fundo));
            wv.getSettings().setTextZoom(zoom);
            // sem barras de rolagem e sem o "brilho" de fim de lista do Android
            wv.setVerticalScrollBarEnabled(false);
            wv.setHorizontalScrollBarEnabled(false);
            wv.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        } catch (Exception ignored) {
            // segue com o padrão do WebView
        }
    }

    private int versaoWebView() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return 0;
        try {
            PackageInfo p = WebView.getCurrentWebViewPackage();
            if (p == null || p.versionName == null) return 0;
            return Integer.parseInt(p.versionName.split("\\.")[0]);
        } catch (Exception e) {
            return 0;
        }
    }
}
