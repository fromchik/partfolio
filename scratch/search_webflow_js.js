const fs = require('fs');
const js = fs.readFileSync('public/Aelixa - Webflow Ecommerce website template_files/webflow.ee188e5b.401288833105f35e_khVt.js', 'utf8');

// Search for references to hamburger or w-nav-button
const terms = ['hamburger', 'w-nav-button', 'w-nav-menu', 'w-nav-overlay'];
terms.forEach(term => {
  let count = 0;
  let pos = js.indexOf(term);
  while (pos !== -1) {
    count++;
    // print snippet around the first few matches
    if (count <= 3) {
      console.log(`Match for "${term}" at pos ${pos}:`);
      console.log(js.substring(Math.max(0, pos - 100), Math.min(js.length, pos + 100)));
      console.log('---');
    }
    pos = js.indexOf(term, pos + 1);
  }
  console.log(`Total matches for "${term}": ${count}\n`);
});
