const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const sites = [
  { name: 'target-seven', url: 'https://target-seven-kappa.vercel.app' },
  { name: 'nuvera', url: 'https://nuvera-chi.vercel.app' },
  { name: 'megashop', url: 'https://megashop-six.vercel.app' },
  { name: 'furniture', url: 'https://furniture-gamma-hazel.vercel.app' }
];

const locales = ['ru', 'ua', 'en'];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800 });

  const outDir = path.join(__dirname, 'public', 'projects');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  for (const site of sites) {
    for (const locale of locales) {
      let targetUrl = `${site.url}/${locale}`;
      console.log(`Capturing ${targetUrl}`);
      try {
        const response = await page.goto(targetUrl, { waitUntil: 'networkidle2', timeout: 15000 });
        if (response && response.status() === 404) {
             console.log(`404 for ${targetUrl}, trying fallback to root`);
             await page.goto(site.url, { waitUntil: 'networkidle2', timeout: 15000 });
        }
        
        // Wait a bit for animations
        await new Promise(r => setTimeout(r, 2000));
        
        const outPath = path.join(outDir, `${site.name}-${locale}.png`);
        await page.screenshot({ path: outPath });
        console.log(`Saved ${outPath}`);
      } catch (e) {
        console.error(`Failed to capture ${targetUrl}: ${e.message}`);
      }
    }
  }

  await browser.close();
})();
