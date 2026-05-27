import React from 'react';
import { InputField } from './SharedFields';

export default function FooterTab({ values, setFieldValue, isDark }: any) {
  return (
    <div className="space-y-6">
      <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
        <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Heading & Footer Info</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label="Heading Line 1" name="footer.heading.line1" />
          <InputField label="Heading Line 2" name="footer.heading.line2" />
        </div>
        <InputField label="Copyright Line" name="footer.copyright" />

        <div className={`p-5 rounded-2xl space-y-4 border transition-all ${isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-[#FAF5E6] border-amber-200/50'}`}>
          <h4 className={`text-xs font-bold uppercase tracking-wider font-segoe border-b pb-2 transition-colors ${isDark ? 'text-zinc-400 border-zinc-800' : 'text-zinc-600 border-amber-200/40'}`}>Footer Link</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Link 1 Label Text" name="footer.links[0].label" />
            <InputField label="Link 1 Redirect Path" name="footer.links[0].href" />
          </div>
        </div>
      </div>

      <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
        <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Footer Call-To-Action (CTA)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label="Footer Button Label" name="footer.cta.label" />
          <InputField label="Button Redirection Target Link" name="footer.cta.href" />
        </div>
      </div>
    </div>
  );
}