/* Rascunho a partir de um print. A foto só sai ao tocar em "Ler print".
   Esta folha preenche o editor; apenas o botão Salvar do editor cria o lembrete. */
import { api, server } from '../avisos.js';
import { openSheet, sheetHead } from '../components.js';
import { store } from '../store.js';
import { icon } from '../icons.js';

const MAX_FILE = 16 * 1024 * 1024;
const MAX_DATA = 700_023;

export function printImportButton() {
  return store.mode === 'cloud' && store.user?.uid && server()
    ? '<div class="fgroup"><button type="button" class="btn btn--soft" data-import-print>' + icon('camera', 16) + ' Importar print</button></div>'
    : '';
}

function normalizedJpeg(file) {
  if (!file || !file.size || file.size > MAX_FILE || (file.type && !/^image\/(?:png|jpe?g|webp)$/i.test(file.type))) {
    throw new Error('Escolha um PNG, JPG ou WebP de até 16 MB.');
  }
  return new Promise((resolve, reject) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      try {
        if (!img.naturalWidth || !img.naturalHeight || img.naturalWidth * img.naturalHeight > 35_000_000) throw 0;
        const c = document.createElement('canvas'), ctx = c.getContext('2d');
        for (const [size, quality] of [[1720, 0.86], [1500, 0.76], [1230, 0.68]]) {
          const scale = Math.min(1, size / Math.max(img.naturalWidth, img.naturalHeight));
          c.width = Math.max(1, Math.round(img.naturalWidth * scale));
          c.height = Math.max(1, Math.round(img.naturalHeight * scale));
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          // A imagem regravada não carrega EXIF nem o nome do arquivo.
          const data = c.toDataURL('image/jpeg', quality);
          if (data.length <= MAX_DATA && data.startsWith('data:image/jpeg;base64,')) return resolve(data);
        }
      } catch { /* o tamanho ou formato não pôde ser lido */ }
      reject(new Error('Não consegui preparar a imagem. Recorte só o compromisso e tente de novo.'));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Não consegui abrir essa imagem. Tente um print em PNG ou JPG.')); };
    img.src = url;
  });
}

export function bindPrintImport(host, apply) {
  const button = host.querySelector('[data-import-print]');
  if (!button) return;
  button.onclick = () => openPrintImport(apply);
}

function openPrintImport(apply) {
  const owner = store.user?.uid;
  const sameOwner = () => owner && store.user?.uid === owner;
  const back = '<button type="button" class="btn-text" data-close>Voltar</button>';
  return openSheet({
    html: sheetHead('Importar print', { left: back }) +
      '<div class="form"><p>Escolha um print de conversa ou de ingresso. Recorte nomes, dados de saúde, de pagamento ou qualquer informação que não seja necessária. Ao tocar em Ler print, só essa imagem é processada pela IA da Cloudflare; sua agenda não é enviada.</p>' +
      '<div class="fgroup"><label for="print-import-file" class="flabel">Print ou imagem</label><input id="print-import-file" class="input" type="file" accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"></div>' +
      '<p data-print-status role="status" aria-live="polite"></p><button type="button" class="btn btn--primary btn--block" data-print-read disabled>Ler print</button>' +
      '<form data-print-review hidden data-ia-box><p>Confira o que foi encontrado. Isso é só um rascunho. Nada foi salvo. <span data-print-rep></span></p>' +
      '<div class="fgroup"><label class="flabel" for="print-import-title">Título</label><input class="input" id="print-import-title" name="title" maxlength="120" required placeholder="O que você quer lembrar?"></div>' +
      '<div class="fgroup row2"><div><label class="flabel" for="print-import-date">Dia</label><input class="input" id="print-import-date" name="date" type="date" min="1900-01-01" max="2199-12-31" required></div>' +
      '<div><label class="flabel" for="print-import-time">Hora (opcional)</label><input class="input" id="print-import-time" name="time" type="time"></div></div>' +
      '<button type="submit" class="btn btn--primary btn--block">Preencher lembrete</button></form>' +
      '<button type="button" class="btn-text" data-close>Continuar manualmente</button><div class="form__spacer"></div></div>',
    onMount(a) {
      const file = a.el.querySelector('[type=file]'), read = a.el.querySelector('[data-print-read]');
      const form = a.el.querySelector('[data-print-review]'), status = a.el.querySelector('[data-print-status]');
      const title = form.elements.namedItem('title'), date = form.elements.namedItem('date'), time = form.elements.namedItem('time');
      file.onchange = () => { read.disabled = !file.files?.[0]; form.hidden = true; status.textContent = ''; };
      read.onclick = async () => {
        const picked = file.files?.[0];
        if (!picked || !sameOwner() || read.disabled) return;
        // a imagem só vai para a IA com o consentimento (o mesmo do assistente, que cita o print)
        const C = await import('../ia-consent.js');
        if (!(await C.pedeIa({ motivo: 'ler o print' }))) { status.textContent = 'Sem a permissão da IA o print não é lido. Preencha o lembrete manualmente.'; return; }
        if (a.closed || !sameOwner()) return;
        file.disabled = read.disabled = true;
        form.hidden = true;
        status.textContent = 'Lendo o print…';
        try {
          const image = await normalizedJpeg(picked);
          if (a.closed || !sameOwner()) return;
          const { draft } = await api('/print/draft', { image });
          if (a.closed || !sameOwner()) return;
          title.value = draft?.title || '';
          date.value = draft?.date || '';
          time.value = draft?.time || '';
          status.textContent = !title.value && !date.value && !time.value
            ? 'Não achei um compromisso claro. Preencha abaixo ou tente outro print.'
            : !date.value || !time.value
              ? 'Não achei um dia ou horário completo. Confira antes de continuar.'
              : 'Encontrei este compromisso:';
          form.hidden = false;
          file.value = '';
          const rep = a.el.querySelector('[data-print-rep]');
          if (rep && (title.value || date.value)) { rep.innerHTML = C.denunciaIaHtml('print'); C.ligaDenunciaIa(rep, () => `${title.value} ${date.value} ${time.value}`); }
        } catch (e) {
          if (!a.closed && sameOwner()) status.textContent = e?.message || 'Não consegui ler esse print. Continue manualmente.';
        } finally {
          if (!a.closed) { file.disabled = false; read.disabled = !file.files?.[0]; }
        }
      };
      form.onsubmit = (e) => {
        e.preventDefault();
        if (!sameOwner() || form.hidden || !form.reportValidity()) return;
        if (!title.value.trim()) { status.textContent = 'Escreva um título para o lembrete.'; title.focus(); return; }
        const draft = { title: title.value.trim(), date: date.value, time: time.value };
        a.close();
        apply(draft);
      };
    },
  });
}

export function fillPrintDraft(form, draft) {
  const time = form.elements.namedItem('time');
  // Preserva a hora literal do print, inclusive 08:17 (os editores comuns sugerem intervalos de 5 min).
  if (time) time.step = '60';
  for (const name of ['title', 'date', 'time']) {
    const field = form.elements.namedItem(name);
    if (!field) continue;
    field.value = draft[name] || '';
    field.dispatchEvent(new Event('input', { bubbles: true }));
    field.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
