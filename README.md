# Портфолио Фромчика на Next.js

Русскоязычное портфолио full-stack разработчика: сайты, Telegram-боты, админ-панели, автоматизация и MVP под реальные задачи бизнеса.

## Что сохранено

- исходная визуальная композиция и порядок секций;
- Webflow-классы и структура DOM;
- CSS, GSAP, SplitText, ScrollTrigger и Lenis;
- изображения, SVG и видео;
- адаптивность и интерактивные состояния шаблона.

## Архитектура

```text
app/
  layout.jsx        # метаданные и глобальные Webflow-ресурсы
  page.jsx          # композиция главной страницы
components/
  RawHtmlSection.jsx
  sections/         # серверная обёртка каждой секции
src/sections/       # локализованные HTML-фрагменты
scripts/
  localize-portfolio.mjs
```

Внутреннее имя каталога ассетов сохранено намеренно: его используют исходные CSS и Webflow-скрипты. В пользовательском контенте старый бренд не отображается.

## Запуск

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## Проверка

```bash
node --test tests/content.test.mjs
npm run build
```

Повторная локализация исходных фрагментов:

```bash
npm run localize
```
