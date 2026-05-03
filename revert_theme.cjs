const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace("import { useState, useEffect } from 'react';\n", "");

const appRegex = /export default function App\(\) \{\n  const \[isDarkMode, setIsDarkMode\] = useState\(false\);\n\n  useEffect\(\(\) => \{\n    if \(isDarkMode\) \{\n      document\.documentElement\.classList\.add\('dark'\);\n    \} else \{\n      document\.documentElement\.classList\.remove\('dark'\);\n    \}\n  \}, \[isDarkMode\]\);\n/;
content = content.replace(appRegex, "export default function App() {\n");

const toggleButtonRegex = /[ \t]*\{\/\* Theme Toggle Button \*\/\}[\s\S]*?\{\/\* Search Button \*\/\}\n/;
content = content.replace(toggleButtonRegex, "");

const heroRegex = /(<section className="relative flex flex-col min-h-screen[\s\S]*?<\/section>)/;
const restRegex = /(<section className="relative px-10 py-24 bg-\[var\(--bg-primary\)\] border-t border-\[var\(--border-color\)\]">[\s\S]*)/;

const heroMatch = content.match(heroRegex);
const restMatch = content.match(restRegex);

if (!heroMatch || !restMatch) {
  console.error('Could not find sections.');
  process.exit(1);
}

let hero = heroMatch[1];
let rest = restMatch[1];
let mainHeader = content.substring(0, heroMatch.index);

hero = hero
  .replace(/var\(--bg-primary\)/g, '#0f0f0f')
  .replace(/var\(--text-primary\)/g, '#e1e1e1')
  .replace(/var\(--bg-secondary\)/g, '#2e2e2e')
  .replace(/var\(--border-color\)/g, '#4e4e4e')
  .replace(/var\(--text-secondary\)/g, '#b2b2b2')
  .replace(/var\(--text-tertiary\)/g, '#8b8b8b');

rest = rest
  .replace(/var\(--bg-primary\)/g, '#e1e1e1')
  .replace(/var\(--text-primary\)/g, '#0f0f0f')
  .replace(/var\(--bg-secondary\)/g, '#c3c3c3')
  .replace(/var\(--border-color\)/g, '#b2b2b2')
  .replace(/var\(--text-secondary\)/g, '#4e4e4e')
  .replace(/var\(--text-tertiary\)/g, '#717171');

mainHeader = mainHeader
  .replace(/text-\[var\(--text-primary\)\]/g, 'text-[#0f0f0f]')
  .replace(/bg-\[var\(--bg-primary\)\]/g, 'bg-[#e1e1e1]');

const newContent = mainHeader + hero + '\n\n      {/* Services Section */}\n      ' + rest;
fs.writeFileSync('src/App.tsx', newContent, 'utf8');
console.log('Colors reverted to hex successfully.');
