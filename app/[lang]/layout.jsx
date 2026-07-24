import MobileNavigation from '../../components/MobileNavigation';
import { notFound } from 'next/navigation';

const favicon =
  '/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/69db8ebbbd255b928663ea94_Service%20Icon%2002_khVt.svg';

const metadataByLanguage = {
  ru: {
    title: 'fromchik.dev — Full-stack разработка под ключ',
    description:
      'Создаю цифровые продукты под ключ: сайты и лендинги, Telegram-боты, админ-панели, автоматизацию и MVP — от идеи до запуска.',
    locale: 'ru_RU',
  },
  ua: {
    title: 'fromchik.dev — Full-stack розробка під ключ',
    description:
      'Створюю цифрові продукти під ключ: сайти й лендинги, Telegram-боти, адмін-панелі, автоматизацію та MVP — від ідеї до запуску.',
    locale: 'uk_UA',
  },
  us: {
    title: 'fromchik.dev — Full-stack development from idea to launch',
    description:
      'I build complete digital products: websites and landing pages, Telegram bots, admin panels, automation, and MVPs — from idea to launch.',
    locale: 'en_US',
  },
};

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const pageMetadata = metadataByLanguage[lang];

  if (!pageMetadata) {
    return {};
  }

  return {
    metadataBase: new URL('https://fromchik.dev'),
    title: pageMetadata.title,
    description: pageMetadata.description,
    icons: {
      icon: [{ url: favicon, type: 'image/svg+xml' }],
      shortcut: favicon,
    },
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ru: '/ru',
        uk: '/ua',
        en: '/us',
      },
    },
    openGraph: {
      type: 'website',
      url: `/${lang}`,
      siteName: 'fromchik.dev',
      title: pageMetadata.title,
      description: pageMetadata.description,
      locale: pageMetadata.locale,
    },
    twitter: {
      card: 'summary',
      title: pageMetadata.title,
      description: pageMetadata.description,
    },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!['ru', 'us', 'ua'].includes(lang)) {
    notFound();
  }

  const htmlLang = lang === 'ua' ? 'uk' : lang === 'us' ? 'en' : 'ru';

  return (
    <html
      data-wf-domain="fromchik.dev"
      data-wf-page="69d9e25877132f1e538cdf12"
      data-wf-site="69d9e25877132f1e538cdf25"
      lang={htmlLang}
      className="w-mod-js trancy-und w-mod-ix w-mod-ix3 wf-funneldisplay-n7-active wf-inter-n4-active wf-inter-n5-active wf-inter-n6-active wf-inter-n7-active wf-intertight-n4-active wf-intertight-n5-active wf-intertight-n6-active wf-intertight-n7-active wf-funneldisplay-n3-active wf-funneldisplay-n4-active wf-funneldisplay-n5-active wf-funneldisplay-n6-active wf-inter-n3-active wf-intertight-n3-active wf-lilex-n3-active wf-lilex-n4-active wf-lilex-n5-active wf-lilex-n6-active wf-lilex-n7-active wf-active lenis"
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="generator" content="Webflow" />
        <link href="https://cdn.prod.website-files.com/" rel="preconnect" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/" rel="preconnect" />
        <link href="https://fonts.gstatic.com/" rel="preconnect" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/aelixa.webflow.shared.000bf55f7_khVt.css" />
        <link rel="stylesheet" href="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/css_khVt.css" />
        <link rel="stylesheet" href="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/lenis_khVt.css" />
        <link rel="stylesheet" href="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/eduser_khVt.css" />
        <link rel="stylesheet" href="/mobile-overrides.css" />
        <style>{`.wf-force-outline-none[tabindex="-1"]:focus{outline:none;}`}</style>
        <style>{`html.w-mod-js:not(.w-mod-ix3) :is([heading-animate="on-scroll"], .button-icon, .footer-big-text, .heading-style-01.weight-semi-bold, .hero-title-icon-wrap) {visibility: hidden !important;}`}</style>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/webfont_khVt.js"></script>
        <script dangerouslySetInnerHTML={{ __html: "WebFont.load({  google: {    families: [\"Funnel Display:300,400,500,600,700\",\"Inter:300,400,500,600,700\",\"Inter Tight:300,400,500,600,700\",\"Lilex:300,400,500,600,700\"]  }});" }} />
        <script dangerouslySetInnerHTML={{ __html: "!function(o,c){var n=c.documentElement,t=\" w-mod-\";n.className+=t+\"js\",(\"ontouchstart\"in o||o.DocumentTouch&&c instanceof DocumentTouch)&&(n.className+=t+\"touch\")}(window,document);" }} />
        <script dangerouslySetInnerHTML={{ __html: "window.__WEBFLOW_CURRENCY_SETTINGS = {\"currencyCode\":\"USD\",\"symbol\":\"$\",\"decimal\":\".\",\"fractionDigits\":2,\"group\":\",\",\"template\":\"{{wf {\\\"path\\\":\\\"symbol\\\",\\\"type\\\":\\\"PlainText\\\"} }} {{wf {\\\"path\\\":\\\"amount\\\",\\\"type\\\":\\\"CommercePrice\\\"} }} {{wf {\\\"path\\\":\\\"currencyCode\\\",\\\"type\\\":\\\"PlainText\\\"} }}\",\"hideDecimalForWholeNumbers\":false};" }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <MobileNavigation />
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/jquery-3.5.1.min.dc5e7f18c8_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/webflow.schunk.172ec51a511480e2_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/webflow.schunk.902bb87e6ec10253_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/webflow.schunk.12f66a7a1043bbab_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/webflow.ee188e5b.401288833105f35e_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/gsap.min_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/SplitText.min_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/ScrollTrigger.min_khVt.js"></script>
        <script src="/Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files/lenis.min_khVt.js"></script>
        <script dangerouslySetInnerHTML={{ __html: "\n// Initialize Lenis\nconst lenis = new Lenis({\n\tlerp: 0.1,\n});\n\n// Update ScrollTrigger on scroll\nlenis.on('scroll', ScrollTrigger.update);\n\n// Connect GSAP ticker to Lenis\ngsap.ticker.add((time) => {\n  lenis.raf(time * 1000);\n});\ngsap.ticker.lagSmoothing(0);\n\n// Custom mobile animations\nfunction initMobileAnimations() {\n  if (window.innerWidth > 767) return;\n  const observer = new IntersectionObserver((entries) => {\n    entries.forEach(entry => {\n      if (entry.isIntersecting) {\n        entry.target.classList.add('is-visible');\n        observer.unobserve(entry.target);\n      }\n    });\n  }, { threshold: 0.1 });\n  document.querySelectorAll('.projects-flex-wrapper').forEach(el => observer.observe(el));\n}\nif (document.readyState === 'loading') {\n  document.addEventListener('DOMContentLoaded', initMobileAnimations);\n} else {\n  initMobileAnimations();\n}\n" }} />
      </body>
    </html>
  );
}
