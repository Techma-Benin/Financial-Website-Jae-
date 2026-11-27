const { chromium } = require('playwright');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto('https://primefold.ai/', { waitUntil: 'networkidle', timeout: 60000 });
  // dismiss cookie
  try { await p.getByRole('button', { name: 'Reject All' }).click({ timeout: 3000 }); } catch {}
  const shot = async (n, clip) => p.screenshot({ path: `${out}/${n}.jpg`, quality: 60, clip });
  const scrollToText = async (re) => { const y = await p.evaluate((src) => { const r = new RegExp(src); const e=[...document.querySelectorAll('h1,h2,h3,p')].find(x=>r.test(x.textContent)); return e.getBoundingClientRect().top + scrollY; }, re.source); await p.evaluate(y=>scrollTo(0,y-120), y); await p.waitForTimeout(1500); };
  // 1 hero button hover
  const btn = p.getByRole('link', { name: 'Book a call' }).nth(1);
  await shot('btn-rest', { x: 0, y: 150, width: 500, height: 150 });
  const bb = await p.evaluate(() => { const a=[...document.querySelectorAll('a')].filter(a=>/^Book a call$/.test(a.textContent.trim())); return a.map(x=>{const r=x.getBoundingClientRect(); return [r.x,r.y,r.width,r.height]}); });
  console.log('book buttons', JSON.stringify(bb));
  const hb = bb.find(r => r[1] > 100 && r[1] < 800);
  if (hb) { await p.mouse.move(hb[0]+hb[2]/2, hb[1]+hb[3]/2); for (let i=0;i<4;i++){ await p.waitForTimeout(150); await shot('btn-hover-'+i, { x: hb[0]-30, y: hb[1]-20, width: 320, height: 80 }); } }
  // hero tab hover
  await p.mouse.move(700, 860); await p.waitForTimeout(1200); await shot('hero-tabhover');
  // 2 how section: frames over 6s
  await scrollToText(/How a question becomes/);
  for (let i=0;i<8;i++){ await shot('how-'+i); await p.waitForTimeout(700); }
  // 3 products hover
  await scrollToText(/Turn questions into better/);
  await p.evaluate(()=>scrollBy(0,250)); await p.waitForTimeout(1200);
  await shot('prod-rest');
  await p.mouse.move(300, 500); await p.waitForTimeout(1000); await shot('prod-hover1');
  await p.mouse.move(800, 500); await p.waitForTimeout(1000); await shot('prod-hover2');
  // 4 roles row hover
  await scrollToText(/Built for every team/);
  await p.evaluate(()=>scrollBy(0,150)); await p.waitForTimeout(1000); await shot('roles-rest');
  await p.mouse.move(500, 600); await p.waitForTimeout(1000); await shot('roles-hover');
  // 5 trust
  await scrollToText(/Trust, built into/); for (let i=0;i<3;i++){ await shot('trust-'+i); await p.waitForTimeout(900);} 
  // 6 outcomes hover
  await scrollToText(/Real impact/); await p.evaluate(()=>scrollBy(0,250)); await p.waitForTimeout(1000); await shot('outcomes-rest'); await p.mouse.move(400,500); await p.waitForTimeout(1000); await shot('outcomes-hover');
  // 7 CTA canvas
  await scrollToText(/Ask your data/); 
  for (let i=0;i<4;i++){ await shot('cta-'+i); await p.waitForTimeout(800); }
  await p.mouse.move(300, 300, {steps: 10}); await p.mouse.move(1100, 500, {steps: 20}); await shot('cta-mouse');
  await b.close();
})();
