// Layout and navigation check. Serve the deck over http, open it and run this whole file in the page
// (browser console, or the evaluate() of any browser tool). Resolves to { ok, slides, problems }.
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const sizes = [[1920, 1080], [1280, 720], [1440, 900], [1024, 768], [390, 844], [844, 390]];
  const problems = [];
  let slides = 0;
  await Promise.all(sizes.map(async ([w, h]) => {
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;opacity:0;pointer-events:none;border:0`;
    f.src = location.pathname + '?check=' + w;
    document.body.append(f);
    await new Promise(r => (f.onload = r));
    const d = f.contentDocument, win = f.contentWindow, at = `${w}x${h}`;
    await d.fonts.ready;
    d.head.insertAdjacentHTML('beforeend', '<style>*,*::before{animation:none!important;transition:none!important}</style>');
    const S = [...d.querySelectorAll('.slide')], cur = () => S.findIndex(s => s.classList.contains('active')) + 1;
    const key = k => d.body.dispatchEvent(new win.KeyboardEvent('keydown', { key: k, bubbles: true }));
    slides = S.length;
    key('Home');
    for (let n = 1; n <= S.length; n++) {
      await wait(20);
      if (cur() !== n) problems.push(`${at}: expected slide ${n}, got ${cur()}`);
      const s = S[n - 1];
      if (win.getComputedStyle(s).visibility !== 'visible') problems.push(`${at} slide ${n}: not visible`);
      for (const e of s.querySelectorAll('.slide-content *')) {
        const r = e.getBoundingClientRect();
        if (r.width && (r.top < -1 || r.left < -1 || r.bottom > h + 1 || r.right > w + 1)) { problems.push(`${at} slide ${n}: <${e.tagName.toLowerCase()}> "${e.textContent.trim().slice(0, 30)}" leaves the screen`); break; }
      }
      for (const i of s.querySelectorAll('img')) if (!i.complete || !i.naturalWidth) problems.push(`slide ${n}: broken image ${i.getAttribute('src')}`);
      key('ArrowRight');
    }
    key('Home'); if (cur() !== 1) problems.push(`${at}: Home failed`);
    f.remove();
  }));
  return { ok: !problems.length, slides, problems };
})();
