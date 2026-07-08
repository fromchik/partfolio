const fs = require('fs');
let content = fs.readFileSync('src/sections/WorksSection.html', 'utf8');

// Replace the previous fix
content = content.replace(/object-fit: cover; object-position: top center; width: 100%; height: 100%; border-radius: inherit;/g, 'width: 100%; height: auto; display: block; border-radius: inherit;');

fs.writeFileSync('src/sections/WorksSection.html', content);
console.log('Set to height: auto');
