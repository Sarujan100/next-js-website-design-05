const fs = require('fs');
const path = require('path');

const dir = './components/dashboard';
const files = fs.readdirSync(dir).filter(f => f.endsWith('Tab.tsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let code = fs.readFileSync(filePath, 'utf-8');
  let lines = code.split('\n');

  // Find line index for <>
  const startIdx = lines.findIndex(l => l.trim() === '<>');
  const endIdx = lines.findIndex(l => l.trim() === '</>');

  let body = lines.slice(startIdx + 1, endIdx);

  // Remove {activeTab === ... && (
  if (body[0].includes('activeTab ===')) {
    body.shift();
  }
  // Remove )}
  if (body[body.length - 1].includes(')}')) {
    body.pop();
  }
  
  // Update code
  lines.splice(startIdx + 1, endIdx - startIdx - 1, ...body);
  fs.writeFileSync(filePath, lines.join('\n'));
});
console.log('Fixed tabs');
