const fs = require('fs');
let content = fs.readFileSync('src/sections/WorksSection.html', 'utf8');

// The original works-card-image had object-fit: cover, but let's see.
content = content.replace(/class="works-card-image" loading="lazy" style="/g, 'class="works-card-image" loading="lazy" style="object-fit: cover; object-position: top center; width: 100%; height: 100%; border-radius: inherit; ');

fs.writeFileSync('src/sections/WorksSection.html', content);
console.log('Added object-position: top center');
