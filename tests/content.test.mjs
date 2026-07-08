import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const sectionNames = [
  'Navbar',
  'HeroSection',
  'AboutUsSection',
  'MarqueeSection',
  'StrategicSloutionsSection',
  'ServicesSection',
  'WorksSection',
  'VisionSection',
  'OurMissionSection',
  'PricingSection',
  'TestimonialSection',
  'FaqSection',
  'BlogSection',
  'CtaSection',
  'FooterSection',
];

const section = (name) =>
  fs.readFileSync(path.join(root, 'src', 'sections', 'ru', `${name}.html`), 'utf8');

const layout = fs.readFileSync(path.join(root, 'app', '[lang]', 'layout.jsx'), 'utf8');

test('hero and about identify Fromchik as a full-stack product developer', () => {
  const hero = section('HeroSection');
  const about = section('AboutUsSection');

  assert.match(hero, /(?:Фромчик|fromchik)/i);
  assert.match(hero, /Full-stack/i);
  assert.match(
    hero,
    /сайты, Telegram-ботов, админ-панели, автоматизацию и MVP/i,
  );
  assert.match(about, /(?:Фромчик|fromchik)/i);
  assert.match(about, /Next\.js/);
  assert.match(about, /Python/);
});

test('services and projects describe the approved portfolio', () => {
  const services = section('ServicesSection');
  const works = section('WorksSection');

  for (const value of [
    'Сайты и лендинги',
    'Telegram-боты',
    'Админ-панели и мини-CRM',
    'Парсеры и автоматизация',
  ]) {
    assert.match(services, new RegExp(value, 'i'));
  }

  for (const value of [
    '(?:Лендинг клининговой компании|Target Seven|MarketLab)',
    '(?:Telegram-бот для мониторинга лидов|CleanVanna|Nuvera)',
    '(?:Портфолио Фромчика|MegaShop|NovaMart)',
    '(?:Тренажёр печати Dogtype|клининг мебели|LuxeLine Interiors)',
  ]) {
    assert.match(works, new RegExp(value, 'i'));
  }
});

test('pricing and benefits avoid unverified claims', () => {
  const pricing = section('PricingSection');
  const benefits = section('TestimonialSection');

  assert.match(pricing, /Оценка после короткого обсуждения/i);
  assert.doesNotMatch(pricing, /\$(?:300|400|500)/);
  assert.match(benefits, /Почему со мной удобно/i);
  assert.doesNotMatch(benefits, /клиент (?:говорит|считает)|отзыв клиента/i);
});

test('navigation, calls to action, and metadata use the Fromchik identity', () => {
  const navbar = section('Navbar');
  const faq = section('FaqSection');
  const footer = section('FooterSection');

  assert.match(navbar, /Обсудить проект/i);
  assert.match(faq, /Сколько времени занимает проект\?/i);
  assert.match(footer, /https:\/\/t\.me\/fromchiiik/);
  assert.match(footer, /@fromchiiik/);
  assert.match(footer, /© 2026 (?:Фромчик|fromchik\.dev)/);
  assert.match(layout, /lang=\{htmlLang\}/);
  assert.match(layout, /(?:Фромчик|fromchik\.dev) — Full-stack разработчик/);
});

test('navigation targets exist on the localized sections', () => {
  const targets = {
    about: section('AboutUsSection'),
    services: section('ServicesSection'),
    projects: section('WorksSection'),
    process: section('OurMissionSection'),
    pricing: section('PricingSection'),
    faq: section('FaqSection'),
    notes: section('BlogSection'),
  };

  for (const [id, html] of Object.entries(targets)) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test('user-facing source has no old brand, identity, or contacts', () => {
  const source = [layout, ...sectionNames.map(section)].join('\n');
  const userFacingSource = source
    .replace(
      /\/?Aelixa%20-%20Webflow%20Ecommerce%20website%20template_files\/[^"'\s,)]+/gi,
      '',
    )
    .replace(
      /\/?Aelixa - Webflow Ecommerce website template_files\/[^"'\s,)]+/gi,
      '',
    );

  for (const legacy of [
    /Anton Nesterenko/i,
    /nesterenkoanton28/i,
    /anton\.dev/i,
    /aelixa\.webflow\.io/i,
    /Aelixa/i,
  ]) {
    assert.doesNotMatch(userFacingSource, legacy);
  }
});

test('raw Webflow sections tolerate pre-hydration DOM mutations', () => {
  const rawHtmlSection = fs.readFileSync(
    path.join(root, 'components', 'RawHtmlSection.jsx'),
    'utf8',
  );

  assert.match(
    rawHtmlSection,
    /<div[^>]*suppressHydrationWarning[^>]*dangerouslySetInnerHTML=/,
  );
});
