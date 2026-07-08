const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const urls = [
    { url: 'https://target-seven-kappa.vercel.app', file: 'public/projects/target-seven.png' },
    { url: 'https://cleanvanna.vercel.app', file: 'public/projects/cleanvanna.png' },
    { url: 'https://megashop-six.vercel.app', file: 'public/projects/megashop.png' },
    { url: 'https://furniture-gamma-hazel.vercel.app', file: 'public/projects/furniture.png' }
  ];

  for (const { url, file } of urls) {
    try {
      console.log(`Navigating to ${url}...`);
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
      // wait a bit for animations
      await new Promise(r => setTimeout(r, 2000));
      await page.screenshot({ path: file });
      console.log(`Saved screenshot to ${file}`);
    } catch (err) {
      console.error(`Error capturing ${url}:`, err.message);
    }
  }

  await browser.close();
})();
