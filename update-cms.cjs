const fs = require('fs');

const code = fs.readFileSync('./components/cms-dashboard.tsx', 'utf-8');
const lines = code.split('\n');

const top = lines.slice(0, 29).join('\n'); // Up to imports
const newImports = `
import HeaderTab from './dashboard/HeaderTab';
import HeroTab from './dashboard/HeroTab';
import FeatureCardTab from './dashboard/FeatureCardTab';
import GridCardTab from './dashboard/GridCardTab';
import TestimonialTab from './dashboard/TestimonialTab';
import CtaSectionTab from './dashboard/CtaSectionTab';
import FaqSectionTab from './dashboard/FaqSectionTab';
import FooterTab from './dashboard/FooterTab';
import RawJsonTab from './dashboard/RawJsonTab';
`;

const middle1 = lines.slice(30, 281).join('\n'); // Definitions to just before "FORM FIELDS PER TABS"

const tabRenderer = `
                    {/* FORM FIELDS PER TABS */}
                    <div className="space-y-8 flex-1">
                      {activeTab === 'header' && <HeaderTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'hero' && <HeroTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'featureCard' && <FeatureCardTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'gridCard' && <GridCardTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'testimonialSection' && <TestimonialTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'ctaSection' && <CtaSectionTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'faqSection' && <FaqSectionTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'footer' && <FooterTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                      {activeTab === 'rawJson' && <RawJsonTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    </div>
`;

const bottom = lines.slice(861, 951).join('\n'); // From Dashboard Save Panel Banner to end of validateRequired

const newCode = top + newImports + middle1 + tabRenderer + bottom + '\n';

fs.writeFileSync('./components/cms-dashboard.tsx', newCode);
console.log('Updated cms-dashboard.tsx');
