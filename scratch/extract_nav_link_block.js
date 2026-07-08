const fs = require('fs');
const css = fs.readFileSync('public/Aelixa - Webflow Ecommerce website template_files/aelixa.webflow.shared.000bf55f7_khVt.css', 'utf8');

const regex = /\.nav-link-block\s*\{[^}]*\}/g;
let match;
while ((match = regex.exec(css)) !== null) {
  console.log(match[0]);
  console.log('---');
}
