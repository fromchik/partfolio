const fs = require('fs');
let content = fs.readFileSync('src/sections/WorksSection.html', 'utf8');

const replacements = [
  {
    url: 'https://target-seven-kappa.vercel.app',
    title: 'Target Seven — сайт разработки',
    tag: '2026 — Next.js · TypeScript · Tailwind CSS',
    imgRegex: /<img[^>]+src="[^"]*Work%20Thumbnail%20Image%2001[^>]+>/,
    oldTitle: 'Лендинг клининговой компании',
    oldTag: '2026 — Next.js · Лендинг · UI/UX'
  },
  {
    url: 'https://nuvera-chi.vercel.app/ua',
    title: 'Nuvera — интернет-магазин косметики',
    tag: '2026 — Next.js · TypeScript · Tailwind CSS',
    imgRegex: /<img[^>]+src="[^"]*Work%20Thumbnail%20Image%2002[^>]+>/,
    oldTitle: 'Telegram-бот для мониторинга лидов',
    oldTag: '2026 — Python · Telegram API · Автоматизация'
  },
  {
    url: 'https://megashop-six.vercel.app',
    title: 'MegaShop — интернет-магазин',
    tag: '2026 — Next.js · TypeScript · Tailwind CSS',
    imgRegex: /<img[^>]+src="[^"]*Work%20Thumbnail%20Image%2003[^>]+>/,
    oldTitle: 'Портфолио Фромчика — перенос на Next.js',
    oldTag: '2026 — Next.js · React · GSAP'
  },
  {
    url: 'https://furniture-gamma-hazel.vercel.app',
    title: 'Клининг мебели — лендинг',
    tag: '2026 — Next.js · TypeScript · Tailwind CSS',
    imgRegex: /<img[^>]+src="[^"]*Work%20Thumbnail%20Image%2004[^>]+>/,
    oldTitle: 'Тренажёр печати Dogtype',
    oldTag: '2026 — React · Redux Toolkit · JavaScript'
  }
];

let hrefCount = 0;
content = content.replace(/href="https:\/\/t\.me\/fromchiiik"/g, () => {
  const replacement = `href="${replacements[hrefCount].url}"`;
  hrefCount++;
  return replacement;
});

replacements.forEach(r => {
  content = content.replace(r.imgRegex, `<iframe src="${r.url}" class="works-card-image" loading="lazy" style="width: 100%; height: 100%; border: none; pointer-events: none; transform: translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg); transform-style: preserve-3d; border-radius: inherit;"></iframe>`);
  content = content.replace(`<h2 class="heading-style-04 weight-semi-bold">${r.oldTitle}</h2>`, `<h2 class="heading-style-04 weight-semi-bold">${r.title}</h2>`);
  content = content.replace(`<div class="works-tag">${r.oldTag}</div>`, `<div class="works-tag">${r.tag}</div>`);
});

fs.writeFileSync('src/sections/WorksSection.html', content);
console.log('Successfully updated WorksSection.html');
