const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  // Use desktop viewport first
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));
  
  // Check headings visibility before click
  const before = await page.evaluate(() => {
    const h1 = document.querySelector('.hero-section h1');
    return h1 ? {
      text: h1.innerText,
      visibility: window.getComputedStyle(h1).visibility,
      opacity: window.getComputedStyle(h1).opacity
    } : null;
  });
  console.log('H1 before click on navbar:', before);
  
  // Click on the navbar wrapper (but not on any links or button)
  console.log('Clicking navbar...');
  await page.click('.navbar');
  await new Promise(r => setTimeout(r, 1000));
  
  // Check headings visibility after click
  const after = await page.evaluate(() => {
    const h1 = document.querySelector('.hero-section h1');
    return h1 ? {
      text: h1.innerText,
      visibility: window.getComputedStyle(h1).visibility,
      opacity: window.getComputedStyle(h1).opacity
    } : null;
  });
  console.log('H1 after click on navbar:', after);
  
  await browser.close();
})();
