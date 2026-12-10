package br.com.meulembra.app;

import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.annotation.NonNull;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import androidx.fragment.app.FragmentActivity;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.play.core.appupdate.AppUpdateInfo;
import com.google.android.play.core.appupdate.AppUpdateManager;
import com.google.android.play.core.appupdate.AppUpdateManagerFactory;
import com.google.android.play.core.appupdate.AppUpdateOptions;
import com.google.android.play.core.install.InstallStateUpdatedListener;
import com.google.android.play.core.install.model.AppUpdateType;
import com.google.android.play.core.install.model.InstallStatus;
import com.google.android.play.core.install.model.UpdateAvailability;
import com.google.android.play.core.review.ReviewInfo;
import com.google.android.play.core.review.ReviewManager;
import com.google.android.play.core.review.ReviewManagerFactory;
import java.lang.ref.WeakReference;
import org.json.JSONArray;

/**
 * Ponte nativa do Lembra (window.Capacitor "Lembra"): widget, ações de fora do app, alarme em tela cheia,
 * cadeado por digital/rosto, avaliação e atualização pela Play, e atalhos para os ajustes do Android.
 */
@CapacitorPlugin(name = "Lembra")
public class LembraPlugin extends Plugin {
    private static WeakReference<LembraPlugin> eu = new WeakReference<>(null);
    private AppUpdateManager atualizador;
    private AppUpdateInfo infoAtualizacao;
    private InstallStateUpdatedListener ouvinteAtualizacao;

    @Override
    public void load() {
        eu = new WeakReference<>(this);
        try { Fila.leIntent(getContext(), getActivity().getIntent()); } catch (Exception ignored) { /* sem intent */ }
        try { AgendaWidget.garanteRotinas(getContext()); } catch (Exception ignored) { /* sem widget */ }
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        Fila.leIntent(getContext(), intent);
    }

    @Override
    protected void handleOnDestroy() {
        try { if (atualizador != null && ouvinteAtualizacao != null) atualizador.unregisterListener(ouvinteAtualizacao); } catch (Exception ignored) { /* nada */ }
        super.handleOnDestroy();
    }

    /** chegou ação nova na fila: o app busca com pegaAcoes() */
    static void avisa() {
        LembraPlugin p = eu.get();
        if (p != null) {
            try { p.notifyListeners("acao", new JSObject(), true); } catch (Exception ignored) { /* app fechando */ }
        }
    }

    @PluginMethod
    public void pegaAcoes(PluginCall call) {
        JSONArray a = Fila.tira(getContext());
        JSObject r = new JSObject();
        try { r.put("acoes", new JSArray(a.toString())); } catch (Exception e) { r.put("acoes", new JSArray()); }
        call.resolve(r);
    }

    /** travamento do app na última vez (ou vazio): o JS manda para o painel do dono */
    @PluginMethod
    public void pegaTravamento(PluginCall call) {
        JSObject r = new JSObject();
        String m = Travamento.tira(getContext());
        r.put("msg", m == null ? "" : m);
        call.resolve(r);
    }

    /* ---------- widget ---------- */
    @PluginMethod
    public void gravaWidget(PluginCall call) {
        String dados = call.getString("dados");
        if (dados == null) { call.reject("sem dados"); return; }
        WidgetDados.grava(getContext(), dados);
        AgendaWidget.atualizaTodos(getContext());
        JSObject r = new JSObject();
        r.put("widgets", AgendaWidget.quantos(getContext()));
        call.resolve(r);
    }

    /* ---------- alarme em tela cheia ---------- */
    @PluginMethod
    public void agendaAlarmes(PluginCall call) {
        JSArray itens = call.getArray("itens", new JSArray());
        int n = Alarmes.substitui(getContext(), itens.toString());
        JSObject r = new JSObject();
        r.put("agendados", n);
        call.resolve(r);
    }

    @PluginMethod
    public void estadoAlarme(PluginCall call) {
        JSObject r = new JSObject();
        boolean tela = true;
        if (Build.VERSION.SDK_INT >= 34) {
            NotificationManager nm = (NotificationManager) getContext().getSystemService(Context.NOTIFICATION_SERVICE);
            tela = nm != null && nm.canUseFullScreenIntent();
        }
        r.put("telaCheia", tela);
        r.put("exato", Alarmes.podeExato(getContext()));
        call.resolve(r);
    }

    /* ---------- ajustes do Android (quando a pessoa negou uma permissão) ---------- */
    @PluginMethod
    public void abreAjustes(PluginCall call) {
        String tipo = call.getString("tipo", "app");
        Context c = getContext();
        String pkg = c.getPackageName();
        Intent i;
        if ("notificacoes".equals(tipo) && Build.VERSION.SDK_INT >= 26) {
            i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, pkg);
        } else if ("telaCheia".equals(tipo) && Build.VERSION.SDK_INT >= 34) {
            i = new Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, Uri.parse("package:" + pkg));
        } else if ("alarmes".equals(tipo) && Build.VERSION.SDK_INT >= 31) {
            i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + pkg));
        } else {
            i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pkg));
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try {
            c.startActivity(i);
        } catch (Exception e) {
            try { c.startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + pkg)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); } catch (Exception ignored) { /* nada */ }
        }
        call.resolve();
    }

    /* ---------- cadeado (digital, rosto ou a senha do celular) ---------- */
    private static final int AUTENTICADORES = BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.DEVICE_CREDENTIAL;

    @PluginMethod
    public void biometriaDisponivel(PluginCall call) {
        int c = BiometricManager.from(getContext()).canAuthenticate(AUTENTICADORES);
        JSObject r = new JSObject();
        r.put("disponivel", c == BiometricManager.BIOMETRIC_SUCCESS);
        r.put("semCadastro", c == BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED);
        call.resolve(r);
    }

    @PluginMethod
    public void desbloqueia(final PluginCall call) {
        final String titulo = call.getString("titulo", "Desbloquear");
        final String sub = call.getString("subtitulo", "Use a digital, o rosto ou a senha do celular");
        getActivity().runOnUiThread(() -> {
            try {
                FragmentActivity act = (FragmentActivity) getActivity();
                BiometricPrompt bp = new BiometricPrompt(act, ContextCompat.getMainExecutor(act), new BiometricPrompt.AuthenticationCallback() {
                    @Override
                    public void onAuthenticationSucceeded(@NonNull BiometricPrompt.AuthenticationResult result) {
                        JSObject r = new JSObject();
                        r.put("ok", true);
                        call.resolve(r);
                    }

                    @Override
                    public void onAuthenticationError(int codigo, @NonNull CharSequence msg) {
                        JSObject r = new JSObject();
                        r.put("ok", false);
                        r.put("codigo", codigo);
                        r.put("cancelado", codigo == BiometricPrompt.ERROR_USER_CANCELED || codigo == BiometricPrompt.ERROR_NEGATIVE_BUTTON || codigo == BiometricPrompt.ERROR_CANCELED);
                        r.put("semCadastro", codigo == BiometricPrompt.ERROR_NO_BIOMETRICS || codigo == BiometricPrompt.ERROR_NO_DEVICE_CREDENTIAL || codigo == BiometricPrompt.ERROR_HW_NOT_PRESENT || codigo == BiometricPrompt.ERROR_HW_UNAVAILABLE);
                        call.resolve(r);
                    }
                });
                BiometricPrompt.PromptInfo info = new BiometricPrompt.PromptInfo.Builder()
                    .setTitle(titulo)
                    .setSubtitle(sub)
                    .setAllowedAuthenticators(AUTENTICADORES)
                    .setConfirmationRequired(false)
                    .build();
                bp.authenticate(info);
            } catch (Exception e) {
                JSObject r = new JSObject();
                r.put("ok", false);
                r.put("semCadastro", true);
                call.resolve(r);
            }
        });
    }

    /* ---------- avaliação dentro do app (a Play decide se mostra) ---------- */
    @PluginMethod
    public void pedeAvaliacao(final PluginCall call) {
        try {
            final ReviewManager rm = ReviewManagerFactory.create(getContext());
            rm.requestReviewFlow().addOnCompleteListener(t -> {
                if (!t.isSuccessful()) { JSObject r = new JSObject(); r.put("pediu", false); call.resolve(r); return; }
                ReviewInfo info = t.getResult();
                rm.launchReviewFlow(getActivity(), info).addOnCompleteListener(f -> { JSObject r = new JSObject(); r.put("pediu", true); call.resolve(r); });
            });
        } catch (Exception e) {
            JSObject r = new JSObject();
            r.put("pediu", false);
            call.resolve(r);
        }
    }

    /* ---------- atualização pela Play (flexível: baixa em segundo plano e a pessoa escolhe a hora de reiniciar) ---------- */
    @PluginMethod
    public void confereAtualizacao(final PluginCall call) {
        try {
            if (atualizador == null) atualizador = AppUpdateManagerFactory.create(getContext());
            atualizador.getAppUpdateInfo().addOnSuccessListener(info -> {
                infoAtualizacao = info;
                JSObject r = new JSObject();
                r.put("disponivel", info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE);
                r.put("flexivel", info.isUpdateTypeAllowed(AppUpdateType.FLEXIBLE));
                r.put("baixada", info.installStatus() == InstallStatus.DOWNLOADED);
                r.put("versao", info.availableVersionCode());
                Integer dias = info.clientVersionStalenessDays();
                r.put("dias", dias == null ? 0 : dias);
                call.resolve(r);
            }).addOnFailureListener(e -> {
                JSObject r = new JSObject();
                r.put("disponivel", false);
                call.resolve(r);
            });
        } catch (Exception e) {
            JSObject r = new JSObject();
            r.put("disponivel", false);
            call.resolve(r);
        }
    }

    @PluginMethod
    public void iniciaAtualizacao(PluginCall call) {
        try {
            if (atualizador == null || infoAtualizacao == null) { call.reject("confira antes"); return; }
            if (ouvinteAtualizacao == null) {
                ouvinteAtualizacao = st -> {
                    if (st.installStatus() == InstallStatus.DOWNLOADED) notifyListeners("atualizacaoBaixada", new JSObject(), true);
                };
                atualizador.registerListener(ouvinteAtualizacao);
            }
            boolean ok = atualizador.startUpdateFlowForResult(infoAtualizacao, getActivity(), AppUpdateOptions.newBuilder(AppUpdateType.FLEXIBLE).build(), 4721);
            JSObject r = new JSObject();
            r.put("iniciou", ok);
            call.resolve(r);
        } catch (Exception e) {
            JSObject r = new JSObject();
            r.put("iniciou", false);
            call.resolve(r);
        }
    }

    @PluginMethod
    public void completaAtualizacao(PluginCall call) {
        try { if (atualizador != null) atualizador.completeUpdate(); } catch (Exception ignored) { /* nada */ }
        call.resolve();
    }

    /* ---------- avisos pela nuvem (FCM): só se o google-services.json estiver no projeto ---------- */
    @PluginMethod
    public void temFirebase(PluginCall call) {
        Context c = getContext();
        int id = c.getResources().getIdentifier("google_app_id", "string", c.getPackageName());
        JSObject r = new JSObject();
        r.put("ok", id != 0);
        call.resolve(r);
    }
}
