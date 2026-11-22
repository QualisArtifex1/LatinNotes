let exporting = false;
let fontCssPromise = null;

// The PDF pages are captured as SVG images, which cannot see the page's web fonts.
// Inline the Latin-script EB Garamond files as data URLs so the PDF matches the screen.
function embeddedFontCss() {
  fontCssPromise ||= (async () => {
    const link = [...document.querySelectorAll('link[rel=stylesheet]')].find(l => l.href.includes('fonts.googleapis.com'));
    if (!link) return '';
    const css = await (await fetch(link.href)).text();
    const blocks = css.split(/(?=\/\*\s*[\w-]+\s*\*\/)/).filter(b => /\/\*\s*latin(-ext)?\s*\*\//.test(b) && b.includes('EB Garamond'));
    const toDataUrl = async url => {
      const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
      let binary = '';
      for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return `data:font/woff2;base64,${btoa(binary)}`;
    };
    const out = [];
    for (const block of blocks) {
      const url = block.match(/url\(([^)]+)\)/)?.[1];
      // A private family name, so the page's own (unloadable here) Google Fonts rules can't win.
      if (url) out.push(block.replace(url, await toDataUrl(url)).replace(/font-family:\s*'EB Garamond'/, "font-family: 'QA PDF Garamond'"));
    }
    if (!out.length) return '';
    return out.join('\n') + "\n#pdf-export-surface .font-serif, #pdf-export-surface .pdf-text-section { font-family: 'QA PDF Garamond', 'EB Garamond', serif !important; }";
  })().catch(error => { console.warn('PDF font embedding skipped:', error); fontCssPromise = null; return ''; });
  return fontCssPromise;
}

// Render outside the bounded application layout. Capture one page at a time so
// long readings never exceed browser canvas height/area limits.
export async function exportAnnotatedPdf({renderReading, translation, notes}) {
  if (exporting) return;
  exporting = true;
  let surface, unmount;
  const button = [...document.querySelectorAll('button')].find(b => b.textContent.trim() === 'Export PDF');
  if (button) { button.disabled = true; button.setAttribute('aria-busy', 'true'); }
  try {
    if (!window.html2canvas || !window.jspdf) throw new Error('PDF libraries have not loaded. Check your connection and try again.');
    await document.fonts.ready;
    const editor = document.getElementById('editor-container');
    surface = document.createElement('div');
    surface.id = 'pdf-export-surface';
    surface.style.cssText = `position:absolute;left:0;top:0;width:${Math.max(800,editor.clientWidth)}px;background:white;color:#292524;z-index:-10000;pointer-events:none;overflow:visible;`;
    surface.setAttribute('aria-hidden', 'true');
    const style = document.createElement('style');
    const fontCss = await embeddedFontCss();
    style.textContent = fontCss + '\n#pdf-export-surface *{animation:none!important;transition:none!important;opacity:1!important} #pdf-export-surface .pdf-text-section{padding:24px 64px;font:24px/1.5 "EB Garamond",serif;white-space:pre-wrap;overflow-wrap:anywhere} #pdf-export-surface h2{font:bold 28px/1.5 sans-serif;margin-bottom:16px} #pdf-export-surface .qa-pdf-legend{display:flex;flex-wrap:wrap;gap:10px 22px;padding:0 64px 28px;font:18px/1.4 Inter,sans-serif;color:#44403c} #pdf-export-surface .qa-pdf-legend b{font-weight:700;letter-spacing:.06em;text-transform:uppercase;font-size:13px;color:#78716c;align-self:center} #pdf-export-surface .qa-pdf-legend span{display:inline-flex;align-items:center;gap:8px} #pdf-export-surface .qa-pdf-legend i{display:inline-block;width:18px;height:18px;border-radius:4px;background:var(--highlight-color)}';
    surface.append(style);
    const reading = document.createElement('div');
    reading.style.padding = '96px 0 24px';
    surface.append(reading);
    document.body.append(surface);
    unmount = renderReading(reading);
    for (const [title, text] of [['Translation', translation], ['Scholarly Notes', notes]]) {
      if (!text.trim()) continue;
      const section = document.createElement('section');
      section.className = 'pdf-text-section';
      const heading = document.createElement('h2'); heading.textContent = title;
      const body = document.createElement('div'); body.textContent = text;
      section.append(heading, body); surface.append(section);
    }
    // Let React commit and its ResizeObserver settle connection geometry.
    await new Promise(resolve => setTimeout(resolve, 150));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const width = Math.ceil(surface.getBoundingClientRect().width), height = Math.ceil(surface.scrollHeight);
    const pdf = new window.jspdf.jsPDF({orientation:'p',unit:'pt',format:'a4'});
    const margin = 32, pageWidth = pdf.internal.pageSize.getWidth(), pageHeight = pdf.internal.pageSize.getHeight();
    const printWidth = pageWidth - 2 * margin, capacity = Math.floor((pageHeight - 2 * margin) * width / printWidth);
    const top = surface.getBoundingClientRect().top;
    const protectedRows = [...surface.querySelectorAll('[draggable]')].map(el => {
      const rects = [el, ...el.parentElement.querySelectorAll('.pdf-annotation,.pdf-marker')].map(node => node.getBoundingClientRect());
      return {top:Math.min(...rects.map(r=>r.top)),bottom:Math.max(...rects.map(r=>r.bottom))};
    });
    protectedRows.push(...[...surface.querySelectorAll('h2')].map(el=>el.getBoundingClientRect()));
    for (const el of surface.querySelectorAll('.pdf-text-section > div')) {
      const range = document.createRange(); range.selectNodeContents(el);
      protectedRows.push(...range.getClientRects());
    }
    let offset = 0, page = 0;
    while (offset < height) {
      let end = Math.min(height, offset + capacity);
      // Move the page break above any word/annotation/text line it intersects.
      for (let attempt = 0; attempt < 30; attempt++) {
        const crossing = protectedRows.filter(rect => rect.top - top < end && rect.bottom - top > end);
        if (!crossing.length) break;
        const candidate = Math.floor(Math.min(...crossing.map(rect => rect.top - top))) - 2;
        if (candidate <= offset + capacity / 2) break;
        end = candidate;
      }
      const tile = document.createElement('div');
      tile.style.cssText = `position:absolute;left:0;top:0;width:${width}px;height:${end-offset}px;overflow:hidden;background:white;z-index:-9999;pointer-events:none`;
      const copy = surface.cloneNode(true);
      copy.style.top = `${-offset}px`;
      copy.style.zIndex = 'auto';
      tile.append(copy); document.body.append(tile);
      let canvas;
      try {
        canvas = await window.html2canvas(tile, {
          foreignObjectRendering:true, scale:2, width, height:end-offset,
          useCORS:true, backgroundColor:'#ffffff', logging:false,
          onclone: doc => {
            doc.documentElement.classList.remove('dark'); doc.body.classList.remove('dark');
            // html2canvas drops <style> blocks from its copy and snapshots only the copied
            // section, so put the embedded font back inside each copied export surface.
            if (fontCss) doc.querySelectorAll('#pdf-export-surface').forEach(el => { const face = doc.createElement('style'); face.textContent = fontCss; el.prepend(face); });
          }
        });
      } finally { tile.remove(); }
      if (page++) pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/jpeg',0.94),'JPEG',margin,margin,printWidth,(end-offset)*printWidth/width);
      canvas.width=canvas.height=0;
      offset=end;
    }
    pdf.save('latin-annotations.pdf');
  } catch (error) {
    console.error('PDF export failed:', error);
    alert('Could not export PDF. ' + error.message);
  } finally {
    unmount?.(); surface?.remove(); exporting=false;
    if (button) { button.disabled=false; button.removeAttribute('aria-busy'); }
  }
}
