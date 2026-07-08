const fs = require('fs');
let content = fs.readFileSync('src/sections/WorksSection.html', 'utf8');

const fallbacks = [
  {
    url: 'https://target-seven-kappa.vercel.app',
    imgPath: '/projects/target-seven.png'
  },
  {
    url: 'https://nuvera-chi.vercel.app/ua',
    imgPath: '/projects/nuvera.png'
  },
  {
    url: 'https://megashop-six.vercel.app',
    imgPath: '/projects/megashop.png'
  },
  {
    url: 'https://furniture-gamma-hazel.vercel.app',
    imgPath: '/projects/furniture.png'
  }
];

fallbacks.forEach(f => {
  const iframeRegex = new RegExp(`<iframe src="${f.url.replace(/\//g, '\\/')}" class="works-card-image"[^>]+><\\/iframe>`);
  const replacement = `<!-- TODO: Сюда нужно положить реальные скриншоты проектов -->\n<img src="${f.imgPath}" alt="Project Preview" class="works-card-image" loading="lazy" style="transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg); transform-style: preserve-3d; border-radius: inherit; width: 100%; height: 100%; object-fit: cover;" />`;
  content = content.replace(iframeRegex, replacement);
});

fs.writeFileSync('src/sections/WorksSection.html', content);
console.log('Successfully applied fallback images');
