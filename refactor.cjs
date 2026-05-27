const fs = require('fs');

const code = fs.readFileSync('./components/cms-dashboard.tsx', 'utf-8');
const lines = code.split('\n');

function extract(startStr, endStr) {
  const start = lines.findIndex(l => l.includes(startStr));
  const end = lines.findIndex((l, i) => i > start && l.includes(endStr));
  return lines.slice(start, end + 1).join('\n');
}

const sharedFields = `import React, { useState, useEffect } from 'react';
import { Field, ErrorMessage, useField } from 'formik';
import { AlertCircle, Upload, Image as ImageIcon } from 'lucide-react';

` + lines.slice(954).join('\n');

const headerTab = `import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function HeaderTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(283, 359).join('\n')}
    </>
  );
}`;

const heroTab = `import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function HeroTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(362, 442).join('\n')}
    </>
  );
}`;

const featureCardTab = `import React from 'react';
import { InputField, ImageUploadField } from './SharedFields';

export default function FeatureCardTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(445, 496).join('\n')}
    </>
  );
}`;

const gridCardTab = `import React from 'react';
import { Field } from 'formik';
import { CornerDownRight } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function GridCardTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(499, 566).join('\n')}
    </>
  );
}`;

const testimonialTab = `import React from 'react';
import { InputField, ImageUploadField } from './SharedFields';

export default function TestimonialTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(569, 624).join('\n')}
    </>
  );
}`;

const ctaSectionTab = `import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function CtaSectionTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(627, 694).join('\n')}
    </>
  );
}`;

const faqSectionTab = `import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField } from './SharedFields';

export default function FaqSectionTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(697, 764).join('\n')}
    </>
  );
}`;

const footerTab = `import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField } from './SharedFields';

export default function FooterTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(767, 838).join('\n')}
    </>
  );
}`;

const rawJsonTab = `import React from 'react';
import { AlertCircle } from 'lucide-react';
import { RawJsonTextArea } from './SharedFields';

export default function RawJsonTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
${lines.slice(841, 858).join('\n')}
    </>
  );
}`;

fs.mkdirSync('./components/dashboard', { recursive: true });
fs.writeFileSync('./components/dashboard/SharedFields.tsx', sharedFields);
fs.writeFileSync('./components/dashboard/HeaderTab.tsx', headerTab);
fs.writeFileSync('./components/dashboard/HeroTab.tsx', heroTab);
fs.writeFileSync('./components/dashboard/FeatureCardTab.tsx', featureCardTab);
fs.writeFileSync('./components/dashboard/GridCardTab.tsx', gridCardTab);
fs.writeFileSync('./components/dashboard/TestimonialTab.tsx', testimonialTab);
fs.writeFileSync('./components/dashboard/CtaSectionTab.tsx', ctaSectionTab);
fs.writeFileSync('./components/dashboard/FaqSectionTab.tsx', faqSectionTab);
fs.writeFileSync('./components/dashboard/FooterTab.tsx', footerTab);
fs.writeFileSync('./components/dashboard/RawJsonTab.tsx', rawJsonTab);
console.log('Files generated.');
