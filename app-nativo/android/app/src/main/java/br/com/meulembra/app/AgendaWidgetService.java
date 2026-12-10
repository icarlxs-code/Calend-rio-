package br.com.meulembra.app;

import android.content.Context;
import android.content.Intent;
import android.text.SpannableString;
import android.text.Spanned;
import android.text.style.StrikethroughSpan;
import android.view.View;
import android.widget.RemoteViews;
import android.widget.RemoteViewsService;
import androidx.core.content.ContextCompat;
import java.util.ArrayList;
import java.util.List;

/** As linhas do widget "Hoje". */
public class AgendaWidgetService extends RemoteViewsService {
    @Override
    public RemoteViewsFactory onGetViewFactory(Intent intent) {
        return new Fabrica(getApplicationContext(), intent.getBooleanExtra("estreito", false));
    }

    static final class Fabrica implements RemoteViewsFactory {
        private final Context c;
        private final boolean estreito;
        private List<WidgetDados.Item> itens = new ArrayList<>();

        Fabrica(Context c, boolean estreito) { this.c = c; this.estreito = estreito; }

        @Override public void onCreate() { itens = WidgetDados.deHoje(c); }
        @Override public void onDataSetChanged() { itens = WidgetDados.deHoje(c); }
        @Override public void onDestroy() { itens.clear(); }
        @Override public int getCount() { return itens.size(); }
        @Override public RemoteViews getLoadingView() { return null; }
        @Override public int getViewTypeCount() { return 1; }
        @Override public boolean hasStableIds() { return true; }

        @Override
        public long getItemId(int pos) {
            if (pos < 0 || pos >= itens.size()) return pos;
            return itens.get(pos).id.hashCode();
        }

        @Override
        public RemoteViews getViewAt(int pos) {
            RemoteViews v = new RemoteViews(c.getPackageName(), estreito ? R.layout.widget_item_estreito : R.layout.widget_item);
            if (pos < 0 || pos >= itens.size()) return v;
            WidgetDados.Item it = itens.get(pos);
            boolean apagado = it.feito || it.passou;
            int corTexto = ContextCompat.getColor(c, apagado ? R.color.wg_texto3 : R.color.wg_texto);
            v.setTextViewText(R.id.wg_hora, it.hora.isEmpty() ? (estreito ? "Dia todo" : "Dia\ntodo") : it.hora);
            v.setTextColor(R.id.wg_hora, ContextCompat.getColor(c, apagado ? R.color.wg_texto3 : R.color.wg_hora));
            CharSequence tit = it.titulo;
            if (it.feito) {
                SpannableString s = new SpannableString("✓ " + it.titulo);
                s.setSpan(new StrikethroughSpan(), 2, s.length(), Spanned.SPAN_EXCLUSIVE_EXCLUSIVE);
                tit = s;
            }
            v.setTextViewText(R.id.wg_titulo, tit);
            v.setTextColor(R.id.wg_titulo, corTexto);
            if (it.sub.isEmpty()) {
                v.setViewVisibility(R.id.wg_sub, View.GONE);
            } else {
                v.setViewVisibility(R.id.wg_sub, View.VISIBLE);
                v.setTextViewText(R.id.wg_sub, it.sub);
            }
            v.setInt(R.id.wg_cor, "setColorFilter", it.cor);
            v.setInt(R.id.wg_cor, "setImageAlpha", apagado ? 90 : 255);
            String desc = (it.hora.isEmpty() ? "Dia todo" : it.hora) + ", " + it.titulo + (it.feito ? ", feito" : "");
            v.setContentDescription(R.id.wg_item, desc);
            Intent fill = new Intent();
            fill.putExtra(Fila.EXTRA_ACAO, "abrir");
            fill.putExtra(Fila.EXTRA_URL, it.url);
            fill.putExtra(Fila.EXTRA_ID, it.id);
            v.setOnClickFillInIntent(R.id.wg_item, fill);
            return v;
        }
    }

}
