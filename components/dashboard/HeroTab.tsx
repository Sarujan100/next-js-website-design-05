import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function HeroTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
      <div className="space-y-6">
        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Banner Copy Details</h3>
          <InputField label="Eyebrow Subheader Text" name="hero.eyebrow" placeholder="Upper small line" />
          <InputField label="Main Core Headline" name="hero.headline" isTextarea rows={3} placeholder="The key headline statement" />
        </div>

        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Feature Tag Items</h3>
          <FieldArray name="hero.features">
            {({ push, remove }) => (
              <div className="space-y-3">
                {values.hero.features.map((_: any, index: number) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-grow">
                      <InputField label={`Tag Line #${index + 1}`} name={`hero.features[${index}]`} placeholder="e.g. Integer Consequat" />
                    </div>
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="mt-5 p-2.5 rounded-xl bg-red-950/20 text-red-400 hover:bg-red-950/50 hover:text-red-300 border border-red-900/30 transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => push('')}
                  className={`flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-dashed text-sm font-semibold font-segoe transition-all cursor-pointer ${isDark
                    ? 'border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 bg-zinc-900/20 hover:bg-zinc-900/40'
                    : 'border-amber-200 text-zinc-600 hover:text-zinc-900 hover:border-amber-400 bg-amber-50/10 hover:bg-amber-100/20'
                    }`}
                >
                  <Plus className="w-4 h-4" /> Add Feature Item
                </button>
              </div>
            )}
          </FieldArray>
        </div>

        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Main Call-To-Action (CTA)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="CTA Button Text" name="hero.cta.label" />
            <InputField label="CTA Redirect Target Link" name="hero.cta.href" />
          </div>
        </div>


      </div>
    </>
  );
}