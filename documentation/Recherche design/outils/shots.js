const { chromium } = require('playwright');
const [,, outDir, w, h, ...urls] = process.argv;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  for (const u of urls) {
    const [name, url] = u.split('=');
    const p = await ctx.newPage();
    try {
      await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    } catch (e) { console.log('goto', name, e.message); }
    await p.waitForTimeout(2500);
    const H = await p.evaluate(() => document.documentElement.scrollHeight);
    let i = 0;
    for (let y = 0; y < H && i < 22; y += (+h) * 0.9, i++) {
      await p.evaluate(y => window.scrollTo({ top: y, behavior: 'instant' }), y);
      await p.waitForTimeout(1200);
      await p.screenshot({ path: `${outDir}/${name}-${String(i).padStart(2,'0')}.jpg`, quality: 55 });
    }
    console.log(name, 'height', H, 'shots', i);
    await p.close();
  }
  await b.close();
})();
