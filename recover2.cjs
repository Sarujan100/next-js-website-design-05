const fs = require('fs');
const path = require('path');

function findAndExtract(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      findAndExtract(fullPath);
    } else if (file.endsWith('.js.map')) {
      try {
        const data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
        if (data.sourcesContent) {
          for (const content of data.sourcesContent) {
            if (content && content.includes('Empowered Client Layout Content Management Platform')) {
              fs.writeFileSync('components/cms-dashboard-recovered.tsx', content);
              console.log('Recovered from', fullPath);
              return true; // stop
            }
          }
        }
      } catch (e) {}
    }
  }
}
findAndExtract('.next');
