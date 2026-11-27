const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://datalign.com/', { waitUntil: 'commit' });
  const t0 = Date.now(); const rows = [];
  while (Date.now() - t0 < 5000) {
    const r = await p.evaluate(() => {
      const v = document.querySelector('video'); const h = document.querySelector('h1');
      if (!v) return null;
      // walk up to find rounded container
      let c = v, box=null; for (let i=0;i<8&&c;i++){ const s=getComputedStyle(c); if (s.borderRadius!=='0px' && s.overflow!=='visible'){box=c;break;} c=c.parentElement; }
      box = box||v.parentElement;
      const rb = box.getBoundingClientRect(); const sb = getComputedStyle(box);
      const hs = h ? getComputedStyle(h) : null; const hp = h? getComputedStyle(h.parentElement):null;
      const nav = document.querySelector('nav'); const ns = nav? getComputedStyle(nav.parentElement):null;
      return { box: [Math.round(rb.x), Math.round(rb.y), Math.round(rb.width), Math.round(rb.height)], rad: sb.borderRadius, tf: sb.transform,
        h1op: hp && hp.opacity, h1tf: hp && hp.transform, h1filter: hp && hp.filter, navop: ns && ns.opacity, vt: v.currentTime.toFixed(2) };
    }).catch(()=>null);
    rows.push([Date.now()-t0, JSON.stringify(r)]);
    await p.waitForTimeout(100);
  }
  let last=''; for (const [t,r] of rows) { if (r!==last) console.log(t, r); last=r; }
  // also sizes of h1, p, button
  console.log(await p.evaluate(() => { const h=document.querySelector('h1'); const sec=h.closest('section')||h.parentElement.parentElement; const q=[...sec.querySelectorAll('h1,p,a')].slice(0,5).map(e=>{const s=getComputedStyle(e);const r=e.getBoundingClientRect();return [e.tagName,e.textContent.trim().slice(0,40),s.fontSize,s.fontFamily.split(',')[0],s.textAlign,Math.round(r.x),Math.round(r.y),Math.round(r.width)]}); return JSON.stringify(q); }));
  await b.close();
})();
