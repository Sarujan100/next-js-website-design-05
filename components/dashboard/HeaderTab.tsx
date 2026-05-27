import React from 'react';
import { FieldArray } from 'formik';
import { Trash2, Plus } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function HeaderTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
      <div className="space-y-6">
        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors flex items-center gap-2 ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Logo Branding</h3>
          <ImageUploadField
            label="Logo Image File"
            name="header.logo.src"
            value={values.header.logo.src}
            setFieldValue={setFieldValue}
          />
        </div>

        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors flex items-center gap-2 ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Language Translator Setup</h3>
          <div className={`border-b pb-6 transition-colors ${isDark ? 'border-zinc-800/60' : 'border-amber-200/40'}`}>
            <ImageUploadField
              label="Default Flag Icon"
              name="header.languageSelector.flag.src"
              value={values.header.languageSelector.flag.src}
              setFieldValue={setFieldValue}
            />
          </div>

          <div className="space-y-4">
            <label className={`block text-xs font-bold uppercase tracking-wider font-segoe transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Supported Translations List</label>
            <FieldArray name="header.languageSelector.languages">
              {({ push, remove }) => (
                <div className="space-y-3">
                  {values.header.languageSelector.languages.map((lang: any, index: number) => (
                    <div key={index} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${isDark ? 'bg-zinc-900/60 border-zinc-800/50' : 'bg-[#FAF5E6] border-amber-200/40'}`}>
                      <div className="grid grid-cols-2 gap-4 flex-grow">
                        <InputField label="Code (e.g. EN)" name={`header.languageSelector.languages[${index}].code`} />
                        <InputField label="Full Language Label (e.g. English)" name={`header.languageSelector.languages[${index}].label`} />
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
                    onClick={() => push({ code: '', label: '' })}
                    className={`flex items-center justify-center gap-2 w-full py-3 rounded-2xl border border-dashed text-sm font-semibold font-segoe transition-all cursor-pointer ${isDark
                      ? 'border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 bg-zinc-900/20 hover:bg-zinc-900/40'
                      : 'border-amber-200 text-zinc-600 hover:text-zinc-900 hover:border-amber-400 bg-amber-50/10 hover:bg-amber-100/20'
                      }`}
                  >
                    <Plus className="w-4 h-4" /> Add Supported Language
                  </button>
                </div>
              )}
            </FieldArray>
          </div>
        </div>
      </div>
    </>
  );
}