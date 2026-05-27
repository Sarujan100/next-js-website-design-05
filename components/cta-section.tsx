import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

type CTAData = {
  heading: string
  cta: { label: string }
  features: string[]
  checkIcon: { src: string; width: number; height: number }
  images: {
    desktop: { src: string; alt?: string; width?: number; height?: number }
    mobile?: { src?: string; alt?: string; width?: number; height?: number }
  }
  background: { src: string; width: number; height: number }
}

export function CTASection({ data }: { data: CTAData }) {
  return (
    <section className="relative z-0 px-2.5 sm:px-4 lg:px-8 xl:px-27.5 pb-10 sm:pb-12 md:pb-18 lg:pb-20 xl:pb-45">

      {/* Vector — right side background, tablet + desktop only */}
      <div
        className="hidden sm:block absolute right-0 top-170 -translate-y-1/2 z-[-1] pointer-events-none"
        aria-hidden="true"
      >
        <Image
          src={data.background.src}
          alt=""
          width={data.background.width}
          height={data.background.height}
          className="w-[220px] sm:w-[300px] md:w-[400px] lg:w-[560px] xl:w-[1060px] h-auto object-contain"
        />
      </div>

      {/* White card */}
      <div className="relative z-10 bg-white rounded-[50px] xl:rounded-[100px] overflow-hidden">

        {/* ── MOBILE (< sm) ─────────────────────────────── */}
        <div className="sm:hidden flex flex-col items-center">

          {/* Illustration */}
          <div className="w-full flex justify-center pt-5">
            <Image
              src={data.images.mobile?.src || data.images.desktop.src || ''}
              alt={data.images.mobile?.alt || data.images.desktop.alt || ''}
              width={data.images.mobile?.width || data.images.desktop.width || 350}
              height={data.images.mobile?.height || data.images.desktop.height || 350}
              className="w-full max-w-[350px] h-auto object-contain"
            />
          </div>

          {/* Heading + pills + CTA */}
          <div className="flex flex-col items-center px-5 pb-5.5">
            <h2 className="text-4xl font-bold font-segoe text-dark-262626 text-center mb-7.5">
              {data.heading}
            </h2>

            {/* Feature pills — centred, stacked */}
            <div className="flex flex-col items-center gap-3.5 mb-10 w-full px-2">
              {data.features.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1.5 bg-white-fffaeb rounded-full pl-4 pr-8 py-3 w-fit"
                >
                  <Image
                    src={data.checkIcon.src}
                    alt=""
                    width={data.checkIcon.width}
                    height={data.checkIcon.height}
                    className="flex-shrink-0"
                  />
                  <span className="text-dark-262626 text-base font-segoe font-semibold">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA — dark, full width */}
            <button className="bg-dark-262626 hover:bg-black text-white text-lg font-bold font-segoe rounded-full px-9.5 py-4 inline-flex items-center justify-between transition-colors group w-full h-[60px]">
              <span>{data.cta.label}</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform w-5.75 h-5.75" />
            </button>
          </div>
        </div>

        {/* ── TABLET + DESKTOP (≥ sm) ───────────────────── */}
        <div className="hidden sm:flex items-center gap-6 md:gap-10 lg:gap-14 xl:gap-27.5 px-8 sm:px-6 md:px-6 lg:px-10 py-10 sm:py-12 md:py-10 lg:py-20 xl:pl-0 xl:py-0 xl:px-0 xl:justify-between">

          {/* Left: text content */}
          <div className="flex-1 min-w-0 xl:min-w-[630px] xl:pl-36.25 xl:py-29.5">
            <h2 className="
              font-bold font-segoe text-dark-262626 mb-4 lg:mb-6 xl:mb-15
              text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5.5xl
            ">
              {data.heading}
            </h2>

            {/* Feature pills — flex-wrap so shorter ones sit side by side */}
            <div className="flex flex-wrap gap-2.5 lg:gap-3 mb-8 sm:mb-5 lg:mb-10 xl:mb-15">
              {data.features.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 bg-white-fffaeb rounded-full px-3 md:px-4 py-2 md:py-2.5"
                >
                  <Image
                    src={data.checkIcon.src}
                    alt=""
                    width={data.checkIcon.width}
                    height={data.checkIcon.height}
                    className="flex-shrink-0 sm:w-4 sm:h-4 md:w-5 md:h-5"
                  />
                  <span className="text-dark-262626 font-segoe text-xs sm:text-xs md:text-sm lg:text-sm xl:text-base whitespace-nowrap">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA — yellow */}
            <button className="bg-yellow-f-9-b-800 hover:brightness-95 text-dark-262626 font-bold font-segoe rounded-full inline-flex items-center justify-between gap-4 md:gap-6 transition-all group
              px-7 py-3 sm:px-6 sm:py-3 md:px-10 md:py-4 xl:px-12 xl:py-5
              text-lg sm:text-base md:text-lg xl:text-2xl sm:w-[220px] md:w-[280px] lg:w-[335px] sm:h-[48px] md:h-[54px] lg:h-[60px] xl:w-[350px] xl:h-[78px]
            ">
              <span>{data.cta.label}</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>

          {/* Right: illustration */}
          <div className="flex-shrink-0 flex justify-center items-center xl:pr-30">
            <Image
              src={data.images.desktop.src || data.images.mobile?.src || ''}
              alt={data.images.desktop.alt || data.images.mobile?.alt || ''}
              width={data.images.desktop.width || data.images.mobile?.width || 714}
              height={data.images.desktop.height || data.images.mobile?.height || 714}
              className="
                w-[200px] h-auto
                sm:w-[240px]
                md:w-[300px]
                lg:w-[380px]
                xl:w-[714px]
                object-contain
              "
            />
          </div>

        </div>
      </div>

    </section>
  )
}
