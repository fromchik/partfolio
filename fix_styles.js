const fs = require('fs');
let content = fs.readFileSync('src/sections/WorksSection.html', 'utf8');

// The original works-card-image had object-fit: cover, but let's see.
// Actually, setting object-fit: cover with object-position: top center is better if it is fixed height.
// Let's replace the inline styles I added with "object-fit: cover; object-position: top center; border-radius: inherit; width: 100%; height: 100%;"
// If I just remove them, it falls back to whatever the template had.

// Let's replace the bad inline styles with just object-fit: cover and object-position: top
content = content.replace(/border-radius: inherit; width: 100%; height: 100%; object-fit: cover;/g, 'border-radius: inherit; width: 100%; height: 100%; object-fit: cover; object-position: top center;');

fs.writeFileSync('src/sections/WorksSection.html', content);
console.log('Fixed styles.');
