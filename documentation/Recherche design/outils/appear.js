const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(process.argv[2], { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(1500);
  const r = await p.evaluate(() => {
    const out = {};
    document.querySelectorAll('[style]').forEach(e => { const st = e.getAttribute('style'); const r = e.getBoundingClientRect(); if (r.top + scrollY < 1000) return; if (/opacity:\s*0(\.\d+)?[;"]?/.test(st) || /translate|scale|blur/.test(st)) { const m = (st.match(/(opacity:[^;]+|transform:[^;]+|filter:[^;]+|will-change:[^;]+)/g)||[]).join(' ; '); out[m] = (out[m]||0)+1; } });
    return Object.entries(out).sort((a,b)=>b[1]-a[1]).slice(0,15);
  });
  r.forEach(x => console.log(x[1], x[0].slice(0,200)));
  // header pill
  await p.evaluate(()=>scrollTo(0,2000)); await p.waitForTimeout(1200);
  console.log(await p.evaluate(() => { const a=[...document.querySelectorAll('a')].find(e=>/Sign in/.test(e.textContent)); let c=a, o=[]; for(let i=0;i<7&&c;i++){c=c.parentElement; const s=getComputedStyle(c); o.push([s.backgroundColor,s.backdropFilter,s.borderRadius,s.boxShadow.slice(0,60), Math.round(c.getBoundingClientRect().width)].join(' '));} return o.join('\n'); }));
  await b.close();
})();
