import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const root = path.resolve(import.meta.dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const readOptional = (file) => {
  const filePath = path.join(root, file);
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, 'utf8') : '';
};

const layout = read('app/[lang]/layout.jsx');
const navbar = read('src/sections/ru/Navbar.html');
const mobileCss = readOptional('public/mobile-overrides.css');
const mobileNavigation = readOptional('components/MobileNavigation.jsx');

test('layout loads the mobile fidelity layer and navigation controller', () => {
  assert.match(layout, /mobile-overrides\.css/);
  assert.match(layout, /MobileNavigation/);
  assert.match(mobileCss, /overflow-x:\s*(?:clip|hidden)/);
  assert.match(mobileCss, /@media\s*\(max-width:\s*767px\)/);
  assert.match(mobileNavigation, /Escape/);
  assert.match(mobileNavigation, /event\.keyCode === 27/);
});

test('mobile navbar uses compact source-backed controls', () => {
  assert.match(navbar, /class="top-bar"/);
  assert.match(navbar, /class="middle-bar"/);
  assert.match(navbar, /class="bottom-bar"/);
});

test('localized mobile content stays inside the viewport', () => {
  assert.match(
    mobileCss,
    /\.hero-title-wrap\s+\.heading-style-01\s*\{[^}]*font-size:\s*clamp\(/s,
  );
  assert.match(
    mobileCss,
    /\.strategy-card\s*\{[^}]*transform:\s*none\s*!important/s,
  );
  assert.match(
    mobileCss,
    /\.price-tab:not\(\.w--current\)\s*\+\s*\.price-tab:not\(\.w--current\)/,
  );
});

test('mobile hero keeps the original square icon proportions', () => {
  assert.match(
    mobileCss,
    /\.hero-title-wrap\s+\.hero-title-icon-wrap\s*\{[^}]*flex:\s*0\s+0\s+48px[^}]*width:\s*48px[^}]*height:\s*48px/s,
  );
  assert.match(
    mobileCss,
    /\.hero-title-wrap\s+\.hero-title-icon\s*\{[^}]*width:\s*24px[^}]*height:\s*24px/s,
  );
});
