import Image from 'next/image'

type TestimonialData = {
  heading: string
  paragraph: string
  author: string
  profileImage: {
    desktop: { src: string; alt?: string; width?: number; height?: number }
    mobile?: { src?: string; alt?: string; width?: number; height?: number }
  }
  arrows: {
    prev: { src: string; alt: string }
    next: { src: string; alt: string }
  }
  background: { src: string; width: number; height: number }
}

export function TestimonialSection({ data }: { data: TestimonialData }) {
  return (
    <section className="relative z-0 overflow-visible px-2.5 sm:px-4 lg:px-8 xl:px-27.5 pb-10 sm:pb-12 md:pb-18 lg:pb-20 xl:pb-37.5">

      {/* Vector decorative background — tablet + desktop only */}
      <div className="hidden sm:block absolute left-0 -bottom-35 z-[-1] pointer-events-none" aria-hidden="true">
        <Image
          src={data.background.src}
          alt=""
          width={data.background.width}
          height={data.background.height}
          className="w-[250px] sm:w-[350px] md:w-[450px] lg:w-[600px] xl:w-[902px] h-auto object-contain"
        />
      </div>

      {/* White card container */}
      <div className="relative z-10 bg-white rounded-[50px] xl:rounded-[100px] overflow-hidden">

        {/* ── MOBILE (< sm) ─────────────────────────────────── */}
        <div className="sm:hidden flex flex-col items-center px-8.5 py-10">
          {/* Profile image — mobile */}
          <div className="w-[272px] h-[272px] rounded-full overflow-hidden flex-shrink-0 mb-6">
            <Image
              src={data.profileImage.desktop?.src || data.profileImage.mobile?.src || ''}
              alt={data.profileImage.desktop?.alt || data.profileImage.mobile?.alt || ''}
              width={data.profileImage.desktop?.width || data.profileImage.mobile?.width || 272}
              height={data.profileImage.desktop?.height || data.profileImage.mobile?.height || 272}
              className="w-full h-full object-cover object-center"
            />
          </div>

          <h2 className="text-3xl font-bold font-segoe text-dark-262626 text-center mb-5">
            {data.heading}
          </h2>

          <p className="text-base font-segoe text-dark-262626 text-center mb-5">
            {data.paragraph}
          </p>

          <p className="text-2xl font-bold font-segoe text-dark-262626 text-center mb-7.5">
            {data.author}
          </p>

          {/* Arrows */}
          <div className="flex items-center gap-10">
            <button aria-label="Previous testimonial" className="hover:opacity-70 transition-opacity">
              <Image src={data.arrows.prev.src} alt={data.arrows.prev.alt} width={40} height={16} className="object-contain" />
            </button>
            <button aria-label="Next testimonial" className="hover:opacity-70 transition-opacity">
              <Image src={data.arrows.next.src} alt={data.arrows.next.alt} width={40} height={16} className="object-contain" />
            </button>
          </div>
        </div>

        {/* ── TABLET + DESKTOP (≥ sm) ────────────────────────── */}
        <div className="hidden sm:flex items-center gap-8 md:gap-12 lg:gap-16 xl:gap-18 px-8 sm:px-6 md:px-6 lg:px-10 xl:px-40 py-10 sm:py-12 md:py-16 lg:py-20 xl:py-25">

          {/* Profile image — desktop */}
          <div className="
            flex-shrink-0 rounded-full overflow-hidden
            w-[170px] h-[170px]
            sm:w-[200px] sm:h-[200px]
            md:w-[240px] md:h-[240px]
            lg:w-[290px] lg:h-[290px]
            xl:w-[472px] xl:h-[472px]
          ">
            <Image
              src={data.profileImage.desktop?.src || ''}
              alt={data.profileImage.desktop?.alt || ''}
              width={data.profileImage.desktop?.width || 472}
              height={data.profileImage.desktop?.height || 472}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Text content */}
          <div className="flex-1 min-w-0">
            <h2 className="
              font-bold font-segoe text-dark-262626 mb-3 xl:mb-10
              text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5.5xl
            ">
              {data.heading}
            </h2>

            <p className="
              text-dark-262626 mb-4 xl:mb-5 font-segoe
              text-xs sm:text-sm md:text-base lg:text-lg xl:text-3xl
              max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-4xl
            ">
              {data.paragraph}
            </p>

            <p className="font-bold font-segoe text-dark-262626 text-sm md:text-base lg:text-lg xl:text-2xl mb-4 md:mb-5 xl:mb-10">
              {data.author}
            </p>

            {/* Navigation arrows */}
            <div className="flex items-center gap-4 md:gap-5 xl:gap-10">
              <button aria-label="Previous testimonial" className="hover:opacity-70 transition-opacity">
                <Image
                  src={data.arrows.prev.src}
                  alt={data.arrows.prev.alt}
                  width={40}
                  height={16}
                  className="object-contain sm:w-8 sm:h-5 md:w-10 md:h-6 lg:w-11 lg:h-6"
                />
              </button>
              <button aria-label="Next testimonial" className="hover:opacity-70 transition-opacity">
                <Image
                  src={data.arrows.next.src}
                  alt={data.arrows.next.alt}
                  width={40}
                  height={16}
                  className="object-contain sm:w-8 sm:h-5 md:w-10 md:h-6 lg:w-11 lg:h-6"
                />
              </button>
            </div>
          </div>

        </div>
      </div>

    </section>
  )
}
