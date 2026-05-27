import React, { useState } from 'react';
import { useFormikContext } from 'formik';
import { CornerDownRight, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import { InputField, ImageUploadField } from './SharedFields';

export default function GridCardTab({ values, setFieldValue, isDark }: any) {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const { submitForm, validateForm } = useFormikContext<any>();
  const cards = values.gridCard?.cards || [];

  // Ensure we fallback to card 0 if the active index exceeds the current list size
  const safeIndex = activeCardIndex >= cards.length ? Math.max(0, cards.length - 1) : activeCardIndex;
  const activeCard = cards[safeIndex];

  const handleNext = async () => {
    // Validate the current form state
    const errors = await validateForm();

    // Check if there are validation errors under this specific card
    const activeCardErrors = (errors as any).gridCard?.cards?.[safeIndex];
    if (activeCardErrors) {
      // Validation failed for this card; Formik automatically displays the error indicators
      return;
    }

    // Validated successfully: submit and save changes (updates live website preview instantly)
    await submitForm();

    // Transition to the next card index in the sequence
    if (safeIndex < cards.length - 1) {
      setActiveCardIndex(safeIndex + 1);
    } else {
      // Loop back to Card #1
      setActiveCardIndex(0);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setActiveCardIndex(safeIndex - 1);
    }
  };

  return (
    <>
      <div className="space-y-6">
        {/* Section Heading & Copy Settings */}
        <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>
          <h3 className={`text-base font-bold font-segoe transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>Heading & Hero Copy</h3>
          <InputField label="Section Main Heading Text" name="gridCard.heading" isTextarea rows={2} />
          <InputField label="Section Top Paragraph Description" name="gridCard.paragraph" isTextarea rows={2} />
          <InputField label="Grid Main CTA Button Label" name="gridCard.cta.label" />
        </div>

        {/* Cards Settings Area - Single Form Box */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-2">
            <h3 className={`text-base font-bold font-segoe flex items-center gap-2 transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#b28200]'}`}>
              <CornerDownRight className={`w-5 h-5 transition-colors ${isDark ? 'text-yellow-f-9-b-800' : 'text-[#F9B800]'}`} /> Cards Configuration Wizard
            </h3>
          </div>

          {activeCard ? (
            <div className={`rounded-3xl p-6 space-y-6 border transition-all ${isDark ? 'bg-zinc-900/40 border-zinc-800/80' : 'bg-white border-amber-200/60 shadow-sm'}`}>

              {/* Sleek Wizard Header & Status Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-amber-200/20">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-2xl flex items-center justify-center text-xs font-extrabold font-segoe shadow-sm border ${isDark
                    ? 'bg-yellow-f-9-b-800/15 border-yellow-f-9-b-800/30 text-yellow-f-9-b-800'
                    : 'bg-[#F9B800]/15 border-[#F9B800]/20 text-[#b28200]'
                    }`}>
                    {safeIndex + 1}
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold font-segoe transition-colors ${isDark ? 'text-white' : 'text-[#262626]'}`}>
                      Card offering {safeIndex + 1} of {cards.length}
                    </h4>
                    <p className="text-[11px] font-segoe text-zinc-500">Make your edits and hit Update to continue to the next card.</p>
                  </div>
                </div>


              </div>

              {/* Card Content Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="sm:col-span-1">
                  <InputField label="Card Number" name={`gridCard.cards[${safeIndex}].number`} type="number" />
                </div>
                <div className="sm:col-span-2">
                  <InputField label="Card Headline Title" name={`gridCard.cards[${safeIndex}].title`} />
                </div>
              </div>

              <InputField label="Card Subheading Title" name={`gridCard.cards[${safeIndex}].subtitle`} />
              <InputField label="Card Paragraph Description" name={`gridCard.cards[${safeIndex}].description`} isTextarea rows={3} />

              {/* Icon Uploader Panel */}
              <div className={`rounded-2xl p-5 space-y-4 border transition-all ${isDark ? 'bg-[#121215] border-zinc-800/60' : 'bg-[#FAF5E6] border-amber-200/40'}`}>
                <h5 className={`text-xs font-bold uppercase tracking-wider font-segoe transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>Card Icon</h5>
                <ImageUploadField
                  label="Upload Card Icon Illustration"
                  name={`gridCard.cards[${safeIndex}].icon.src`}
                  value={activeCard.icon?.src || ''}
                  setFieldValue={setFieldValue}
                />
              </div>

              {/* Wizard Nav Controls */}
              <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 border-t pt-5 mt-2 transition-colors ${isDark ? 'border-zinc-800/80' : 'border-amber-200/40'}`}>
                {safeIndex > 0 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold font-segoe transition-all cursor-pointer border flex items-center justify-center gap-1.5 ${isDark
                      ? 'bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-700'
                      : 'bg-white border-amber-200 text-zinc-700 hover:bg-amber-50/50 shadow-sm'
                      }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Go Back to Card #{safeIndex}
                  </button>
                ) : (
                  <div className="hidden sm:block" />
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className={`w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs font-extrabold font-segoe transition-all cursor-pointer border flex items-center justify-center gap-2 ${isDark
                    ? 'bg-yellow-f-9-b-800 border-yellow-700 text-zinc-950 hover:brightness-110 shadow-md'
                    : 'bg-[#F9B800] border-amber-400 text-zinc-950 hover:brightness-95 shadow-sm hover:shadow'
                    }`}
                >
                  {safeIndex < cards.length - 1 ? (
                    <>
                      Update Card #{safeIndex + 1} & Go to Next Card
                      <ArrowRight className="w-3.5 h-3.5 animate-bounce-horizontal" />
                    </>
                  ) : (
                    <>
                      Update Card #{safeIndex + 1} & Finish Wizard (Return to Card #1)
                      <Sparkles className="w-3.5 h-3.5 text-zinc-950 animate-pulse" />
                    </>
                  )}
                </button>
              </div>

            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-sm text-zinc-500 font-segoe">No cards configured.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}