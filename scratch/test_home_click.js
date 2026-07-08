const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const ARTIFACTS_DIR = 'C:/Users/fromc/.gemini/antigravity/brain/a02229ff-f53c-44bf-a160-2092e9df845e';

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 375, height: 812 }); // iPhone X size
  
  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Wait for the hamburger to be available
  await page.waitForSelector('.hamburger');

  // Click hamburger to open menu
  console.log('Clicking hamburger...');
  await page.click('.hamburger');
  await new Promise(r => setTimeout(r, 500));
  
  // Take screenshot of opened menu
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'menu_open.png'), fullPage: true });

  // Click "Главная" (Home) link in the nav menu
  console.log('Clicking Home link...');
  // Find a link with text containing "Главная" or similar inside .nav-menu
  const homeLink = await page.evaluateHandle(() => {
    const links = Array.from(document.querySelectorAll('.nav-menu a'));
    return links.find(a => a.textContent.includes('Главная')) || links[0]; // fallback to first link
  });
  
  if (homeLink) {
    await homeLink.click();
    console.log('Clicked Home link.');
  } else {
    console.log('Home link not found.');
  }
  
  await new Promise(r => setTimeout(r, 1000));
  
  // Capture screenshot after clicking
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'after_home_click.png'), fullPage: true });
  
  // Check the height of .w-nav-overlay and .nav-menu
  const overlayHeight = await page.evaluate(() => {
    const overlay = document.querySelector('.w-nav-overlay');
    return overlay ? overlay.style.height || getComputedStyle(overlay).height : 'not found';
  });

  const overlayDisplay = await page.evaluate(() => {
    const overlay = document.querySelector('.w-nav-overlay');
    return overlay ? overlay.style.display || getComputedStyle(overlay).display : 'not found';
  });

  const menuDisplay = await page.evaluate(() => {
    const menu = document.querySelector('.nav-menu');
    return menu ? menu.style.display || getComputedStyle(menu).display : 'not found';
  });

  const isWOpenOnHamburger = await page.evaluate(() => {
    const btn = document.querySelector('.hamburger');
    return btn ? btn.classList.contains('w--open') : false;
  });

  console.log(`Overlay Height: ${overlayHeight}`);
  console.log(`Overlay Display: ${overlayDisplay}`);
  console.log(`Menu Display: ${menuDisplay}`);
  console.log(`Hamburger w--open: ${isWOpenOnHamburger}`);

  await browser.close();
})();
