const fs = require('fs');
const css = fs.readFileSync('public/Aelixa - Webflow Ecommerce website template_files/aelixa.webflow.shared.000bf55f7_khVt.css', 'utf8');

const lines = css.split('\n');
lines.forEach((line, index) => {
  if (line.includes('display: none') || line.includes('visibility: hidden') || line.includes('opacity: 0')) {
    // Print the selector by looking backwards for the start of the rule
    let selectorLines = [];
    for (let i = index - 1; i >= 0; i--) {
      if (lines[i].includes('}') || lines[i].includes('{')) {
        break;
      }
      selectorLines.unshift(lines[i]);
    }
    const selector = selectorLines.join(' ').trim() + ' ' + line.trim();
    if (selector.includes('w-') || selector.includes('nav') || selector.includes('open')) {
      console.log(`Line ${index + 1}: ${selector}`);
    }
  }
});
