const fs = require('fs');
let content = fs.readFileSync('src/sections/WorksSection.html', 'utf8');

content = content.replace(/ border-radius: inherit; width: 100%; height: 100%; object-fit: cover;/g, '');

fs.writeFileSync('src/sections/WorksSection.html', content);
console.log('Fixed styles.');
