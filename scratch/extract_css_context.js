const fs = require('fs');
const css = fs.readFileSync('public/Aelixa - Webflow Ecommerce website template_files/aelixa.webflow.shared.000bf55f7_khVt.css', 'utf8');

// Find all occurrences of w-nav-overlay and print the surrounding lines/rules
const lines = css.split('\n');
lines.forEach((line, index) => {
  if (line.includes('w-nav-overlay')) {
    console.log(`Line ${index + 1}: ${line}`);
    // Print 5 lines before and 10 lines after
    const start = Math.max(0, index - 5);
    const end = Math.min(lines.length, index + 15);
    console.log('--- Context ---');
    console.log(lines.slice(start, end).join('\n'));
    console.log('===============\n');
  }
});
