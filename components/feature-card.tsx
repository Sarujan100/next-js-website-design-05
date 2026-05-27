import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

interface FeatureCardProps {
  data: {
    background: {
      src: string
      alt: string
      width: number
      height: number
    }
    images: {
      mobile?: {
        src?: string
        alt?: string
        width?: number
        height?: number
      }
      desktop: {
        src: string
        alt?: string
        width?: number
        height?: number
      }
    }
    content: {
      headline: string
      subLink: {
        text: string
        href: string
      }
      paragraph: string
      cta: {
        label: string
      }
    }
  }
}

export function FeatureCard({ data }: FeatureCardProps) {
  return (
    <section className="relative z-0 pt-0 pb-10 px-2.5 sm:px-4 sm:pb-12 md:pb-18 lg:px-8 lg:pb-20 xl:px-27.5 xl:pb-37.5">
      {/* Background Vector Image (Desktop/Tablet only) */}
      <div className="hidden sm:block absolute right-0 bottom-22 translate-y-1/2 z-[-1] pointer-events-none">
        <Image
          src={data.background.src}
          alt={data.background.alt}
          width={data.background.width}
          height={data.background.height}
          className="w-[250px] sm:w-[350px] md:w-[450px] lg:w-[600px] xl:w-[882px] h-auto object-contain"
          priority
        />
      </div>

      <div className="mx-auto bg-yellow-f-9-b-800 rounded-[50px] xl:rounded-[100px] overflow-hidden relative z-10">
        <div className="flex flex-col sm:flex-row items-center xl:gap-30">

          {/* Mobile Image (Visible only on mobile/tablet) */}
          <div className="w-full sm:hidden flex justify-center mt-3 -mb-6">
            <Image
              src={data.images.desktop?.src || data.images.mobile?.src || ''}
              alt={data.images.desktop?.alt || data.images.mobile?.alt || ''}
              width={data.images.desktop?.width || data.images.mobile?.width || 350}
              height={data.images.desktop?.height || data.images.mobile?.height || 350}
              className="w-auto max-w-sm h-auto object-contain"
              priority
            />
          </div>

          {/* Text Content */}
          <div className="w-full min-w-0 flex-1 text-center sm:text-left flex flex-col items-center sm:items-start px-5 pb-5 sm:pr-0 sm:py-8 sm:pl-6 md:py-12 md:pl-5 lg:py-15 lg:pl-10 xl:py-37 xl:pl-45.25 ">
            <h2 className="text-4xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5.5xl font-bold font-segoe text-dark-262626 mb-5 sm:mb-4 md:mb-6 lg:mb-8 xl:mb-12.5 max-w-lg">
              {data.content.headline}
            </h2>

            <a href={data.content.subLink.href} className="inline-block text-dark-262626 text-xl sm:text-sm md:text-base lg:text-xl font-segoe font-semibold underline decoration-2 underline-offset-4 hover:text-black transition-colors mb-3 sm:mb-2 md:mb-3 xl:mb-1 w-[314px] sm:w-auto">
              {data.content.subLink.text}
            </a>

            <p className="text-dark-262626 text-xl sm:text-sm md:text-base lg:text-xl tracking-[0.4px] font-segoe font-normal mb-7.5 sm:mb-4 md:mb-6 lg:mb-7.5 xl:mb-11 px-5 sm:px-0">
              {data.content.paragraph}
            </p>

            <button className="bg-dark-262626 hover:bg-black text-white font-medium px-9.5 py-4 sm:px-6 sm:py-3 md:px-8 md:py-4 lg:px-12.5 lg:py-5.5 rounded-full text-lg sm:text-sm md:text-base lg:text-lg xl:text-2xl inline-flex items-center justify-between gap-4 transition-colors group w-full sm:w-[220px] md:w-[280px] lg:w-[335px] h-[60px] sm:h-[48px] md:h-[54px] lg:h-[60px] xl:w-[350px] xl:h-[78px]">
              <span>{data.content.cta.label}</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform w-6 h-6 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 xl:w-7.5 xl:h-7.5" />
            </button>
          </div>

          {/* Desktop Image (Visible only on desktop) */}
          <div className="hidden sm:flex flex-1 justify-center items-center">
            <Image
              src={data.images.desktop?.src || ''}
              alt={data.images.desktop?.alt || ''}
              width={data.images.desktop?.width || 714}
              height={data.images.desktop?.height || 714}
              className="w-auto sm:max-w-[250px] md:max-w-[350px] lg:max-w-[500px] xl:max-w-[714px] h-auto object-contain"
              priority
            />
          </div>

        </div>
      </div>
    </section>
  )
}
