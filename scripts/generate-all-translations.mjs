import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sectionsDir = path.join(root, 'src', 'sections');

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

const TELEGRAM_URL = 'https://t.me/fromchiiik';

// Universal translations applied to any matching text
const globalTranslations = {
  'Фромчик': { us: 'Fromchik', ua: 'Фромчик' },
  'Фромчик — Все права защищены': { us: 'Fromchik — All rights reserved', ua: 'Фромчик — Усі права захищені' },
  'Обсудить проект': { us: 'Discuss a Project', ua: 'Обговорити проєкт' },
  'Подробнее о проекте': { us: 'View Project', ua: 'Детальніше про проєкт' },
  'Узнать больше': { us: 'Explore More', ua: 'Дізнатися більше' },
  'Читать заметку': { us: 'View Note', ua: 'Читати замітку' },
  '6 минут': { us: '6 min read', ua: '6 хвилин' },
  '5 минут': { us: '5 min read', ua: '5 хвилин' },
  '7 минут': { us: '7 min read', ua: '7 хвилин' },
  '4 минуты': { us: '4 min read', ua: '4 хвилини' },
  '© 2026 fromchik.dev — Все права защищены': {
    us: '© 2026 fromchik.dev — All Rights Reserved',
    ua: '© 2026 fromchik.dev — Усі права захищені',
  },
  '© 2026 Фромчик — Все права защищены': {
    us: '© 2026 Fromchik — All Rights Reserved',
    ua: '© 2026 Фромчик — Усі права захищені',
  },
  'Сюда нужно положить реальные скриншоты проектов': {
    us: 'Here you need to place real project screenshots',
    ua: 'Сюди потрібно покласти реальні скриншоти проєктів'
  }
};

const fileTranslations = {
  'Navbar.html': {
    'Главная': { us: 'Home', ua: 'Головна' },
    'Обо мне': { us: 'About', ua: 'Про мене' },
    'Контакты': { us: 'Contact', ua: 'Контакти' },
    'Обсудить проект': { us: 'Discuss a Project', ua: 'Обговорити проєкт' },
    'Логотип fromchik.devа': { us: 'fromchik.dev Logo', ua: 'Логотип fromchik.dev' },
    'Меню': { us: 'Menu', ua: 'Меню' }
  },
  'HeroSection.html': {
    'fromchik.dev · Full-stack разработка': {
      us: 'fromchik.dev · Full-stack development',
      ua: 'fromchik.dev · Full-stack розробка',
    },
    'Фромчик · Full-stack разработка': {
      us: 'Fromchik · Full-stack development',
      ua: 'Фромчик · Full-stack розробка',
    },
    'Создаю сайты, Telegram-ботов, админ-панели, автоматизацию и MVP под реальные задачи бизнеса.': {
      us: 'I build websites, Telegram bots, admin panels, automation tools, and MVPs that turn practical ideas into useful digital products.',
      ua: 'Створюю сайти, Telegram-ботів, адмін-панелі, автоматизацію та MVP під реальні завдання бізнесу.',
    },
    'Full-stack': { us: 'Full-stack', ua: 'Full-stack' },
    'Разработчик': { us: 'Developer', ua: 'Розробник' },
    'разработчик': { us: 'developer', ua: 'розробник' },
    'Цифровых': { us: 'Digital', ua: 'Цифрових' },
    'цифровых': { us: 'digital', ua: 'цифрових' },
    'Продуктов': { us: 'Products', ua: 'Продуктів' },
    'продуктов': { us: 'products', ua: 'продуктів' }
  },
  'AboutUsSection.html': {
    'О разработчике': { us: 'About the developer', ua: 'Про розробника' },
    'Я — Фромчик, full-stack разработчик. Собираю понятные цифровые продукты целиком: от интерфейса и серверной логики до Telegram-ботов, автоматизации и интеграций.': {
      us: "I'm Fromchik, a full-stack product developer working across frontend, backend, Telegram bots, automation, and AI-assisted development. I build clear, useful products around real business tasks.",
      ua: 'Я — Фромчик, full-stack розробник. Збираю зрозумілі цифрові продукти повністю: від інтерфейсу та серверної логіки до Telegram-ботів, автоматизації та інтеграцій.',
    },
    'Я — fromchik.dev, full-stack разработчик. Собираю понятные цифровые продукты целиком: от интерфейса и серверной логики до Telegram-ботов, автоматизации и интеграций.': {
      us: "I'm fromchik.dev, a full-stack product developer working across frontend, backend, Telegram bots, automation, and AI-assisted development. I build clear, useful products around real business tasks.",
      ua: 'Я — fromchik.dev, full-stack розробник. Збираю зрозумілі цифрові продукти повністю: від інтерфейсу та серверної логіки до Telegram-ботів, автоматизації та інтеграцій.',
    },
    'Фромчик — Full-stack разработчик': {
      us: 'Fromchik — Full-stack Developer',
      ua: 'Фромчик — Full-stack розробник',
    },
    'fromchik.dev — Full-stack разработчик': {
      us: 'fromchik.dev — Full-stack Developer',
      ua: 'fromchik.dev — Full-stack розробник',
    },
    'Сайты, интерфейсы и продукты': {
      us: 'Websites, interfaces & products',
      ua: 'Сайти, інтерфейси та продукти',
    },
    'направления разработки': {
      us: 'areas of development',
      ua: 'напрями розробки',
    },
    'Telegram-боты и автоматизация': {
      us: 'Telegram bots & automation',
      ua: 'Telegram-боти та автоматизація',
    },
    'разработчик на весь проект': {
      us: 'developer for the entire project',
      ua: 'розробник на весь проєкт',
    },
    'От идеи до запуска и улучшений': {
      us: 'From idea to launch and improvements',
      ua: 'Від ідеї до запуску та покращень',
    },
    'Собираю продукт целиком': { us: 'Build for the Task. Always.', ua: 'Збираю продукт повністю' },
    'Подробнее обо мне': { us: 'More About Me', ua: 'Детальніше про мене' },
    'Смотреть услуги': { us: 'See Services', ua: 'Дивитися послуги' },
    'Смотреть детали': { us: 'See Details', ua: 'Дивитися деталі' },
    'Посмотреть мои работы': { us: 'See my works', ua: 'Подивитися мої роботи' },
  },
  'StrategicSloutionsSection.html': {
    'Как я подхожу к разработке': {
      us: 'How I approach a build',
      ua: 'Як я підходжу до розробки',
    },
    'Сначала разбираюсь в задаче, затем выбираю минимально достаточную архитектуру и собираю продукт без лишней сложности.': {
      us: 'I start with the task, choose the simplest useful architecture, and build a product that can grow without unnecessary complexity.',
      ua: 'Спочатку розбираюся в задачі, потім вибираю мінімально достатню архітектуру і збираю продукт без зайвої складності.',
    },
    'Понятная задача': { us: 'Clear Scope', ua: 'Зрозуміла задача' },
    'Определяем, кому нужен продукт, какую проблему он решает и что должно войти в первую версию.': {
      us: 'Define what the product must do, who it serves, and which version is worth building first.',
      ua: 'Визначаємо, кому потрібен продукт, яку проблему він вирішує і що має увійти в першу версію.',
    },
    'Разработка под ключ': { us: 'End-to-End Build', ua: 'Розробка под ключ' },
    'Соединяю интерфейс, бэкенд, данные, интеграции, админку или Telegram-бота в один рабочий процесс.': {
      us: 'Connect interface, backend, data, integrations, admin tools, or a Telegram bot into one working flow.',
      ua: "З'єдную інтерфейс, бекенд, дані, інтеграції, адмінку або Telegram-бота в один робочий процес.",
    },
    'Готовность к изменениям': { us: 'Maintainable Delivery', ua: 'Готовність до змін' },
    'Разделяю контент, компоненты, стили и логику, чтобы продукт было удобно менять и развивать.': {
      us: 'Keep content, components, styles, and logic clear so the product stays practical to change and extend.',
      ua: 'Розділяю контент, компоненти, стилі та логіку, щоб продукт було зручно змінювати та розвивати.',
    },
    'Продуктовое мышление в коде': { us: 'Product Thinking Built Into Code', ua: 'Продуктове мислення в коді' }
  },
  'ServicesSection.html': {
    'Что я могу сделать': { us: 'What I can build', ua: 'Що я можу зробити' },
    'От точного лендинга до full-stack MVP — создаю практичные инструменты под продукт или бизнес-задачу.': {
      us: 'From a focused landing page to a full-stack MVP, I build practical tools around your product or business task.',
      ua: 'Від точного лендингу до full-stack MVP — створюю практичні інструменти під продукт або бізнес-задачу.',
    },
    'Сайты и лендинги': { us: 'Websites & Landing Pages', ua: 'Сайти та лендинги' },
    'Современные сайты, лендинги и портфолио, которые понятно раскрывают предложение и ведут посетителя к действию.': {
      us: 'Modern websites, landing pages, and portfolios that explain the offer clearly and guide visitors toward action.',
      ua: 'Сучасні сайти, лендинги та портфоліо, які зрозуміло розкривають пропозицію і ведуть відвідувача до дії.',
    },
    'Telegram-боты': { us: 'Telegram Bots', ua: 'Telegram-боти' },
    'Боты для доступа, оплат, рассылок, поддержки, записи, обработки лидов и внутренних процессов.': {
      us: 'Bots for access, payments, messaging, support, booking, lead handling, and internal workflows.',
      ua: 'Боти для доступу, оплат, розсилок, підтримки, запису, обробки лідів та внутрішніх процесів.',
    },
    'Админ-панели и мини-CRM': { us: 'Admin Panels & Mini CRM', ua: 'Адмін-панелі та міні-CRM' },
    'Понятные панели для управления лидами, клиентами, товарами, статусами, контентом и заказами.': {
      us: 'Simple dashboards for managing leads, clients, products, statuses, content, or orders in one place.',
      ua: 'Зрозумілі панелі для управління лидами, клієнтами, товарами, статусами, контентом та замовленнями.',
    },
    'Парсеры и автоматизация': { us: 'Parsers & Automation', ua: 'Парсери та автоматизація' },
    'Инструменты для сбора данных, поиска лидов, мониторинга источников, обработки информации и выгрузки результатов.': {
      us: 'Tools for collecting data, finding leads, monitoring public sources, processing information, and exporting results.',
      ua: 'Інструменти для збору даних, пошуку лідів, моніторингу джерел, обробки інформації та вивантаження результатів.',
    },
    'Сайты': { us: 'Web', ua: 'Сайти' },
    'Системы': { us: 'Operations', ua: 'Системи' },
    'Автоматизация': { us: 'Automation', ua: 'Автоматизація' },
    'Услуги': { us: 'Services', ua: 'Послуги' },
    '01 — Сайты': { us: '01 — Web', ua: '01 — Сайти' },
    '03 — Системы': { us: '03 — Operations', ua: '03 — Системи' },
    '04 — Автоматизация': { us: '04 — Automation', ua: '04 — Автоматизація' },
    'Full-stack решения для реальных задач': { us: 'Full-Stack Solutions for Real Tasks', ua: 'Full-stack рішення для реальних задач' },
  },
  'WorksSection.html': {
    'ВЫБРАННЫЕ ПРОЕКТЫ': { us: 'SELECTED PROJECTS', ua: 'ВИБРАНІ ПРОЄКТИ' },
    'Сайты, боты и инструменты, созданные вокруг конкретных задач и рабочих сценариев.': {
      us: 'A selection of websites, bots, tools, and product experiments built around concrete technical tasks.',
      ua: 'Сайти, боти та інструменти, створені навколо конкретних задач і робочих сценаріїв.',
    },
    'Лендинг клининговой компании': { us: 'Cleaning Landing', ua: 'Лендинг клінінгової компанії' },
    'Telegram-бот для мониторинга лидов': { us: 'Telegram Lead Monitoring Bot', ua: 'Telegram-бот для моніторингу лідів' },
    'Портфолио Фромчика — перенос на Next.js': { us: 'Fromchik Portfolio — Next.js Rewrite', ua: 'Портфоліо Фромчика — перенесення на Next.js' },
    'Тренажёр печати Dogtype': { us: 'Typing Trainer — Dogtype', ua: 'Тренажер друку Dogtype' },
    'Лендинг': { us: 'Landing Page', ua: 'Лендинг' },
    'Автоматизация': { us: 'Automation', ua: 'Автоматизація' },
    'Target Seven — сайт разработки': { us: 'Target Seven — development site', ua: 'Target Seven — сайт розробки' },
    'Nuvera — интернет-магазин косметики': { us: 'Nuvera — cosmetics online store', ua: 'Nuvera — інтернет-магазин косметики' },
    'MegaShop — интернет-магазин': { us: 'MegaShop — internet store', ua: 'MegaShop — інтернет-магазин' },
    'Клининг мебели — лендинг': { us: 'Furniture cleaning — landing page', ua: 'Клінінг меблів — лендинг' },
    'ДЕМО МОИХ ПРОЕКТОВ': { us: 'DEMO OF MY PROJECTS', ua: 'ДЕМО МОЇХ ПРОЄКТІВ' },
    'Демо моих проектов': { us: 'Demo of my projects', ua: 'Демо моїх проєктів' },
    'Примеры реализованных проектов, которые демонстрируют мой подход к дизайну, архитектуре и коду': {
      us: 'Examples of completed projects that demonstrate my approach to design, architecture, and code',
      ua: 'Приклади реалізованих проєктів, які демонструють мій підхід до дизайну, архітектури та коду',
    }
  },
  'VisionSection.html': {
    'Принципы моей работы': { us: 'The principles behind my work', ua: 'Принципи моєї роботи' },
    'Без лишней сложности и чёрных ящиков. Каждое техническое решение должно помогать реальной цели продукта.': {
      us: 'No unnecessary complexity and no black boxes. Every technical decision should support a real product goal.',
      ua: 'Без зайвої складності та чорних скриньок. Кожне технічне рішення має допомагати реальній меті продукту.',
    },
    'Прямое общение с разработчиком': { us: 'Work directly with the developer', ua: 'Пряме спілкування з розробником' },
    'Понятное общение от первого разбора задачи до рабочего релиза.': {
      us: 'Clear communication from the first task breakdown to the working release.',
      ua: 'Зрозуміле спілкування від першого розбору задачі до робочого релізу.',
    },
    'Инструменты под задачу': { us: 'Use the right tools for the task', ua: 'Инструменты под задачу' },
    'Подбираю технологии под задачу, бюджет и дальнейшее развитие продукта.': {
      us: 'I match technologies to the task, budget, and future product growth.',
      ua: 'Підбираю технології під задачу, бюджет та подальший розвиток продукту.',
    },
    'Собрать, проверить и улучшить': { us: 'Build, test, improve, and stay ready for change', ua: 'Зібрати, перевірити та покращити' },
    'Проверяю результат, выпускаю рабочую версию и улучшаю её по обратной связи.': {
      us: 'I verify the result, release a working version, and improve it based on feedback.',
      ua: "Перевіряю результат, випускаю робочу версію та покращую її за зворотним зв'язком.",
    },
    'Разработка со смыслом': { us: 'Development That Makes Sense', ua: 'Розробка зі змістом' }
  },
  'OurMissionSection.html': {
    'МОЙ ПРОЦЕСС': { us: 'MY PROCESS', ua: 'МІЙ ПРОЦЕС' },
    'Превращаю понятную идею в сфокусированную первую версию, а затем улучшаю продукт по обратной связи.': {
      us: 'Turn a clear idea into a focused first version, then improve it through practical feedback and real use.',
      ua: 'Перетворюю зрозумілу ідею на сфокусовану першу версію, а потім покращую продукт за зворотним зв’язком.',
    },
    'Понять задачу': { us: 'Understand the Task', ua: 'Зрозуміти задачу' },
    'Определить проблему, пользователя и полезный результат': {
      us: 'Define the problem, user, and useful outcome',
      ua: 'Визначити проблему, користувача та корисний результат',
    },
    'Собрать нужную версию': { us: 'Build the Right Version', ua: 'Зібрати потрібну версію' },
    'Выбрать главное и выпустить рабочий продукт': {
      us: 'Choose a focused scope and ship a working product',
      ua: 'Вибрати головне і випустити робочий продукт',
    },
    'Улучшать по обратной связи': { us: 'Iterate and Improve', ua: 'Покращувати за зворотним зв’язком' },
    'Развивать продукт по мере уточнения требований': {
      us: 'Refine the product as requirements become clearer',
      ua: 'Розвивати продукт у міру уточнення вимог',
    },
    'Сначала задача': { us: 'Task First', ua: 'Спочатку задача' },
    'До разработки уточняю, что именно должен делать продукт и какую проблему он решает.': {
      us: 'Before development, I clarify what the product must do and which problem it should solve.',
      ua: 'До розробки уточнюю, що саме має робити продукт і яку проблему він вирішує.',
    },
    'Простая архитектура': { us: 'Simple Architecture', ua: 'Проста архітектура' },
    'Не усложняю решение, когда достаточно точного лендинга, бота, админки или MVP.': {
      us: 'I avoid overengineering when a focused landing page, bot, admin panel, or MVP is enough.',
      ua: 'Не ускладнюю рішення, коли достатньо точного лендингу, бота, адмінки або MVP.',
    },
    'Разделяю контент, компоненты, стили и логику, чтобы проект было проще обновлять и расширять.': {
      us: 'I separate content, components, styles, and logic so the project remains easier to update and extend.',
      ua: 'Розділяю контент, компоненти, стилі та логіку, щоб проєкт було простіше оновлювати та розширювати.',
    },
    'От идеи до работающего продукта': { us: 'From Idea to Working Product', ua: 'Від ідеї до працюючого продукту' },
    'Этапы работы': { us: 'carousel', ua: 'етапи роботи' },
    '1 из 3': { us: '1 of 3', ua: '1 з 3' },
    '2 из 3': { us: '2 of 3', ua: '2 з 3' },
    '3 из 3': { us: '3 of 3', ua: '3 з 3' },
    'previous slide': { us: 'previous slide', ua: 'попередній слайд' },
    'next slide': { us: 'next slide', ua: 'наступний слайд' },
    'carousel': { us: 'carousel', ua: 'етапи роботи' },
    'Готовность к изменениям': { us: 'Maintainable Delivery', ua: 'Готовність до змін' }
  },
  'PricingSection.html': {
    'ОЦЕНКА ПРОЕКТА': { us: 'PROJECT ESTIMATES', ua: 'ОЦІНКА ПРОЄКТУ' },
    'Каждый проект оценивается индивидуально. Эти варианты помогают понять состав работы до обсуждения деталей.': {
      us: 'Every project is estimated individually. These starting points help set expectations before we discuss the scope.',
      ua: 'Кожен проєкт оцінюється індивідуально. Ці варіанти допомагають зрозуміти склад роботи до обговорення деталей.',
    },
    'Итоговая оценка зависит': { us: 'Final price depends', ua: 'Підсумкова оцінка залежить' },
    'от объёма, логики и интеграций': { us: 'on scope, logic, and integrations', ua: 'від обсягу, логіки та інтеграцій' },
    'Состав': { us: 'Scope', ua: 'Склад' },
    'зависит от объёма, логики и интеграций': { us: 'depends on scope, logic, and integrations', ua: 'залежить від обсягу, логіки та інтеграцій' },
    'Формат': { us: 'Format', ua: 'Формат' },
    'Индивидуально': { us: 'Custom', ua: 'Індивідуально' },
    'Лендинг': { us: 'Landing Page', ua: 'Лендинг' },
    'Бизнес-сайт': { us: 'Business Website', ua: 'Бізнес-сайт' },
    'Бот, автоматизация или MVP': { us: 'Bot / MVP', ua: 'Бот, автоматизація або MVP' },
    'Оценка после короткого обсуждения': { us: 'Estimate after a brief discussion', ua: 'Оцінка після короткого обговорення' },
    'от $50': { us: 'from $50', ua: 'від $50' },
    'от $100': { us: 'from $100', ua: 'від $100' },
    'от После обсуждения': { us: 'from After discussion', ua: 'від Після обговорення' },
    'После обсуждения': { us: 'After discussion', ua: 'Після обговорення' },
    'Стоимость зависит от сценариев, интеграций и состава первой версии.': {
      us: 'Cost depends on scenarios, integrations, and the scope of the first version.',
      ua: 'Вартість залежить від сценаріїв, інтеграцій та складу першої версії.',
    },
    'Обсудить лендинг': { us: 'Discuss a Landing', ua: 'Обговорити лендинг' },
    'Обсудить сайт': { us: 'Discuss a Website', ua: 'Обговорити сайт' },
    'Обсудить продукт': { us: 'Discuss the Product', ua: 'Обговорити продукт' },
    'Точная страница для услуги, эксперта, локального бизнеса, продукта или portfolio.': {
      us: 'A focused page for a service, expert, local business, product, or portfolio.',
      ua: 'Точна сторінка для послуги, експерта, локального бізнесу, продукту або портфоліо.',
    },
    'Точная страница для услуги, эксперта, локального бизнеса, продукта или портфолио.': {
      us: 'A focused page for a service, expert, local business, product, or portfolio.',
      ua: 'Точна сторінка для послуги, експерта, локального бізнесу, продукту або портфоліо.',
    },
    'Многостраничный сайт с формами, интеграциями и понятной структурой для развития.': {
      us: 'A multi-section business site with reusable pages, forms, integrations, and room to grow.',
      ua: 'Багатосторінковий сайт з формами, інтеграціями та зрозумілою структурою для розвитку.',
    },
    'Понятная структура страницы': { us: 'Clear page structure', ua: 'Зрозуміла структура сторінки' },
    'Оффер, преимущества, доказательства и CTA': { us: 'Offer, benefits, proof, and CTA', ua: 'Оффер, переваги, докази та CTA' },
    'Адаптивная вёрстка': { us: 'Responsive layout', ua: 'Адаптивна верстка' },
    'Помощь с базовым контентом': { us: 'Basic content support', ua: 'Допомога з базовим контентом' },
    'Готовность к публикации': { us: 'Deployment-ready build', ua: 'Готовність до публікації' },
    'Современный frontend-стек': { us: 'Modern frontend stack', ua: 'Сучасний frontend-стек' },
    'Практичная реализация без усложнений': { us: 'Simple and practical delivery', ua: 'Практична реалізація без ускладнень' },
    'Исправления после запуска': { us: 'Post-launch fixes', ua: 'Виправлення після запуску' },
    'Состав работ согласован до старта': { us: 'Scope agreed before work starts', ua: 'Склад робіт узгоджений до старту' },
    'Переиспользуемая структура страниц': { us: 'Reusable page structure', ua: 'Перевикористовувана структура сторінок' },
    'Формы и базовые интеграции': { us: 'Forms and basic integrations', ua: 'Форми та базові інтеграції' },
    'Адаптивная реализация': { us: 'Responsive implementation', ua: 'Адаптивна реалізація' },
    'Удобная работа с контентом': { us: 'Content-friendly architecture', ua: 'Зручна робота з контентом' },
    'Публикация и настройка': { us: 'Deployment and setup', ua: 'Публікація та налаштування' },
    'Админ-инструменты при необходимости': { us: 'Optional admin tools', ua: 'Адмін-інструменти за потреби' },
    'Понятная передача проекта': { us: 'Clear handoff', ua: 'Зрозуміла передача проєкту' },
    'Функции под конкретную задачу': { us: 'Project-specific feature set', ua: 'Функції под конкретну задачу' },
    'Frontend и backend': { us: 'Frontend and backend', ua: 'Frontend та backend' },
    'База данных и API-интеграции': { us: 'Database and API integration', ua: 'База даних та API-інтеграції' },
    'Сценарии Telegram-бота': { us: 'Telegram bot workflows', ua: 'Сценарії Telegram-бота' },
    'Авторизация при необходимости': { us: 'Authentication when required', ua: 'Авторизація за потреби' },
    'Админ-панель или mini-CRM': { us: 'Admin panel or mini CRM', ua: 'Адмін-панель або міні-CRM' },
    'Автоматизация и парсеры': { us: 'Automation and parsers', ua: 'Автоматизація та парсери' },
    'Поддержка публикации': { us: 'Deployment support', ua: 'Підтримка публікації' },
    'Состав под конкретную задачу': { us: 'Scope tailored to the task', ua: 'Склад під конкретну задачу' },
    'Понятные варианты старта': { us: 'Clear Starting Points', ua: 'Зрозумілі варіанти старту' },
    'Scope работ согласован до старта': { us: 'Scope agreed before work starts', ua: 'Склад робіт узгоджений до старту' },
    'Админ-панель или мини-CRM': { us: 'Admin panel or mini CRM', ua: 'Адмін-панель або міні-CRM' },
    'Scope под конкретную задачу': { us: 'Scope tailored to the task', ua: 'Склад под конкретную задачу' }
  },
  'TestimonialSection.html': {
    'Почему со мной удобно —': { us: 'Why Work With Me —', ua: 'Чому зі мною зручно —' },
    'Разработка под ключ: интерфейс, backend, базы данных, интеграции, админки и Telegram-боты.': {
      us: 'End-to-End Delivery: interface, backend, databases, integrations, admin tools, and Telegram bots.',
      ua: 'Розробка під ключ: інтерфейс, backend, бази даних, інтеграції, адмін-панелі та Telegram-боти.',
    },
    'Быстро собираю сфокусированную первую версию без ненужной сложности.': {
      us: 'I build focused first versions quickly, without adding complexity that the product does not need yet.',
      ua: 'Швидко збираю сфокусовану першу версію без зайвої складності.',
    },
    'Быстрый запуск MVP': { us: 'Fast MVP Development', ua: 'Швидкий запуск MVP' },
    'Понятный объем · Рабочий релиз': { us: 'Focused scope · Working release', ua: 'Зрозумілий обсяг · Робочий реліз' },
    'Объясняю технические решения простым языком, чтобы проект не превращался в чёрный ящик.': {
      us: 'I explain technical decisions in plain language, so the project stays understandable instead of becoming a black box.',
      ua: 'Пояснюю технічні рішення простою мовою, щоб проєкт не перетворювався на чорну скриньку.',
    },
    'Понятное общение': { us: 'Clear Communication', ua: 'Зрозуміле спілкування' },
    'Прямой контакт · Практичные решения': { us: 'Direct contact · Practical decisions', ua: 'Прямий контакт · Практичні рішення' },
    'Организую контент, компоненты, стили и логику так, чтобы продукт было проще развивать.': {
      us: 'I organize content, components, styles, and logic so the product is easier to change as requirements evolve.',
      ua: 'Організую контент, компоненти, стилі та логіку так, щоб продукт було простіше розвивати.',
    },
    'Структура для развития': { us: 'Maintainable Structure', ua: 'Структура для розвитку' },
    'Готово к итерациям · Удобно расширять': { us: 'Built for iteration · Ready to extend', ua: 'Готово до ітерацій · Зручно розширювати' },
    'Разработка под ключ': { us: 'End-to-End Delivery', ua: 'Розробка під ключ' },
    'Интеграции': { us: 'Integrations', ua: 'Інтеграції' },
    'Frontend · Backend · Интеграции': { us: 'Frontend · Backend · Integrations', ua: 'Frontend · Backend · Інтеграції' },
    'Понятный объём · Рабочий релиз': { us: 'Focused scope · Working release', ua: 'Зрозумілий обсяг · Робочий реліз' }
  },
  'FaqSection.html': {
    'ЧАСТЫЕ ВОПРОСЫ': { us: 'COMMON QUESTIONS', ua: 'ЧАСТІ ПИТАННЯ' },
    'Коротко о сроках, составе работ, технологиях и начале сотрудничества.': {
      us: 'A few practical answers about timelines, scope, technologies, and how we can start working together.',
      ua: 'Коротко про терміни, склад робіт, технології та початок співпраці.',
    },
    'Сколько времени занимает проект?': { us: 'How long does a project take?', ua: 'Скільки часу займає проєкт?' },
    'Небольшой лендинг или простой бот может занять несколько дней. Срок сложного продукта зависит от логики, интеграций и объёма контента.': {
      us: 'A small landing page or a simple bot can take a few days. More complex products depend on the amount of logic, integrations, and content involved.',
      ua: 'Невеликий лендинг або простий бот може зайняти кілька днів. Термін складного продукту залежить від логіки, інтеграцій та обсягу контенту.',
    },
    'Можно начать без готового текста и структуры?': { us: 'Can we start without finished copy or structure?', ua: 'Можна почати без готового тексту та структури?' },
    'Да. Помогу определить структуру, базовый текст, пользовательский путь и назначение каждого блока.': {
      us: 'Yes. I can help define the page structure, basic copy, user flow, and the logic behind each block.',
      ua: 'Так. Допоможу визначити структуру, базовий текст, користувацький шлях та призначення кожного блоку.',
    },
    'Вы делаете только сайты?': { us: 'Do you only build websites?', ua: 'Ви робите тільки сайти?' },
    'Нет. Также создаю Telegram-ботов, backend, админ-панели, мини-CRM, парсеры и инструменты автоматизации.': {
      us: 'No. I also build Telegram bots, backends, admin panels, mini CRM systems, parsers, and automation tools.',
      ua: 'Ні. Також створюю Telegram-ботів, backend, адмін-панелі, міні-CRM, парсери та інструменти автоматизації.',
    },
    'Можно будет изменить сайт или контент позже?': { us: 'Can the site or content be changed later?', ua: 'Можна буде змінити сайт або контент пізніше?' },
    'Да. Структура проекта позволяет удобно обновлять тексты, услуги, проекты и ответы на вопросы.': {
      us: 'Yes. The project can be structured so texts, services, projects, and FAQ content remain practical to update.',
      ua: 'Так. Структура проєкту дозволяє зручно оновлювати тексти, послуги, проєкти та відповіді на питання.',
    },
    'Можете собрать MVP продукта?': { us: 'Can you build a product MVP?', ua: 'Можете зібрати MVP продукту?' },
    'Да. Соберу первую рабочую версию с frontend, backend, базой данных и основной логикой для проверки идеи.': {
      us: 'Yes. I can build a first working version with frontend, backend, a database, and the core business logic needed for testing.',
      ua: 'Так. Зберу першу робочу версію з frontend, backend, базою даних та основною логікою для перевірки ідеї.',
    },
    'Ответы на частые вопросы': { us: 'Common Questions Answered', ua: 'Відповіді на часті питання' },
  },
  'BlogSection.html': {
    'Заметки о разработке': { us: 'Build Notes', ua: 'Замітки про розробку' },
    'Как перенести Webflow-дизайн на Next.js': {
      us: 'Rebuilding a Webflow Template in Next.js',
      ua: 'Як перенести Webflow-дизайн на Next.js',
    },
    'Как устроен Telegram-бот для мониторинга лидов': {
      us: 'Designing a Telegram Lead Monitoring Bot',
      ua: 'Як влаштований Telegram-бот для моніторингу лідів',
    },
    'Как собрать MVP без переусложнения': {
      us: 'Building an MVP Without Overengineering',
      ua: 'Як зібрати MVP без переускладнення',
    },
    'Как сделать интерфейс быстрым и понятным': {
      us: 'Making Frontend Tools Feel Fast and Clear',
      ua: 'Як зробити інтерфейс швидким та зрозумілим',
    },
  },
  'CtaSection.html': {
    'ОБСУДИМ ВАШ ПРОЕКТ': { us: "LET'S DISCUSS YOUR PROJECT", ua: 'ОБГОВОРИМО ВАШ ПРОЄКТ' },
  },
  'FooterSection.html': {
    'Есть задача или идея?': { us: 'Have a project in mind?', ua: 'Є задача чи ідея?' },
    'Напишите мне в Telegram: @fromchiiik.': {
      us: 'Message me on Telegram: @fromchiiik.',
      ua: 'Напишіть мені в Telegram: @fromchiiik.',
    },
    'Основная навигация': { us: 'Main Navigation', ua: 'Основна навігація' },
    'Ещё': { us: 'More', ua: 'Ще' },
    'Спасибо — сообщение получено.': { us: 'Thanks — your message has been received.', ua: 'Дякую — повідомлення отримано.' },
    'Что-то пошло не так. Напишите мне в Telegram.': {
      us: 'Something went wrong. Please message me on Telegram.',
      ua: 'Щось пішло не так. Напишіть мені в Telegram.',
    },
    'Главная': { us: 'Home', ua: 'Головна' },
    'Обо мне': { us: 'About', ua: 'Про мене' },
    'Услуги': { us: 'Services', ua: 'Послуги' },
    'Telegram-боты': { us: 'Telegram Bots', ua: 'Telegram-боти' },
    'Проекты': { us: 'Projects', ua: 'Проєкти' },
    'Кейсы': { us: 'Case Study', ua: 'Кейси' },
    'Заметки': { us: 'Build Notes', ua: 'Замітки' },
    'Свежая заметка': { us: 'Latest Note', ua: 'Свіжа замітка' },
    'Стоимость': { us: 'Pricing', ua: 'Вартість' },
    'Оценка проекта': { us: 'Project Estimate', ua: 'Оцінка проєкту' },
    'Контакты': { us: 'Contact', ua: 'Контакти' },
    'Возможности': { us: 'License', ua: 'Можливості' },
    'Технологии': { us: 'Style Guide', ua: 'Технології' },
    'Формат работы': { us: 'Privacy Policy', ua: 'Формат роботи' },
    'Этапы работы': { us: 'Terms & Conditions', ua: 'Етапи роботи' },
    'Связь в Telegram': { us: 'Email Form', ua: 'Зв\'язок у Telegram' },
    'Сообщение отправлено': { us: 'Email Form success', ua: 'Повідомлення надіслано' },
    'Ошибка отправки': { us: 'Email Form failure', ua: 'Помилка відправки' }
  },
};

const navigationTargets = {
  ru: {
    'Главная': '/ru/#top',
    'Обо мне': '/ru/#about',
    'Услуги': '/ru/#services',
    'Telegram-боты': '/ru/#services',
    'Проекты': '/ru/#projects',
    'Кейсы': '/ru/#projects',
    'Контакты': TELEGRAM_URL,
    'Стоимость': '/ru/#pricing',
    'Оценка проекта': TELEGRAM_URL,
    'Заметки': '/ru/#notes',
    'Свежая заметка': '/ru/#notes',
    'Технологии': '/ru/#about',
    'Процесс': '/ru/#process',
    'Возможности': '/ru/#services',
    'Обсудить проект': TELEGRAM_URL,
    'FAQ': '/ru/#faq',
    'Этапы работы': '/ru/#process',
    'Формат работы': '/ru/#process',
  },
  us: {
    'Home': '/us/#top',
    'About': '/us/#about',
    'Services': '/us/#services',
    'Telegram Bots': '/us/#services',
    'Projects': '/us/#projects',
    'Case Study': '/us/#projects',
    'Contact': TELEGRAM_URL,
    'Pricing': '/us/#pricing',
    'Project Estimate': TELEGRAM_URL,
    'Build Notes': '/us/#notes',
    'Latest Note': '/us/#notes',
    'Style Guide': '/us/#about',
    'Changelog': '/us/#process',
    'License': '/us/#services',
    'Discuss a Project': TELEGRAM_URL,
    'FAQ': '/us/#faq',
    'Terms & Conditions': '/us/#process',
    'Privacy Policy': '/us/#process',
  },
  ua: {
    'Головна': '/ua/#top',
    'Про мене': '/ua/#about',
    'Послуги': '/ua/#services',
    'Telegram-боти': '/ua/#services',
    'Проєкти': '/ua/#projects',
    'Кейси': '/ua/#projects',
    'Контакти': TELEGRAM_URL,
    'Вартість': '/ua/#pricing',
    'Оцінка проєкту': TELEGRAM_URL,
    'Замітки': '/ua/#notes',
    'Свіжа замітка': '/ua/#notes',
    'Технології': '/ua/#about',
    'Процес': '/ua/#process',
    'Можливості': '/ua/#services',
    'Обговорити проєкт': TELEGRAM_URL,
    'FAQ': '/ua/#faq',
    'Етапи роботи': '/ua/#process',
    'Формат роботи': '/ua/#process',
  },
};

const setAnchorHrefByText = (html, text, href) => {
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
};



// Creates output directories
const createDirectories = () => {
  for (const lang of ['ru', 'us', 'ua']) {
    const dir = path.join(sectionsDir, lang);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
};

// Translates a given file content for a target language
const translateFileContent = (fileName, html, targetLang) => {
  if (targetLang === 'ru') {
    // Russian is the source content, no translation needed
    return html;
  }

  let translatedHtml = html;

  // 1. File-specific translations
  const specificTranslations = fileTranslations[fileName] ?? {};
  for (const [ruStr, langObj] of Object.entries(specificTranslations)) {
    const targetStr = langObj[targetLang];
    if (targetStr !== undefined) {
      translatedHtml = translatedHtml.replaceAll(ruStr, targetStr);
    }
  }

  // 2. Global translations
  for (const [ruStr, langObj] of Object.entries(globalTranslations)) {
    const targetStr = langObj[targetLang];
    if (targetStr !== undefined) {
      translatedHtml = translatedHtml.replaceAll(ruStr, targetStr);
    }
  }

  return translatedHtml;
};

// Main generation run
const run = () => {
  createDirectories();

  for (const fileName of sectionNames) {
    const sourceFilePath = path.join(sectionsDir, fileName);
    if (!fs.existsSync(sourceFilePath)) {
      console.warn(`Warning: Source file ${fileName} does not exist.`);
      continue;
    }
    const sourceHtml = fs.readFileSync(sourceFilePath, 'utf8');

    for (const lang of ['ru', 'us', 'ua']) {
      let localizedHtml = translateFileContent(fileName, sourceHtml, lang);



      // Re-apply navigationTargets for the corresponding language version in Navbar & Footer
      if (fileName === 'Navbar.html' || fileName === 'FooterSection.html') {
        const targets = navigationTargets[lang] ?? {};
        for (const [text, href] of Object.entries(targets)) {
          localizedHtml = setAnchorHrefByText(localizedHtml, text, href);
        }
      }

      const outFilePath = path.join(sectionsDir, lang, fileName);
      fs.writeFileSync(outFilePath, localizedHtml, 'utf8');
    }
  }

  console.log('Successfully generated localized HTML assets for ru, us, and ua!');
};

run();
