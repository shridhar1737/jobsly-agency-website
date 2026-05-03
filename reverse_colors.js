const fs = require('fs');
const path = './src/App.tsx';

let content = fs.readFileSync(path, 'utf8');

const mapping = {
  '#0f0f0f': '#e1e1e1',
  '#e1e1e1': '#0f0f0f',
  '#2e2e2e': '#c3c3c3',
  '#c3c3c3': '#2e2e2e',
  '#4e4e4e': '#b2b2b2',
  '#b2b2b2': '#4e4e4e',
  '#8b8b8b': '#717171'
};

// Two-pass replacement to avoid collisions
Object.keys(mapping).forEach(key => {
  content = content.replace(new RegExp(key, 'g'), 'TEMP_' + key.replace('#', ''));
});

Object.keys(mapping).forEach(key => {
  content = content.replace(new RegExp('TEMP_' + key.replace('#', ''), 'g'), mapping[key]);
});

fs.writeFileSync(path, content, 'utf8');
console.log('Colors reversed successfully.');
