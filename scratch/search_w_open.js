const fs = require('fs');
const css = fs.readFileSync('public/Aelixa - Webflow Ecommerce website template_files/aelixa.webflow.shared.000bf55f7_khVt.css', 'utf8');

const lines = css.split('\n');
lines.forEach((line, index) => {
  if (line.includes('w--open')) {
    console.log(`Line ${index + 1}: ${line}`);
    const start = Math.max(0, index - 3);
    const end = Math.min(lines.length, index + 7);
    console.log('--- Context ---');
    console.log(lines.slice(start, end).join('\n'));
    console.log('===============\n');
  }
});
