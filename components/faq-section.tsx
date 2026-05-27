'use client'

import { useState } from 'react'
import Image from 'next/image'

type FAQItemType = {
  q: string
  a: string
}

type FAQData = {
  heading: string
  subtitle: string
  background: { src: string; width: number; height: number }
  items: FAQItemType[]
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-white rounded-[40px]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-start justify-between gap-6
          py-7.5 pl-8.5 pr-7.5 
          sm:px-8 sm:py-6
          xl:pt-10 xl:pb-11 xl:pl-22.5 xl:pr-15
        "
      >
        {/* Left: question + answer */}
        <div className="flex-1 text-left">
          <p className={`font-segoe text-dark-262626
            ${isOpen
              ? 'font-bold text-2xl sm:text-xl xl:text-3xl'
              : 'font-medium text-2xl sm:text-lg xl:text-3xl'
            }
          `}>
            {question}
          </p>
          {isOpen && (
            <p className="mt-5 font-segoe text-dark-262626
              text-lg sm:text-base xl:text-3xl
            ">
              {answer}
            </p>
          )}
        </div>

        {/* Right: icon */}
        <span className="flex-shrink-0 text-yellow-f-9-b-800 select-none text-4xl xl:text-5.6xl
        ">
          {isOpen ? '−' : '+'}
        </span>
      </button>
    </div>
  )
}

export function FAQSection({ data }: { data: FAQData }) {
  return (
    <section className="relative z-0 overflow-hidden
      px-2.5 sm:px-4 lg:px-8 xl:px-27.5
      xl:pt-0 pb-10 pt-0 sm:pb-12 md:pb-18 lg:pb-20 xl:px-33.75 xl:pb-43
    ">

      {/* Vector002 — mobile ONLY, top-right decorative */}
      <div className="block sm:hidden absolute right-0 top-0 z-0 pointer-events-none" aria-hidden="true">
        <Image
          src={data.background.src}
          alt=""
          width={data.background.width}
          height={data.background.height}
          className="w-[375px] h-auto object-contain"
        />
      </div>

      {/* Content sits above the vector */}
      <div className="relative z-10">

        {/* Heading */}
        <div className="flex flex-col items-center px-2.5 sm:px-0">
          <h2 className="
          font-bold font-segoe text-dark-262626 mb-5 sm:mb-2 lg:mb-4 xl:mb-5
          text-4xl sm:text-3xl lg:text-4xl xl:text-6xl
          text-center
        ">
            {data.heading}
          </h2>

          {/* Subtitle */}
          <p className="
          font-segoe text-dark-262626 mb-10 sm:mb-6 lg:mb-12 xl:mb-16
          text-base sm:text-sm md:text-base xl:text-xl
          text-center
        ">
            {data.subtitle}
          </p>
        </div>

        {/* FAQ items */}
        <div className="flex flex-col gap-3.5 md:gap-4 xl:gap-6">
          {data.items.map((faq, i) => (
            <FAQItem key={i} question={faq.q} answer={faq.a} />
          ))}
        </div>

      </div>
    </section>
  )
}
