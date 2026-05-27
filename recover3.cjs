const fs = require('fs');
const path = require('path');

function findAndExtract(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      findAndExtract(fullPath);
    } else if (file.endsWith('.js.map') || file.endsWith('.js')) {
      try {
        const data = fs.readFileSync(fullPath, 'utf8');
        if (data.includes('Empowered Client Layout Content Management Platform')) {
          console.log('Found in', fullPath);
          if (file.endsWith('.map')) {
            const json = JSON.parse(data);
            const idx = json.sources.findIndex(s => s.includes('cms-dashboard.tsx'));
            if (idx !== -1) {
              fs.writeFileSync('components/cms-dashboard-recovered.tsx', json.sourcesContent[idx]);
              console.log('RECOVERED!');
              return true;
            }
          }
        }
      } catch (e) {}
    }
  }
}
findAndExtract('.next');
