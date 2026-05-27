import React from 'react';
import { AlertCircle } from 'lucide-react';
import { RawJsonTextArea } from './SharedFields';

export default function RawJsonTab({ values, setFieldValue, isDark }: any) {
  return (
    <>
                      <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
                        <div className={`p-4 rounded-2xl text-xs flex items-start gap-3 leading-relaxed font-segoe border transition-all ${isDark
                          ? 'bg-yellow-f-9-b-800/10 border-yellow-f-9-b-800/20 text-yellow-f-9-b-800'
                          : 'bg-amber-50 border-amber-200 text-[#b28200]'
                          }`}>
                          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold">Caution Developer Zone!</span> Directly changing the raw JSON bypasses fields validation constraints. Ensure correct syntax and structural formats to prevent component UI render breakups.
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className={`block text-xs font-bold uppercase tracking-wider font-segoe transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Raw JSON Config Editor</label>
                          <RawJsonTextArea values={values} setFieldValue={setFieldValue} />
                        </div>
                      </div>
    </>
  );
}