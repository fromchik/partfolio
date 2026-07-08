import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sectionsDirectory = path.join(root, 'src', 'sections');
const TELEGRAM_URL = 'https://t.me/fromchiiik';

const sectionNames = [
  'Navbar.html',
  'HeroSection.html',
  'AboutUsSection.html',
  'MarqueeSection.html',
  'StrategicSloutionsSection.html',
  'ServicesSection.html',
  'WorksSection.html',
  'VisionSection.html',
  'OurMissionSection.html',
  'PricingSection.html',
  'TestimonialSection.html',
  'FaqSection.html',
  'BlogSection.html',
  'CtaSection.html',
  'FooterSection.html',
];

const escapeHtml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function replaceLiterals(html, replacements) {
  return replacements.reduce(
    (result, [from, to]) => result.replaceAll(from, to),
    html,
  );
}

function replaceOccurrences(html, from, replacements) {
  let searchFrom = 0;
  for (const replacement of replacements) {
    const index = html.indexOf(from, searchFrom);
    if (index === -1) break;
    html = html.slice(0, index) + replacement + html.slice(index + from.length);
    searchFrom = index + replacement.length;
  }
  return html;
}

function setAnchorHrefByText(html, text, href) {
  const needle = `>${text}<`;
  let searchFrom = 0;

  while (true) {
    const textIndex = html.indexOf(needle, searchFrom);
    if (textIndex === -1) break;

    const anchorStart = html.lastIndexOf('<a ', textIndex);
    const previousAnchorEnd = html.lastIndexOf('</a>', textIndex);
    if (anchorStart === -1 || anchorStart < previousAnchorEnd) {
      searchFrom = textIndex + needle.length;
      continue;
    }

    const openingEnd = html.indexOf('>', anchorStart);
    const openingTag = html.slice(anchorStart, openingEnd + 1);
    const localizedOpeningTag = /href="[^"]*"/.test(openingTag)
      ? openingTag.replace(/href="[^"]*"/, `href="${href}"`)
      : openingTag.replace(/>$/, ` href="${href}">`);

    html =
      html.slice(0, anchorStart) +
      localizedOpeningTag +
      html.slice(openingEnd + 1);
    searchFrom = textIndex + needle.length + localizedOpeningTag.length - openingTag.length;
  }

  return html;
}

function replaceElementByAriaLabel(html, fromLabel, toLabel, toText = toLabel) {
  const sourceAttribute = `aria-label="${fromLabel}"`;
  const targetAttribute = `aria-label="${toLabel}"`;
  let searchFrom = 0;

  while (true) {
    const attributeIndex = html.indexOf(sourceAttribute, searchFrom);
    if (attributeIndex === -1) break;

    const openingStart = html.lastIndexOf('<', attributeIndex);
    const openingEnd = html.indexOf('>', attributeIndex);
    const openingTag = html.slice(openingStart, openingEnd + 1);
    const tagName = openingTag.match(/^<([a-z][a-z0-9-]*)\b/i)?.[1];

    if (!tagName) {
      throw new Error(`Could not resolve element for aria-label: ${fromLabel}`);
    }

    const tagPattern = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi');
    tagPattern.lastIndex = openingEnd + 1;
    let depth = 1;
    let closingStart = -1;
    let closingEnd = -1;
    let match;

    while ((match = tagPattern.exec(html))) {
      const token = match[0];
      if (token.startsWith('</')) {
        depth -= 1;
      } else if (!token.endsWith('/>')) {
        depth += 1;
      }

      if (depth === 0) {
        closingStart = match.index;
        closingEnd = tagPattern.lastIndex;
        break;
      }
    }

    if (closingStart === -1) {
      throw new Error(`Could not find closing tag for aria-label: ${fromLabel}`);
    }

    const localizedOpeningTag = openingTag.replace(
      sourceAttribute,
      targetAttribute,
    );
    html =
      html.slice(0, openingStart) +
      localizedOpeningTag +
      escapeHtml(toText) +
      html.slice(closingStart, closingEnd) +
      html.slice(closingEnd);
    searchFrom = openingStart + localizedOpeningTag.length + toText.length;
  }

  return html;
}

function addSectionId(html, className, id) {
  const source = `<section class="${className}"`;
  const target = `<section id="${id}" class="${className}"`;
  return html.includes(`id="${id}"`) ? html : html.replace(source, target);
}

function normalizeLinks(html) {
  const routes = [
    ['https://aelixa.webflow.io/about-us', '/#about'],
    ['https://aelixa.webflow.io/services', '/#services'],
    ['https://aelixa.webflow.io/services/', '/#services'],
    ['https://aelixa.webflow.io/works', '/#projects'],
    ['https://aelixa.webflow.io/blogs', '/#notes'],
    ['https://aelixa.webflow.io/pricing', '/#pricing'],
    ['https://aelixa.webflow.io/contact-us', TELEGRAM_URL],
    ['https://aelixa.webflow.io/', '/#top'],
  ];

  html = replaceLiterals(
    html,
    routes.map(([from, to]) => [`href="${from}"`, `href="${to}"`]),
  );
  html = html.replace(
    /href="https:\/\/aelixa\.webflow\.io\/[^"#]*"/gi,
    `href="${TELEGRAM_URL}"`,
  );
  html = html.replace(
    /href="mailto:nesterenkoanton28@gmail\.com"/gi,
    `href="${TELEGRAM_URL}"`,
  );
  html = html.replace(
    /href="https:\/\/(?:t\.me\/)?nesterenkoanton28"/gi,
    `href="${TELEGRAM_URL}"`,
  );
  html = html.replace(
    /href="https:\/\/(?:www\.)?(?:instagram\.com|facebook\.com|x\.com|youtube\.com)\/[^"#]*"/gi,
    `href="${TELEGRAM_URL}"`,
  );
  html = html.replace(
    /href="https:\/\/webflow\.com\/templates\/html\/aelixa-website-template"/gi,
    `href="${TELEGRAM_URL}"`,
  );
  return html;
}

const globalReplacements = [
  ['Anton Nesterenko', 'Фромчик'],
  ['Anton.dev', 'Фромчик'],
  ['anton.dev', 'Фромчик'],
  ['nesterenkoanton28@gmail.com', '@fromchiiik'],
  ['@nesterenkoanton28', '@fromchiiik'],
  [
    '© 2026 Фромчик — All Rights Reserved | Original design by<a class="copyright-link" href="https://www.codexzel.com/" target="_blank">Codexzel</a>',
    '© 2026 Фромчик — Все права защищены',
  ],
  ['Discuss a Project', 'Обсудить проект'],
  ['View Project', 'Подробнее о проекте'],
  ['Explore More', 'Узнать больше'],
  ['View Note', 'Читать заметку'],
  ['NEXT.JS', 'NEXT.JS'],
  ['6 min read', '6 минут'],
  ['5 min read', '5 минут'],
  ['7 min read', '7 минут'],
  ['4 min read', '4 минуты'],
];

const literalReplacements = {
  'Navbar.html': [
    ['Main Navigation', 'Основная навигация'],
    ['More', 'Ещё'],
    ['Home', 'Главная'],
    ['About', 'Обо мне'],
    ['Portfolio', 'Портфолио'],
    ['Services', 'Услуги'],
    ['Telegram Bots', 'Telegram-боты'],
    ['Projects', 'Проекты'],
    ['Case Study', 'Кейсы'],
    ['Contact', 'Контакты'],
    ['Pricing', 'Стоимость'],
    ['Project Estimate', 'Оценка проекта'],
    ['Build Notes', 'Заметки'],
    ['Latest Note', 'Свежая заметка'],
    ['Style Guide', 'Технологии'],
    ['Changelog', 'Процесс'],
    ['License', 'Возможности'],
    ['Password', 'Обсудить проект'],
    ['404 Page', 'FAQ'],
    ['Terms &amp; Conditions', 'Этапы работы'],
    ['Privacy Policy', 'Формат работы'],
    ['Стиль', 'Технологии'],
    ['Изменения', 'Процесс'],
    ['Лицензия', 'Возможности'],
    ['Пароль', 'Обсудить проект'],
    ['Страница 404', 'FAQ'],
    ['Условия', 'Этапы работы'],
    ['Конфиденциальность', 'Формат работы'],
    ['Your Cart', 'Корзина'],
    ['Subtotal', 'Итого'],
    ['Continue to Checkout', 'Продолжить'],
    ['No items found.', 'Ничего не найдено.'],
    ['This cart is empty', 'Корзина пуста'],
    ['Product is not available in this quantity.', 'Товар недоступен в таком количестве.'],
    ['Pay with browser.', 'Оплата в браузере.'],
  ],
  'HeroSection.html': [
    ['Welcome To Anton.dev', 'Фромчик · Full-stack разработка'],
    ['Welcome To Фромчик', 'Фромчик · Full-stack разработка'],
    [
      'I build websites, Telegram bots, admin panels, automation tools, and MVPs that turn practical ideas into useful digital products.',
      'Создаю сайты, Telegram-ботов, админ-панели, автоматизацию и MVP под реальные задачи бизнеса.',
    ],
  ],
  'AboutUsSection.html': [
    ['About the developer', 'О разработчике'],
    [
      "I'm Anton Nesterenko, a full-stack product developer working across frontend, backend, Telegram bots, automation, and AI-assisted development. I build clear, useful products around real business tasks.",
      'Я — Фромчик, full-stack разработчик. Собираю понятные цифровые продукты целиком: от интерфейса и серверной логики до Telegram-ботов, автоматизации и интеграций.',
    ],
    [
      "I'm Фромчик, a full-stack product developer working across frontend, backend, Telegram bots, automation, and AI-assisted development. I build clear, useful products around real business tasks.",
      'Я — Фромчик, full-stack разработчик. Собираю понятные цифровые продукты целиком: от интерфейса и серверной логики до Telegram-ботов, автоматизации и интеграций.',
    ],
    ['Anton Nesterenko — Full-Stack Developer', 'Фромчик — Full-stack разработчик'],
    ['Фромчик — Full-Stack Developer', 'Фромчик — Full-stack разработчик'],
    ['3.8 × Projects across web, bots, and automation', 'Web · Bots · Automation'],
    ['10+ × Learning, demo, and pet projects', 'Next.js · React · Python · FastAPI'],
    ['>3.8<', '>WEB<'],
    ['>10+<', '>BOT<'],
    ['>WEB<', '>4<'],
    ['>BOT<', '>1<'],
    ['Projects across web, bots, and automation', 'Сайты, интерфейсы и продукты'],
    ['Learning, demo, and pet projects', 'Telegram-боты и автоматизация'],
    ['Сайты, интерфейсы и продукты', 'направления разработки'],
    ['Telegram-боты и автоматизация', 'разработчик на весь проект'],
    ['Built to improve with every iteration', 'От идеи до запуска и улучшений'],
    ['Продукты, готовые к развитию', 'От идеи до запуска и улучшений'],
  ],
  'StrategicSloutionsSection.html': [
    ['How I approach a build', 'Как я подхожу к разработке'],
    [
      'I start with the task, choose the simplest useful architecture, and build a product that can grow without unnecessary complexity.',
      'Сначала разбираюсь в задаче, затем выбираю минимально достаточную архитектуру и собираю продукт без лишней сложности.',
    ],
    ['Clear Scope', 'Понятная задача'],
    [
      'Define what the product must do, who it serves, and which version is worth building first.',
      'Определяем, кому нужен продукт, какую проблему он решает и что должно войти в первую версию.',
    ],
    ['End-to-End Build', 'Разработка под ключ'],
    [
      'Connect interface, backend, data, integrations, admin tools, or a Telegram bot into one working flow.',
      'Соединяю интерфейс, бэкенд, данные, интеграции, админку или Telegram-бота в один рабочий процесс.',
    ],
    ['Maintainable Delivery', 'Готовность к изменениям'],
    [
      'Keep content, components, styles, and logic clear so the product stays practical to change and extend.',
      'Разделяю контент, компоненты, стили и логику, чтобы продукт было удобно менять и развивать.',
    ],
  ],
  'ServicesSection.html': [
    ['What I can build', 'Что я могу сделать'],
    [
      'From a focused landing page to a full-stack MVP, I build practical tools around your product or business task.',
      'От точного лендинга до full-stack MVP — создаю практичные инструменты под продукт или бизнес-задачу.',
    ],
    ['Websites &amp; Landing Pages', 'Сайты и лендинги'],
    [
      'Modern websites, landing pages, and portfolios that explain the offer clearly and guide visitors toward action.',
      'Современные сайты, лендинги и портфолио, которые понятно раскрывают предложение и ведут посетителя к действию.',
    ],
    ['Telegram Bots', 'Telegram-боты'],
    [
      'Bots for access, payments, messaging, support, booking, lead handling, and internal workflows.',
      'Боты для доступа, оплат, рассылок, поддержки, записи, обработки лидов и внутренних процессов.',
    ],
    ['Admin Panels &amp; Mini CRM', 'Админ-панели и мини-CRM'],
    [
      'Simple dashboards for managing leads, clients, products, statuses, content, or orders in one place.',
      'Понятные панели для управления лидами, клиентами, товарами, статусами, контентом и заказами.',
    ],
    ['Parsers &amp; Automation', 'Парсеры и автоматизация'],
    [
      'Tools for collecting data, finding leads, monitoring public sources, processing information, and exporting results.',
      'Инструменты для сбора данных, поиска лидов, мониторинга источников, обработки информации и выгрузки результатов.',
    ],
    ['>Web<', '>Сайты<'],
    ['>Operations<', '>Системы<'],
    ['>Automation<', '>Автоматизация<'],
    ['>Services<', '>Услуги<'],
    ['01 — Web', '01 — Сайты'],
    ['03 — Operations', '03 — Системы'],
    ['04 — Automation', '04 — Автоматизация'],
  ],
  'WorksSection.html': [
    ['SELECTED PROJECTS', 'ВЫБРАННЫЕ ПРОЕКТЫ'],
    [
      'A selection of websites, bots, tools, and product experiments built around concrete technical tasks.',
      'Сайты, боты и инструменты, созданные вокруг конкретных задач и рабочих сценариев.',
    ],
    ['Cleaning Landing', 'Лендинг клининговой компании'],
    ['Telegram Lead Monitoring Bot', 'Telegram-бот для мониторинга лидов'],
    ['Aelixa Template — Next.js Rewrite', 'Портфолио Фромчика — перенос на Next.js'],
    ['Typing Trainer — Dogtype', 'Тренажёр печати Dogtype'],
    ['Landing Page', 'Лендинг'],
    ['Automation', 'Автоматизация'],
  ],
  'VisionSection.html': [
    ['The principles behind my work', 'Принципы моей работы'],
    [
      'No unnecessary complexity and no black boxes. Every technical decision should support a real product goal.',
      'Без лишней сложности и чёрных ящиков. Каждое техническое решение должно помогать реальной цели продукта.',
    ],
    ['Work directly with the developer', 'Прямое общение с разработчиком'],
    [
      'Clear communication from the first task breakdown to the working release.',
      'Понятное общение от первого разбора задачи до рабочего релиза.',
    ],
    ['Use the right tools for the task', 'Инструменты под задачу'],
    ['Build, test, improve, and stay ready for change', 'Собрать, проверить и улучшить'],
  ],
  'OurMissionSection.html': [
    ['MY PROCESS', 'МОЙ ПРОЦЕСС'],
    [
      'Turn a clear idea into a focused first version, then improve it through practical feedback and real use.',
      'Превращаю понятную идею в сфокусированную первую версию, а затем улучшаю продукт по обратной связи.',
    ],
    ['Understand the Task', 'Понять задачу'],
    ['Define the problem, user, and useful outcome', 'Определить проблему, пользователя и полезный результат'],
    ['Build the Right Version', 'Собрать нужную версию'],
    ['Choose a focused scope and ship a working product', 'Выбрать главное и выпустить рабочий продукт'],
    ['Iterate and Improve', 'Улучшать по обратной связи'],
    ['Refine the product as requirements become clearer', 'Развивать продукт по мере уточнения требований'],
    ['Task First', 'Сначала задача'],
    [
      'Before development, I clarify what the product must do and which problem it should solve.',
      'До разработки уточняю, что именно должен делать продукт и какую проблему он решает.',
    ],
    ['Simple Architecture', 'Простая архитектура'],
    [
      'I avoid overengineering when a focused landing page, bot, admin panel, or MVP is enough.',
      'Не усложняю решение, когда достаточно точного лендинга, бота, админки или MVP.',
    ],
    ['Ready for Change', 'Готовность к изменениям'],
    [
      'I separate content, components, styles, and logic so the project remains easier to update and extend.',
      'Разделяю контент, компоненты, стили и логику, чтобы проект было проще обновлять и расширять.',
    ],
  ],
  'PricingSection.html': [
    ['PROJECT ESTIMATES', 'ОЦЕНКА ПРОЕКТА'],
    [
      'Every project is estimated individually. These starting points help set expectations before we discuss the scope.',
      'Каждый проект оценивается индивидуально. Эти варианты помогают понять состав работы до обсуждения деталей.',
    ],
    ['Final price depends', 'Итоговая оценка зависит'],
    ['20% on scope and integrations', 'от объёма, логики и интеграций'],
    ['>20%<', '>Состав<'],
    ['on scope and integrations', 'зависит от объёма, логики и интеграций'],
    ['Starting', 'Формат'],
    ['Custom', 'Индивидуально'],
    ['Landing Page', 'Лендинг'],
    ['Business Website', 'Бизнес-сайт'],
    ['Bot / MVP', 'Бот, автоматизация или MVP'],
    ['From $100 starting price', 'Оценка после короткого обсуждения'],
    ['From $200 starting price', 'Оценка после короткого обсуждения'],
    ['$100', 'По задаче'],
    ['$150', 'По задаче'],
    ['$200', 'По задаче'],
    ['>From ', '>Оценка: '],
    [' starting price<', '<'],
    ['starting price', ''],
    ['По задаче', 'После обсуждения'],
    [
      'Telegram bots start from $150. Admin panels, CRM tools, automation, and MVPs are quoted individually.',
      'Оценка после короткого обсуждения. Стоимость зависит от сценариев, интеграций и состава первой версии.',
    ],
    ['Discuss a Landing', 'Обсудить лендинг'],
    ['Discuss a Website', 'Обсудить сайт'],
    ['Discuss the Product', 'Обсудить продукт'],
    [
      'A focused page for a service, expert, local business, product, or portfolio.',
      'Точная страница для услуги, эксперта, локального бизнеса, продукта или портфолио.',
    ],
    [
      'A multi-section business site with reusable pages, forms, integrations, and room to grow.',
      'Многостраничный сайт с формами, интеграциями и понятной структурой для развития.',
    ],
    ['Clear page structure', 'Понятная структура страницы'],
    ['Offer, benefits, proof, and CTA', 'Оффер, преимущества, доказательства и CTA'],
    ['Responsive layout', 'Адаптивная вёрстка'],
    ['Basic content support', 'Помощь с базовым контентом'],
    ['Deployment-ready build', 'Готовность к публикации'],
    ['Modern frontend stack', 'Современный frontend-стек'],
    ['Simple and practical delivery', 'Практичная реализация без усложнений'],
    ['Post-launch fixes', 'Исправления после запуска'],
    ['Scope agreed before work starts', 'Состав работ согласован до старта'],
    ['Reusable page structure', 'Переиспользуемая структура страниц'],
    ['Forms and basic integrations', 'Формы и базовые интеграции'],
    ['Responsive implementation', 'Адаптивная реализация'],
    ['Content-friendly architecture', 'Удобная работа с контентом'],
    ['Deployment and setup', 'Публикация и настройка'],
    ['Optional admin tools', 'Админ-инструменты при необходимости'],
    ['Clear handoff', 'Понятная передача проекта'],
    ['Project-specific feature set', 'Функции под конкретную задачу'],
    ['Frontend and backend', 'Frontend и backend'],
    ['Database and API integration', 'База данных и API-интеграции'],
    ['Telegram bot workflows', 'Сценарии Telegram-бота'],
    ['Authentication when required', 'Авторизация при необходимости'],
    ['Admin panel or mini CRM', 'Админ-панель или мини-CRM'],
    ['Automation and parsers', 'Автоматизация и парсеры'],
    ['Deployment support', 'Поддержка публикации'],
    ['Scope tailored to the task', 'Состав под конкретную задачу'],
  ],
  'TestimonialSection.html': [
    ['Why Work With Me —', 'Почему со мной удобно —'],
    [
      '"I can cover more than the interface — from frontend and backend to databases, integrations, admin tools, and Telegram bots."',
      'Разработка под ключ: интерфейс, backend, базы данных, интеграции, админки и Telegram-боты.',
    ],
    ['End-to-End Delivery', 'Разработка под ключ'],
    ['Frontend · Backend · Integrations', 'Frontend · Backend · Интеграции'],
    [
      '"I build focused first versions quickly, without adding complexity that the product does not need yet."',
      'Быстро собираю сфокусированную первую версию без ненужной сложности.',
    ],
    ['Fast MVP Development', 'Быстрый запуск MVP'],
    ['Focused scope · Working release', 'Понятный объём · Рабочий релиз'],
    [
      '"I explain technical decisions in plain language, so the project stays understandable instead of becoming a black box."',
      'Объясняю технические решения простым языком, чтобы проект не превращался в чёрный ящик.',
    ],
    ['Clear Communication', 'Понятное общение'],
    ['Direct contact · Practical decisions', 'Прямой контакт · Практичные решения'],
    [
      '"I organize content, components, styles, and logic so the product is easier to change as requirements evolve."',
      'Организую контент, компоненты, стили и логику так, чтобы продукт было проще развивать.',
    ],
    ['Maintainable Structure', 'Структура для развития'],
    ['Built for iteration · Ready to extend', 'Готово к итерациям · Удобно расширять'],
  ],
  'FaqSection.html': [
    ['COMMON QUESTIONS', 'ЧАСТЫЕ ВОПРОСЫ'],
    [
      'A few practical answers about timelines, scope, technologies, and how we can start working together.',
      'Коротко о сроках, составе работ, технологиях и начале сотрудничества.',
    ],
    ['How long does a project take?', 'Сколько времени занимает проект?'],
    [
      'A small landing page or a simple bot can take a few days. More complex products depend on the amount of logic, integrations, and content involved.',
      'Небольшой лендинг или простой бот может занять несколько дней. Срок сложного продукта зависит от логики, интеграций и объёма контента.',
    ],
    ['Can we start without finished copy or structure?', 'Можно начать без готового текста и структуры?'],
    [
      'Yes. I can help define the page structure, basic copy, user flow, and the logic behind each block.',
      'Да. Помогу определить структуру, базовый текст, пользовательский путь и назначение каждого блока.',
    ],
    ['Do you only build websites?', 'Вы делаете только сайты?'],
    [
      'No. I also build Telegram bots, backends, admin panels, mini CRM systems, parsers, and automation tools.',
      'Нет. Также создаю Telegram-ботов, backend, админ-панели, мини-CRM, парсеры и инструменты автоматизации.',
    ],
    ['Can the site or content be changed later?', 'Можно будет изменить сайт или контент позже?'],
    [
      'Yes. The project can be structured so texts, services, projects, and FAQ content remain practical to update.',
      'Да. Структура проекта позволяет удобно обновлять тексты, услуги, проекты и ответы на вопросы.',
    ],
    ['Can you build a product MVP?', 'Можете собрать MVP продукта?'],
    [
      'Yes. I can build a first working version with frontend, backend, a database, and the core business logic needed for testing.',
      'Да. Соберу первую рабочую версию с frontend, backend, базой данных и основной логикой для проверки идеи.',
    ],
  ],
  'BlogSection.html': [
    ['Build Notes', 'Заметки о разработке'],
    ['Rebuilding a Webflow Template in Next.js', 'Как перенести Webflow-дизайн на Next.js'],
    ['Designing a Telegram Lead Monitoring Bot', 'Как устроен Telegram-бот для мониторинга лидов'],
    ['Building an MVP Without Overengineering', 'Как собрать MVP без переусложнения'],
    ['Making Frontend Tools Feel Fast and Clear', 'Как сделать интерфейс быстрым и понятным'],
  ],
  'CtaSection.html': [
    ["LET'S BUILD SOMETHING USEFUL", 'ОБСУДИМ ВАШ ПРОЕКТ'],
  ],
  'FooterSection.html': [
    ['Have a project in mind?', 'Есть задача или идея?'],
    [
      'Email nesterenkoanton28@gmail.com or message @nesterenkoanton28 on Telegram.',
      'Напишите мне в Telegram: @fromchiiik.',
    ],
    [
      'Email @fromchiiik or message @fromchiiik on Telegram.',
      'Напишите мне в Telegram: @fromchiiik.',
    ],
    ['Main Navigation', 'Основная навигация'],
    ['More', 'Ещё'],
    ['Thanks — your message has been received.', 'Спасибо — сообщение получено.'],
    ['Something went wrong. Please email me directly.', 'Что-то пошло не так. Напишите мне в Telegram.'],
    ['Home', 'Главная'],
    ['About', 'Обо мне'],
    ['Services', 'Услуги'],
    ['Telegram Bots', 'Telegram-боты'],
    ['Projects', 'Проекты'],
    ['Case Study', 'Кейсы'],
    ['Build Notes', 'Заметки'],
    ['Latest Note', 'Свежая заметка'],
    ['Pricing', 'Стоимость'],
    ['Project Estimate', 'Оценка проекта'],
    ['Contact', 'Контакты'],
    ['Password', 'Обсудить проект'],
    ['License', 'Возможности'],
    ['Style Guide', 'Технологии'],
    ['Privacy Policy', 'Формат работы'],
    ['Terms &amp; Conditions', 'Этапы работы'],
    ['Пароль', 'Обсудить проект'],
    ['Лицензия', 'Возможности'],
    ['Стиль', 'Технологии'],
    ['Конфиденциальность', 'Формат работы'],
    ['Условия', 'Этапы работы'],
    ['>404<', '>FAQ<'],
    [
      '© 2026 Anton Nesterenko — All Rights Reserved | Original design by<a class="copyright-link" href="https://www.codexzel.com/" target="_blank">Codexzel</a>',
      '© 2026 Фромчик — Все права защищены',
    ],
  ],
};

const ariaReplacements = {
  'Navbar.html': [
    ['Discuss a Project', 'Обсудить проект'],
    ['menu', 'Меню'],
    ['Close cart', 'Закрыть корзину'],
    ['Open empty cart', 'Открыть корзину'],
    ['This cart is empty', 'Корзина пуста'],
    ['Apple Pay', 'Оплата Apple Pay'],
    ['Nav Logo Link', 'Логотип Фромчика'],
  ],
  'HeroSection.html': [
    ['Full-Stack Product', 'Full-stack', 'Full-stack'],
    ['Developer', 'Разработчик', 'разработчик'],
    ['Digital', 'Цифровых', 'цифровых'],
    ['Solutions Built', 'Продуктов', 'продуктов'],
  ],
  'AboutUsSection.html': [
    ['Build for the Task. Always.', 'Собираю продукт целиком'],
    ['More About Me', 'Подробнее обо мне'],
    ['See Services', 'Смотреть услуги'],
    ['See Details', 'Смотреть детали'],
  ],
  'StrategicSloutionsSection.html': [
    ['Product Thinking Built Into Code', 'Продуктовое мышление в коде'],
  ],
  'ServicesSection.html': [
    ['Full-Stack Solutions for Real Tasks', 'Full-stack решения для реальных задач'],
    ['Explore More', 'Узнать больше'],
  ],
  'WorksSection.html': [
    ['Selected Projects &amp; Experiments', 'Выбранные проекты'],
  ],
  'VisionSection.html': [
    ['Development That Makes Sense', 'Разработка со смыслом'],
  ],
  'OurMissionSection.html': [
    ['From Idea to Working Product', 'От идеи до работающего продукта'],
    ['Explore More', 'Узнать больше'],
    ['previous slide', 'Предыдущий слайд'],
    ['next slide', 'Следующий слайд'],
    ['carousel', 'Этапы работы'],
    ['1 of 3', '1 из 3'],
    ['2 of 3', '2 из 3'],
    ['3 of 3', '3 из 3'],
  ],
  'PricingSection.html': [
    ['Clear Starting Points', 'Понятные варианты старта'],
    ['Clear Формат Points', 'Понятные варианты старта'],
  ],
  'FaqSection.html': [
    ['Common Questions Answered', 'Ответы на частые вопросы'],
    ['Discuss a Project', 'Обсудить проект'],
  ],
  'BlogSection.html': [
    ['Build Notes &amp; Project Insights', 'Заметки о разработке'],
    ['Заметки о разработке &amp; Project Insights', 'Заметки о разработке'],
    ['View Note', 'Читать заметку'],
  ],
  'FooterSection.html': [
    ['anton.dev', 'Фромчик'],
    ['Email Form', 'Связь в Telegram'],
    ['Email Form success', 'Сообщение отправлено'],
    ['Email Form failure', 'Ошибка отправки'],
  ],
};

const localizedAriaReplacements = {
  'Navbar.html': [
    ['Обсудить проект', 'Обсудить проект'],
    ['Логотип Фромчика', 'Логотип Фромчика', 'Фромчик'],
  ],
  'ServicesSection.html': [['Узнать больше', 'Узнать больше']],
  'OurMissionSection.html': [['Узнать больше', 'Узнать больше']],
  'FaqSection.html': [['Обсудить проект', 'Обсудить проект']],
  'BlogSection.html': [['Читать заметку', 'Читать заметку']],
  'FooterSection.html': [['Фромчик', 'Фромчик']],
};

const navigationTargets = {
  Фромчик: '/#top',
  Главная: '/#top',
  'Обо мне': '/#about',
  Портфолио: '/#projects',
  Услуги: '/#services',
  'Telegram-боты': '/#services',
  Проекты: '/#projects',
  Кейсы: '/#projects',
  Контакты: TELEGRAM_URL,
  Стоимость: '/#pricing',
  'Оценка проекта': TELEGRAM_URL,
  Заметки: '/#notes',
  'Свежая заметка': '/#notes',
  Технологии: '/#about',
  Процесс: '/#process',
  Возможности: '/#services',
  'Обсудить проект': TELEGRAM_URL,
  FAQ: '/#faq',
  'Этапы работы': '/#process',
  'Формат работы': '/#process',
};

for (const fileName of sectionNames) {
  const filePath = path.join(sectionsDirectory, fileName);
  let html = fs.readFileSync(filePath, 'utf8');

  for (const [from, label, text = label] of ariaReplacements[fileName] ?? []) {
    html = replaceElementByAriaLabel(html, from, label, text);
  }

  html = replaceLiterals(html, globalReplacements);
  html = replaceLiterals(html, literalReplacements[fileName] ?? []);

  for (const [from, label, text = label] of localizedAriaReplacements[fileName] ?? []) {
    html = replaceElementByAriaLabel(html, from, label, text);
  }

  if (fileName === 'VisionSection.html') {
    html = replaceOccurrences(
      html,
      'Понятное общение от первого разбора задачи до рабочего релиза.',
      [
        'Понятное общение от первого разбора задачи до рабочего релиза.',
        'Подбираю технологии под задачу, бюджет и дальнейшее развитие продукта.',
        'Проверяю результат, выпускаю рабочую версию и улучшаю её по обратной связи.',
      ],
    );
  }

  if (fileName === 'Navbar.html' || fileName === 'FooterSection.html') {
    for (const [text, href] of Object.entries(navigationTargets)) {
      html = setAnchorHrefByText(html, text, href);
    }
  }

  html = normalizeLinks(html);
  fs.writeFileSync(filePath, html, 'utf8');
}

const ids = [
  ['HeroSection.html', 'hero-section', 'top'],
  ['AboutUsSection.html', 'about-us-section', 'about'],
  ['ServicesSection.html', 'service-section home-page', 'services'],
  ['WorksSection.html', 'works-section', 'projects'],
  ['OurMissionSection.html', 'our-mission-section', 'process'],
  ['PricingSection.html', 'pricing-section', 'pricing'],
  ['BlogSection.html', 'blogs-section', 'notes'],
  ['FaqSection.html', 'faq-section', 'faq'],
  ['FooterSection.html', 'footer-section', 'contacts'],
];

for (const [fileName, className, id] of ids) {
  const filePath = path.join(sectionsDirectory, fileName);
  const html = fs.readFileSync(filePath, 'utf8');
  fs.writeFileSync(filePath, addSectionId(html, className, id), 'utf8');
}

console.log(`Localized ${sectionNames.length} portfolio sections for Фромчик.`);
