const { chromium } = require('/home/tia/work/ai-del-marketplace/node_modules/playwright');
const files = ['01-modern-saas','02-dark-premium','03-editorial-marketplace'];
const out = process.argv[2];
(async () => {
  const b = await chromium.launch();
  const qa = [];
  for (const f of files) for (const w of [390, 1440]) for (const scheme of ['light','dark']) {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, colorScheme: scheme });
    const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///home/tia/work/ai-del-marketplace/design/pricing/' + f + '.html');
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${out}/${f}-${scheme}-${w}.png`, fullPage: true });
    const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    // toggles + calc checks (once per file at 1440 light)
    let checks = {};
    if (w === 1440 && scheme === 'light') {
      checks.annual = await p.textContent('#aaPrice');
      await p.click('#bMonthly'); checks.monthly = await p.textContent('#aaPrice'); checks.monthlyBill = await p.textContent('#aaBill');
      await p.check('#launchSw'); checks.launchMonthly = await p.textContent('#aaPrice'); await p.click('#bAnnual'); checks.launchAnnual = await p.textContent('#aaPrice');
      await p.uncheck('#launchSw');
      checks.sumBuy = await p.textContent('#sumBuy'); checks.verdict = await p.textContent('#verdict');
      await p.check('#incSoon'); await p.waitForTimeout(100);
      checks.calcRowsWithSoon = await p.locator('#calcList input').count();
      // keyboard: tab reaches toggle
      await p.keyboard.press('Tab'); checks.firstFocus = await p.evaluate(() => document.activeElement?.textContent?.trim().slice(0,30));
      // contrast spot check: muted on surface
      checks.faqOpen = await p.evaluate(() => { const d = document.querySelector('details'); d.open = true; return d.open; });
    }
    qa.push({ f, w, scheme, overflow, errs, ...checks });
    await p.close();
  }
  await b.close();
  console.log(JSON.stringify(qa, null, 1));
})();
