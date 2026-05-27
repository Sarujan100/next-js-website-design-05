import React from 'react';
import { InputField, ImageUploadField } from './SharedFields';

export default function FeatureCardTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
      <div className="space-y-6">
        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Spotlight Copy Details</h3>
          <InputField label="Spotlight Headline" name="featureCard.content.headline" isTextarea rows={2} />
          <InputField label="Spotlight Paragraph Body" name="featureCard.content.paragraph" isTextarea rows={3} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Sub-Link Secondary Text" name="featureCard.content.subLink.text" />
            <InputField label="Sub-Link Secondary Target URL" name="featureCard.content.subLink.href" />
          </div>
          <InputField label="Spotlight CTA Button Text" name="featureCard.content.cta.label" />
        </div>

        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Spotlight Graphic Illustration</h3>
          <div className={`rounded-2xl p-5 space-y-4 border transition-all ${isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-[#FAF5E6] border-amber-200/50'}`}>
            <ImageUploadField
              label="Spotlight Illustration"
              name="featureCard.images.desktop.src"
              value={values.featureCard.images.desktop.src}
              setFieldValue={(field: string, value: any) => {
                setFieldValue(field, value);
                // Keep mobile.src synced in the schema for safety
                setFieldValue('featureCard.images.mobile.src', value);
              }}
            />

          </div>
        </div>
      </div>
    </>
  );
}