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
  await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
  
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));
  
  console.log('Capturing before click screenshot...');
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'before_click_fixed.png') });
  
  console.log('Clicking hamburger...');
  await page.click('.hamburger');
  await new Promise(r => setTimeout(r, 1000));
  
  console.log('Capturing after click screenshot...');
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, 'after_click_fixed.png') });
  
  // Find diagnostic styling metrics
  const info = await page.evaluate(() => {
    const results = [];
    
    // Check if body or page-wrapper has been hidden or opacity set to 0
    const body = document.body;
    const pageWrapper = document.querySelector('.page-wrapper');
    
    results.push({
      selector: 'body',
      display: window.getComputedStyle(body).display,
      visibility: window.getComputedStyle(body).visibility,
      opacity: window.getComputedStyle(body).opacity
    });
    
    if (pageWrapper) {
      results.push({
        selector: '.page-wrapper',
        display: window.getComputedStyle(pageWrapper).display,
        visibility: window.getComputedStyle(pageWrapper).visibility,
        opacity: window.getComputedStyle(pageWrapper).opacity
      });
    }
    
    // Find all fixed/absolute elements
    const allElements = document.querySelectorAll('*');
    for (const el of allElements) {
      const style = window.getComputedStyle(el);
      const isVisible = style.display !== 'none' && style.visibility !== 'hidden' && parseFloat(style.opacity) > 0;
      if (isVisible) {
        const position = style.position;
        if (position === 'fixed' || position === 'absolute') {
          const width = el.offsetWidth;
          const height = el.offsetHeight;
          const zIndex = parseInt(style.zIndex) || 0;
          if (width > 200 && height > 200 && zIndex > 0) {
            results.push({
              tag: el.tagName,
              id: el.id,
              className: el.className,
              position,
              width,
              height,
              zIndex,
              backgroundColor: style.backgroundColor,
              color: style.color
            });
          }
        }
      }
    }
    
    // Check text/headings visibility
    const headings = document.querySelectorAll('h1, h2, h3, p, .text-xl, .text-l');
    const headingInfo = Array.from(headings).slice(0, 10).map(h => ({
      tag: h.tagName,
      className: h.className,
      text: h.innerText.substring(0, 30),
      display: window.getComputedStyle(h).display,
      visibility: window.getComputedStyle(h).visibility,
      opacity: window.getComputedStyle(h).opacity
    }));
    
    return { results, headingInfo };
  });
  
  console.log('Diagnostic Results:');
  console.log(JSON.stringify(info, null, 2));
  
  await browser.close();
})();
