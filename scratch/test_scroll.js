const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));
  
  // Find the 'Обо мне' link in the navbar and click it
  console.log('Clicking "Обо мне" link...');
  const links = await page.$$('.nav-link');
  let aboutLink = null;
  for (const link of links) {
    const text = await page.evaluate(el => el.innerText, link);
    if (text.includes('Обо мне') || text.includes('О мне')) {
      aboutLink = link;
      break;
    }
  }
  
  if (aboutLink) {
    await aboutLink.click();
    console.log('Clicked. Waiting 3 seconds for scroll and transition...');
    await new Promise(r => setTimeout(r, 3000));
    
    // Check computed visibility of the heading in About Us section
    const headingDiagnostics = await page.evaluate(() => {
      const h1 = document.querySelector('#about h1');
      return h1 ? {
        text: h1.innerText,
        display: window.getComputedStyle(h1).display,
        visibility: window.getComputedStyle(h1).visibility,
        opacity: window.getComputedStyle(h1).opacity,
        boundingBox: h1.getBoundingClientRect()
      } : null;
    });
    console.log('Heading diagnostics after navigation:', headingDiagnostics);
  } else {
    console.log('About link not found!');
  }
  
  await browser.close();
})();
