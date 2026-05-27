import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function CtaSectionTab({ values, setFieldValue, isDark }: any) {
  return (
    <div className="space-y-6">
      <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
        <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>General Information</h3>
        <InputField label="CTA Block Main Heading Text" name="ctaSection.heading" isTextarea rows={2} />
        <InputField label="CTA Core Button Label" name="ctaSection.cta.label" />
      </div>

      <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
        <h3 className={`text-base font-bold font-segoe flex items-center gap-2 transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Promoted Checkmark List</h3>
        <FieldArray name="ctaSection.features">
          {({ push, remove }) => (
            <div className="space-y-3">
              {values.ctaSection.features.map((_: any, index: number) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-grow">
                    <InputField label={`Feature Item #${index + 1}`} name={`ctaSection.features[${index}]`} />
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className={`mt-5 p-2.5 rounded-xl transition-all cursor-pointer border ${isDark
                      ? 'bg-red-950/20 text-red-400 hover:bg-red-950/50 hover:text-red-300 border-red-900/30'
                      : 'bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border-red-200'
                      }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => push('')}
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-dashed text-sm font-semibold font-segoe transition-all cursor-pointer ${isDark
                  ? 'border-zinc-800 text-zinc-400 bg-zinc-900/20 hover:text-zinc-200 hover:border-zinc-700 hover:bg-zinc-900/40'
                  : 'border-amber-200 text-zinc-600 bg-amber-50/10 hover:border-amber-400 hover:bg-amber-100/20'
                  }`}
              >
                <Plus className="w-4 h-4" /> Add CTA Feature Line
              </button>
            </div>
          )}
        </FieldArray>
      </div>

      <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
        <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>CTA Illustration</h3>
        <div className={`p-5 rounded-2xl space-y-4 border transition-all ${isDark ? 'bg-[#121215] border-zinc-800/80' : 'bg-[#FAF5E6] border-amber-200/50'}`}>
          <ImageUploadField
            label="CTA Main Illustration"
            name="ctaSection.images.desktop.src"
            value={values.ctaSection.images.desktop.src}
            setFieldValue={(field: string, value: any) => {
              setFieldValue(field, value);
              // Sync mobile graphic src automatically for backward compatibility
              setFieldValue('ctaSection.images.mobile.src', value);
            }}
          />
        </div>
      </div>
    </div>
  );
}