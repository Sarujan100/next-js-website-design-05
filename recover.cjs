const fs = require('fs');

const mapFiles = [
  '/Users/saru/Downloads/Antigravity/next-js-website-design-05/.next/dev/static/chunks/_01rhq2_._.js.map',
  '/Users/saru/Downloads/Antigravity/next-js-website-design-05/.next/dev/static/chunks/_0-h5s9d._.js.map',
  '/Users/saru/Downloads/Antigravity/next-js-website-design-05/.next/dev/static/chunks/_0hniagp._.js.map',
  '/Users/saru/Downloads/Antigravity/next-js-website-design-05/.next/dev/server/chunks/ssr/_0b2w85q._.js.map'
];

for (const f of mapFiles) {
  try {
    const data = JSON.parse(fs.readFileSync(f, 'utf8'));
    if (data.sources) {
      const idx = data.sources.findIndex(s => s.includes('components/cms-dashboard.tsx'));
      if (idx !== -1 && data.sourcesContent && data.sourcesContent[idx]) {
        fs.writeFileSync('components/cms-dashboard-recovered.tsx', data.sourcesContent[idx]);
        console.log('Recovered from', f);
        break;
      }
    }
  } catch (e) {}
}
