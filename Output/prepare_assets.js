const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'Input', 'Identity Gem images');
const destDir = path.join('assets', 'gems');
if (!fs.existsSync('assets')) fs.mkdirSync('assets');
if (!fs.existsSync(destDir)) fs.mkdirSync(destDir);

const data = JSON.parse(fs.readFileSync('gems_data.json', 'utf8'));

data.forEach(item => {
  const ext = path.extname(item.image);
  const cleanFilename = `gem-${item.id}${ext}`;
  const srcPath = path.join(srcDir, item.image);
  const destPath = path.join(destDir, cleanFilename);
  fs.copyFileSync(srcPath, destPath);
  item.imagePath = `assets/gems/${cleanFilename}`;
});

// Also copy menu stone
const menuStoneSrc = path.join(srcDir, '0 Main menu stone.jpg');
if (fs.existsSync(menuStoneSrc)) {
  fs.copyFileSync(menuStoneSrc, path.join('assets', 'menu-stone.jpg'));
}

fs.writeFileSync('gems_data.json', JSON.stringify(data, null, 2), 'utf8');
const jsContent = `const GEMS_DATA = ${JSON.stringify(data, null, 2)};
if (typeof window !== 'undefined') { window.GEMS_DATA = GEMS_DATA; }
if (typeof globalThis !== 'undefined') { globalThis.GEMS_DATA = GEMS_DATA; }
if (typeof module !== 'undefined' && module.exports) { module.exports = GEMS_DATA; }
`;
fs.writeFileSync('gems_data.js', jsContent, 'utf8');
console.log('Successfully copied', data.length, 'gem images to assets/gems and updated gems_data.json/js');
