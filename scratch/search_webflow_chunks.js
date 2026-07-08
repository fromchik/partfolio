const fs = require('fs');
const path = require('path');

const dir = 'public/Aelixa - Webflow Ecommerce website template_files/';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js'));

const terms = ['hamburger', 'w-nav-button', 'w-nav-menu', 'w-nav-overlay'];

files.forEach(file => {
  const filePath = path.join(dir, file);
  const js = fs.readFileSync(filePath, 'utf8');
  console.log(`Checking ${file}...`);
  terms.forEach(term => {
    let count = 0;
    let pos = js.indexOf(term);
    while (pos !== -1) {
      count++;
      if (count <= 2) {
        console.log(`  Match for "${term}" at pos ${pos}:`);
        console.log('  ' + js.substring(Math.max(0, pos - 50), Math.min(js.length, pos + 50)).replace(/\n/g, ' '));
        console.log('  ---');
      }
      pos = js.indexOf(term, pos + 1);
    }
    if (count > 0) {
      console.log(`  Total matches for "${term}": ${count}`);
    }
  });
  console.log('');
});
