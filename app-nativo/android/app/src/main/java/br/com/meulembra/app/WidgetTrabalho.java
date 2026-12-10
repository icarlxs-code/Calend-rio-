package br.com.meulembra.app;

import android.content.Context;
import androidx.annotation.NonNull;
import androidx.work.Worker;
import androidx.work.WorkerParameters;

/** De hora em hora: redesenha o widget (o que já passou fica mais clarinho; dia novo troca sozinho). */
public class WidgetTrabalho extends Worker {
    public WidgetTrabalho(@NonNull Context c, @NonNull WorkerParameters p) { super(c, p); }

    @NonNull
    @Override
    public Result doWork() {
        AgendaWidget.atualizaTodos(getApplicationContext());
        return Result.success();
    }
}
