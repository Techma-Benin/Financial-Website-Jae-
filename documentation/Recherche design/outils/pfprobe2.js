const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('https://primefold.ai/', { waitUntil: 'networkidle', timeout: 60000 });
  for (let i=0;i<60;i++){ await p.mouse.wheel(0,150); await p.waitForTimeout(50);} 
  await p.waitForTimeout(1500);
  console.log(await p.evaluate(() => JSON.stringify([...document.querySelectorAll('canvas')].map(c => { const r=c.getBoundingClientRect(); let a=c; let txt=''; for(let i=0;i<8&&a;i++){a=a.parentElement; if(a&&a.textContent.trim()){txt=a.textContent.trim().slice(0,50);break;}} return [c.width,c.height,Math.round(r.top+scrollY),Math.round(r.width),c.getContext?'' :'', txt, c.dataset? JSON.stringify(c.dataset):'' ]; }))));
  // eyebrow html
  console.log(await p.evaluate(() => { const e=[...document.querySelectorAll('p,span,div')].find(x=>x.childElementCount<3 && /^Ask\. Understand\. Act\.$/.test(x.textContent.trim())); let c=e; for(let i=0;i<3;i++) c=c.parentElement; return c.outerHTML.replace(/class="[^"]*"/g,'').slice(0,2500); }));
  await b.close();
})();
