const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Extract the sections
const heroRegex = /(<section className="relative flex flex-col min-h-screen[\s\S]*?<\/section>)/;
const restRegex = /(<section className="relative px-10 py-24 bg-\[#e1e1e1\] border-t border-\[#c3c3c3\]">[\s\S]*)/;

const heroMatch = content.match(heroRegex);
const restMatch = content.match(restRegex);

if (!heroMatch || !restMatch) {
  console.error('Could not find sections.');
  process.exit(1);
}

let hero = heroMatch[1];
let rest = restMatch[1];
let mainHeader = content.substring(0, heroMatch.index);

// Replace colors in Hero (dark)
hero = hero
  .replace(/#0f0f0f/g, 'var(--bg-primary)')
  .replace(/#e1e1e1/g, 'var(--text-primary)')
  .replace(/#2e2e2e/g, 'var(--bg-secondary)')
  .replace(/#4e4e4e/g, 'var(--border-color)')
  .replace(/#b2b2b2/g, 'var(--text-secondary)')
  .replace(/#8b8b8b/g, 'var(--text-tertiary)');

// Replace colors in Rest (light)
rest = rest
  .replace(/#e1e1e1/g, 'var(--bg-primary)')
  .replace(/#0f0f0f/g, 'var(--text-primary)')
  .replace(/#c3c3c3/g, 'var(--bg-secondary)')
  .replace(/#b2b2b2/g, 'var(--border-color)')
  .replace(/#4e4e4e/g, 'var(--text-secondary)')
  .replace(/#717171/g, 'var(--text-tertiary)');

// Replace main wrapper colors
mainHeader = mainHeader
  .replace(/text-\[#0f0f0f\]/g, 'text-[var(--text-primary)]')
  .replace(/bg-\[#e1e1e1\]/g, 'bg-[var(--bg-primary)]');

const newContent = mainHeader + hero + '\n\n      {/* Services Section */}\n      ' + rest;
fs.writeFileSync('src/App.tsx', newContent, 'utf8');
console.log('Colors replaced with CSS variables.');
