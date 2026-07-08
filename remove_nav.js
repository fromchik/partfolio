const fs = require('fs');
const cheerio = require('cheerio');

const file = 'src/sections/Navbar.html';
const html = fs.readFileSync(file, 'utf-8');

const $ = cheerio.load(html, { xmlMode: false, decodeEntities: false });

// 1. Remove Portfolio +
$('.nav-dropdown').remove();

// 2. Remove Cart
$('.w-commerce-commercecartwrapper').remove();

// Clean up
let result = $.html();

fs.writeFileSync(file, result, 'utf-8');
console.log('Removed Portfolio+ and Cart from Navbar.');
