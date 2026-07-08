# Fromchik Homepage Personalization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the existing Aelixa-derived English portfolio into a Russian conversion-focused portfolio for «Фромчик» while preserving every section, asset, layout, and animation.

**Architecture:** Keep the current Next.js page composition and raw Webflow section wrappers. Update the saved section fragments in place through a small deterministic localization script, then validate the resulting source with content tests, legacy-brand scans, and a production build.

**Tech Stack:** Next.js, React, Node.js test runner, static Webflow HTML/CSS/JavaScript, Node.js filesystem and regular expressions.

---

## File map

- Modify `tests/content.test.mjs`: define the approved Russian copy and legacy-content contract.
- Create `scripts/localize-portfolio.mjs`: perform deterministic, idempotent section text and link replacements without changing Webflow classes or asset paths.
- Modify `src/sections/*.html`: generated localized content for all fifteen existing sections.
- Modify `app/layout.jsx`: Russian metadata, `lang="ru"`, and Fromchik domain marker.
- Modify `README.md`: describe the Fromchik portfolio rather than the Aelixa template as the product.
- Modify `package.json`: rename the package and add a repeatable `localize` script.

The project has no Git repository, so commit steps are intentionally omitted.

### Task 1: Lock the personalized-content contract

**Files:**
- Modify: `tests/content.test.mjs`

- [ ] **Step 1: Replace the old Anton assertions with failing Fromchik assertions**

The tests must require these exact outcomes:

```js
assert.match(hero, /Фромчик/);
assert.match(hero, /Full-stack/);
assert.match(hero, /сайты, Telegram-ботов, админ-панели, автоматизацию и MVP/i);
assert.match(about, /Фромчик/);
assert.match(services, /Сайты и лендинги/);
assert.match(services, /Telegram-боты/);
assert.match(services, /Админ-панели и мини-CRM/);
assert.match(services, /Парсеры и автоматизация/);
assert.match(works, /Портфолио Фромчика/);
assert.match(pricing, /Оценка после короткого обсуждения/);
assert.doesNotMatch(pricing, /\$(?:100|150|200)/);
assert.match(testimonial, /Почему со мной удобно/);
assert.match(footer, /https:\/\/t\.me\/fromchiiik/);
assert.match(footer, /© 2026 Фромчик/);
assert.match(layout, /lang="ru"/);
assert.match(layout, /Фромчик — Full-stack разработчик/);
```

The test suite must also join `app/layout.jsx` and every `src/sections/*.html` fragment, strip internal `/Aelixa - Webflow Ecommerce website template_files/` asset paths before checking, then reject:

```js
for (const legacy of [
  /Anton Nesterenko/i,
  /nesterenkoanton28/i,
  /anton\.dev/i,
  /aelixa\.webflow\.io/i,
]) {
  assert.doesNotMatch(userFacingSource, legacy);
}
```

- [ ] **Step 2: Run the tests and verify the expected failure**

Run: `node --test tests/content.test.mjs`

Expected: FAIL because the source still identifies Anton and still contains English portfolio content.

### Task 2: Add the deterministic localization script

**Files:**
- Create: `scripts/localize-portfolio.mjs`
- Modify: `package.json`

- [ ] **Step 1: Add safe transformation helpers**

The script must use `fs.readFileSync` and `fs.writeFileSync` with UTF-8 and define:

```js
const TELEGRAM_URL = 'https://t.me/fromchiiik';

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceLiteral(html, from, to) {
  return html.replaceAll(from, to);
}

function replaceAriaElement(html, fromLabel, toLabel, toText = toLabel) {
  const label = escapeRegExp(fromLabel);
  const pattern = new RegExp(
    `<([a-z][a-z0-9-]*)([^>]*aria-label="${label}"[^>]*)>[\\s\\S]*?<\\/\\1>`,
    'gi',
  );
  return html.replace(pattern, (_, tag, attrs) => {
    const localizedAttrs = attrs.replace(
      `aria-label="${fromLabel}"`,
      `aria-label="${toLabel}"`,
    );
    return `<${tag}${localizedAttrs}>${toText}</${tag}>`;
  });
}

function localizeFile(fileName, transform) {
  const filePath = path.join(root, 'src', 'sections', fileName);
  const source = fs.readFileSync(filePath, 'utf8');
  const result = transform(source);
  fs.writeFileSync(filePath, result, 'utf8');
}
```

- [ ] **Step 2: Add section-specific Russian copy**

Use `replaceAriaElement` for split animated headings and buttons. Use `replaceLiteral` for ordinary text nodes. The final visible copy must follow this map:

- `Navbar.html`: «Главная», «Обо мне», «Портфолио», «Услуги», «Проекты», «Процесс», «Стоимость», «Заметки», «Контакты», «Обсудить проект».
- `HeroSection.html`: «Фромчик», «Full-stack разработчик цифровых продуктов», «Создаю сайты, Telegram-ботов, админ-панели, автоматизацию и MVP под реальные задачи бизнеса.»
- `AboutUsSection.html`: «О разработчике», «Собираю продукт целиком», copy about frontend, backend, databases, integrations, and the stack Next.js · React · Python · FastAPI.
- `StrategicSloutionsSection.html`: «Как я подхожу к разработке», «Продуктовое мышление в коде», «Понятная задача», «Разработка под ключ», «Готовность к изменениям».
- `ServicesSection.html`: «Что я могу сделать», «Full-stack решения для реальных задач», and the four approved service categories.
- `WorksSection.html`: «Выбранные проекты», the four approved project names, and «Подробнее о проекте».
- `VisionSection.html`: «Принципы моей работы», «Разработка со смыслом», direct communication, right tools, iterative improvement.
- `OurMissionSection.html`: «Мой процесс», «От идеи до работающего продукта», «Понять задачу», «Собрать нужную версию», «Улучшать по обратной связи».
- `PricingSection.html`: «Оценка проекта», «Понятные варианты старта», three approved categories, and «Оценка после короткого обсуждения» instead of dollar prices.
- `TestimonialSection.html`: «Почему со мной удобно», «Разработка под ключ», «Быстрый запуск MVP», «Понятное общение», «Структура для развития». Remove quote marks that imply client testimonials.
- `FaqSection.html`: Russian questions and answers for timing, starting without a complete specification, project types, later changes, and MVP delivery.
- `BlogSection.html`: «Заметки о разработке» and Russian titles for the four existing technical topics.
- `CtaSection.html`: «ОБСУДИМ ВАШ ПРОЕКТ».
- `FooterSection.html`: «Фромчик», `@fromchiiik`, «Напишите мне в Telegram», Russian navigation, and «© 2026 Фромчик — Все права защищены».

- [ ] **Step 3: Normalize links without touching asset URLs**

For all section fragments, replace external `https://aelixa.webflow.io...` href values, `mailto:nesterenkoanton28@gmail.com`, and links to the old Telegram handle with `https://t.me/fromchiiik`. Set every element labeled «Обсудить проект», «Обсудить задачу», «Написать в Telegram», or a project-detail action to the same URL. Do not rename the public asset directory or rewrite `src`/`srcset` values.

- [ ] **Step 4: Add the repeatable package script**

Add to `package.json`:

```json
"localize": "node scripts/localize-portfolio.mjs"
```

- [ ] **Step 5: Run the localization**

Run: `npm.cmd run localize`

Expected: exit code 0 and all fifteen section fragments remain present.

### Task 3: Update document identity and project metadata

**Files:**
- Modify: `app/layout.jsx`
- Modify: `package.json`
- Modify: `README.md`

- [ ] **Step 1: Update page metadata and language**

Use:

```js
export const metadata = {
  title: 'Фромчик — Full-stack разработчик цифровых продуктов',
  description: 'Сайты, Telegram-боты, админ-панели, автоматизация и MVP под реальные задачи бизнеса.',
};
```

Set `<html lang="ru">` and replace `data-wf-domain="anton.dev"` with `data-wf-domain="fromchik.dev"`. Keep the Webflow page/site IDs and every CSS/JS asset path unchanged.

- [ ] **Step 2: Update package and README identity**

Set the package name to `fromchik-portfolio-nextjs`. Rewrite the README title and introduction to explain that this is the Fromchik full-stack portfolio while documenting that Webflow DOM/CSS/JS assets remain intentionally preserved.

### Task 4: Verify content and remove legacy-facing references

**Files:**
- Modify if needed: `scripts/localize-portfolio.mjs`
- Regenerate if needed: `src/sections/*.html`

- [ ] **Step 1: Run content tests**

Run: `node --test tests/content.test.mjs`

Expected: all tests PASS.

- [ ] **Step 2: Scan user-facing source**

Run:

```powershell
rg -n -i "Anton Nesterenko|nesterenkoanton28|anton\.dev|aelixa\.webflow\.io" app src components tests
```

Expected: no matches outside negative test fixtures. Internal asset-directory references containing `Aelixa - Webflow Ecommerce website template_files` are allowed.

- [ ] **Step 3: Extract visible section text for editorial review**

Strip tags from each section, decode entities, collapse whitespace, and inspect the output. Expected: Russian content in every section, no fake client claims, no dollar starting prices, and no old contact details.

### Task 5: Build and visual regression check

**Files:**
- Modify only if verification reveals a regression: affected `src/sections/*.html`, `app/layout.jsx`, or `scripts/localize-portfolio.mjs`

- [ ] **Step 1: Run the production build**

Run: `npm.cmd run build`

Expected: Next.js production build exits successfully.

- [ ] **Step 2: Start the development server**

Run: `npm.cmd run dev`

Expected: the homepage is available at `http://localhost:3000` without runtime errors.

- [ ] **Step 3: Verify desktop and mobile presentation**

At a desktop viewport and a narrow mobile viewport, verify that every original section appears in the original order, images load, headings do not overflow, menu/FAQ/carousel interactions work, animations remain active, and the principal CTA opens `https://t.me/fromchiiik`.

- [ ] **Step 4: Repeat automated verification after any visual fix**

Run:

```powershell
node --test tests/content.test.mjs
npm.cmd run build
```

Expected: both commands pass after the final change.
