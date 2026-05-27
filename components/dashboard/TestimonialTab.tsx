import React from 'react';
import { InputField, ImageUploadField } from './SharedFields';

export default function TestimonialTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
      <div className="space-y-6">
        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Heading & Content Copy</h3>
          <InputField label="Section Main Heading Text" name="testimonialSection.heading" isTextarea rows={2} />
          <InputField label="Review Content Quote Description" name="testimonialSection.paragraph" isTextarea rows={4} />
          <InputField label="Review Author Name" name="testimonialSection.author" />
        </div>

        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Author Profile Image</h3>
          <div className={`rounded-2xl p-5 space-y-4 border transition-all ${isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-[#FAF5E6] border-amber-200/50'}`}>
            <ImageUploadField
              label="Author Profile Portrait"
              name="testimonialSection.profileImage.desktop.src"
              value={values.testimonialSection.profileImage.desktop.src}
              setFieldValue={(field: string, value: any) => {
                setFieldValue(field, value);
                // Sync mobile frame portrait src for backward compatibility
                setFieldValue('testimonialSection.profileImage.mobile.src', value);
              }}
            />
          </div>
        </div>

      </div>

    </>
  );
}