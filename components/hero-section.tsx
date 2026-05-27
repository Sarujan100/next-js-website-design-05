'use client'

import { ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import Image from 'next/image'

// ─── Types ────────────────────────────────────────────────────────────────────

interface WatermarkImage {
  src: string
  width: number
  height: number
}

interface HeroData {
  eyebrow: string
  headline: string
  features: string[]
  cta: {
    label: string
    href: string
  }
  watermark: {
    mobile: WatermarkImage
    tablet: WatermarkImage
    desktop: WatermarkImage
  }
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function CheckCircleIcon() {
  return (
    <Image
      src="/icon.png"
      alt=""
      aria-hidden="true"
      width={25}
      height={25}
      className="w-[25px] h-[25px] md:w-auto md:h-auto flex-shrink-0 object-contain"
    />
  )
}

function PalmLeafWatermark({ watermark }: { watermark: HeroData['watermark'] }) {
  return (
    <>
      {/* Mobile watermark (< md) */}
      <div
        className="md:hidden absolute left-0 top-0 w-[75vw] max-w-[360px] pointer-events-none select-none"
        aria-hidden="true"
      >
        <Image
          src={watermark.mobile.src}
          alt=""
          width={watermark.mobile.width}
          height={watermark.mobile.height}
          className="w-full h-auto object-contain"
          priority
        />
      </div>

      {/* Tablet watermark (md – lg) */}
      <div
        className="hidden md:block lg:hidden absolute left-0 top-0 w-[55vw] max-w-[480px] pointer-events-none select-none"
        aria-hidden="true"
      >
        <Image
          src={watermark.tablet.src}
          alt=""
          width={watermark.tablet.width}
          height={watermark.tablet.height}
          className="w-full h-auto object-contain"
          priority
        />
      </div>

      {/* Desktop watermark (lg+) */}
      <div
        className="hidden lg:block absolute left-0 top-0 w-[45vw] max-w-[700px] pointer-events-none select-none"
        aria-hidden="true"
      >
        <Image
          src={watermark.desktop.src}
          alt=""
          width={watermark.desktop.width}
          height={watermark.desktop.height}
          className="w-full h-auto object-contain"
          priority
        />
      </div>
    </>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface HeroSectionProps {
  data: HeroData
}

export function HeroSection({ data }: HeroSectionProps) {
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 530)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-16 pb-10 sm:py-12 md:py-18 lg:py-20 xl:pt-37 xl:pb-41.25 px-2.5 sm:px-6 md:px-8 xl:px-0"
    >
      {/* Palm leaf watermark */}
      <PalmLeafWatermark watermark={data.watermark} />

      <div className="relative z-10 mx-auto max-w-[1135px]">
        <div className="text-center">

          {/* Eyebrow */}
          <p className="text-yellow-f-9-b-800 font-bold uppercase font-segoe text-base xl:text-3xl mb-1 sm:mb-3.5">
            {data.eyebrow}
          </p>

          {/* Headline */}
          <h1 className="font-bold text-dark-262626 font-segoe mb-7.5 sm:mb-8 md:mb-10 xl:mb-15
            text-4xl sm:text-5xl md:text-6xl xl:text-7.5xl xl:max-[1044px]">
            {data.headline}
            <span
              className="inline-block ml-0.5 w-[3px] sm:w-[4px] md:w-[5px] bg-[#1a1a1a] align-middle
              h-[0.8em] sm:h-[0.85em] transition-opacity duration-100"
              style={{ opacity: showCursor ? 1 : 0 }}
              aria-hidden="true"
            />
          </h1>

          {/* Feature Tags */}
          <div className="
            flex flex-col items-center
            sm:flex-row sm:flex-wrap sm:justify-center gap-x-3.5 gap-y-3.5
            mb-10 md:mb-12 lg:mb-14 xl:mb-15
          ">
            {data.features.map((feature, i) => (
              <span
                key={`${feature}-${i}`}
                className="
                  flex items-center justify-center gap-2 sm:gap-2.5
                  bg-white
                  rounded-full
                  pl-5 pr-10 py-3 lg:py-3.5
                  text-base md:text-lg
                  text-dark-262626 font-semibold font-segoe
                  w-auto
                "
              >
                <CheckCircleIcon />
                {feature}
              </span>
            ))}
          </div>

          {/* CTA Button */}
          <a
            href={data.cta.href}
            className="
              inline-flex items-center justify-between
              bg-yellow-f-9-b-800 hover:bg-[#e6b800] active:bg-[#d4a800]
              text-dark-262626 font-bold
              rounded-full
              px-9.5 py-4 md:px-12.5 md:py-5.5
              text-lg xl:text-2xl
              shadow-md hover:shadow-lg
              transition-all duration-200
              w-[335px] h-[60px] xl:w-[350px] xl:h-[78px]
            "
          >
            {data.cta.label}
            <ArrowRight
              className="w-6 h-6 xl:w-7.5 xl:h-7.5"
              strokeWidth={2.5}
            />
          </a>

        </div>
      </div>
    </section>
  )
}
