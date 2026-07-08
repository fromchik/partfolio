import fs from 'node:fs';
import path from 'node:path';

export default function RawHtmlSection({ fileName, lang }) {
  const currentLang = ['ru', 'us', 'ua'].includes(lang) ? lang : 'ru';
  const filePath = path.join(process.cwd(), 'src', 'sections', currentLang, fileName);
  let html = fs.readFileSync(filePath, 'utf8');

  // Replace local anchor links to keep current language route
  html = html.replaceAll('href="/#', `href="/${currentLang}/#`);

  // display: contents keeps React's required wrapper from changing the original Webflow layout.
  return (
    <div
      style={{ display: 'contents' }}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
