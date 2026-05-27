interface FooterProps {
  data: {
    heading: {
      line1: string;
      line2: string;
    };
    cta: {
      label: string;
      href: string;
    };
    copyright: string;
    links: {
      label: string;
      href: string;
    }[];
  };
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="px-2.5 sm:px-4 pb-10 sm:pb-10 pt-0 lg:px-8 xl:px-27.5 xl:pb-25">
      <div className="mx-auto bg-dark-262626 rounded-[50px] sm:rounded-[40px] sm:px-6 sm:py-12 md:px-6 pt-14 pb-9 md:py-10 lg:px-10 xl:px-12.5 xl:py-20">

        {/* Top Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center sm:items-center gap-7.5 sm:gap-0 text-center sm:text-left xl:px-4">

          <h2 className="text-white text-3.5xl sm:text-xl md:text-2xl lg:text-3xl xl:text-5.5xl font-semibold font-segoe px-8 sm:px-0">
            {data.heading.line1} <br className="hidden sm:block" />
            {data.heading.line2}
          </h2>

          <div className="w-full sm:w-auto flex justify-center px-5 sm:px-0">
            <a
              href={data.cta.href}
              className="inline-flex items-center justify-between bg-yellow-f-9-b-800 sm:bg-white text-dark-262626 font-bold rounded-full hover:opacity-90 transition-opacity w-full max-w-[320px] sm:max-w-none gap-4 md:gap-6 transition-all group font-segoe
              px-9.5 py-4 sm:px-6 sm:py-3 md:px-10 md:py-4 xl:px-12 xl:py-5
              text-lg sm:text-base md:text-lg xl:text-2xl h-[60px] sm:w-[220px] md:w-[280px] lg:w-[335px] sm:h-[48px] md:h-[54px] lg:h-[60px] xl:w-[350px] xl:h-[78px]"
            >
              {data.cta.label}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
          </div>

        </div>

        {/* Divider */}
        <div className="h-px bg-white-12-ffffff my-10 sm:mt-12 sm:mb-4 mx-4 xl:mt-22.5 xl:mb-12.5 sm:mx-0"></div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-1.75 text-white text-base sm:text-xs xl:text-xl font-segoe xl:px-4">
          <p>{data.copyright}</p>
          <div className="flex items-center gap-1">
            {data.links.map((link, idx) => (
              <a key={idx} href={link.href} className="hover:text-white transition-colors sm:underline underline-offset-4 decoration-white/40">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
