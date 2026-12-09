/* Gera um PDF de verdade (A4, várias páginas) a partir de um HTML, sem janela de impressão.
   Usado no app do Android, onde o WebView não imprime. Bibliotecas baixadas só quando usadas. */
export async function htmlParaPdf(html, css, nome = 'documento.pdf') {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import('html2canvas'), import('jspdf')]);
  const caixa = document.createElement('div');
  caixa.style.cssText = 'position:fixed;left:-10000px;top:0;width:760px;padding:32px;background:#fff;color:#111;z-index:-1';
  caixa.innerHTML = `<style>${css}</style><div class="rel">${html}</div>`;
  document.body.appendChild(caixa);
  try {
    const cv = await html2canvas(caixa, { scale: 2, backgroundColor: '#ffffff', useCORS: true, logging: false });
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    const W = 210, H = 297, M = 10, larg = W - 2 * M, alt = H - 2 * M;
    const pxPorMm = cv.width / larg, fatia = Math.floor(alt * pxPorMm);
    for (let y = 0, p = 0; y < cv.height; y += fatia, p++) {
      const h = Math.min(fatia, cv.height - y);
      const pg = document.createElement('canvas'); pg.width = cv.width; pg.height = h;
      pg.getContext('2d').drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h);
      if (p) pdf.addPage();
      pdf.addImage(pg.toDataURL('image/jpeg', 0.92), 'JPEG', M, M, larg, h / pxPorMm);
    }
    return new File([pdf.output('blob')], nome, { type: 'application/pdf' });
  } finally { caixa.remove(); }
}
