const { chromium } = require('playwright');
const [,, out, url, scrollTo] = process.argv;
(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: out, size: { width: 1440, height: 900 } } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: 'commit' });
  await p.waitForTimeout(6000);
  if (scrollTo) { for (let i = 0; i < +scrollTo; i += 120) { await p.mouse.wheel(0, 120); await p.waitForTimeout(60); } await p.waitForTimeout(1500);
    for (let i = 0; i < 1200; i += 120) { await p.mouse.wheel(0, -120); await p.waitForTimeout(60); } await p.waitForTimeout(1500); }
  await ctx.close(); await b.close();
})();
