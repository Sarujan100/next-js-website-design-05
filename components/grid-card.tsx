import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

type CardIcon = {
  src: string
  alt?: string
  width?: number
  height?: number
}

type CardItem = {
  number: number
  title?: string
  subtitle?: string
  description?: string
  bg?: string
  icon?: CardIcon
}

type GridCardData = {
  heading: string
  paragraph: string
  cta: { label: string }
  cards?: CardItem[]
}

function Card({ card }: { card: CardItem }) {
  if (!card) return null
  const isYellow = card.bg === 'yellow'
  return (
    <div className={`
      ${isYellow ? 'bg-yellow-f-9-b-800' : 'bg-white'} rounded-[60px] sm:rounded-[24px] xl:rounded-[60px]
      pt-11.5 px-11.5 pb-13 md:pt-4 md:px-4 md:pb-4 sm:p-2 md:p-5 lg:p-6 xl:pt-12.5 xl:px-12.5 xl:pb-14
      w-[324px] h-auto mx-auto
      sm:w-[150px] sm:h-[195px] sm:mx-0
      md:w-[150px] md:h-[220px]
      lg:w-[200px] lg:h-[250px]
      xl:w-[350px] xl:h-[400px]
      flex flex-col overflow-hidden
    `}>
      <div className="mb-10 sm:mb-4 md:mb-8">
        {card.icon?.src ? (
          <Image
            src={card.icon.src}
            alt={card.icon.alt || ''}
            width={card.icon.width || 50}
            height={card.icon.height || 50}
            className="w-13.75 h-13.75 object-contain"
          />
        ) : (
          <div className="w-13.75 h-13.75 bg-zinc-200/10 rounded-lg flex items-center justify-center border border-dashed border-zinc-300/30" />
        )}
      </div>
      <div className={`text-6.5xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-7xl font-bold font-segoe text-dark-262626 mb-2.5 sm:mb-1 md:mb-2 xl:mb-3`}>
        {card.number || 0}<span className={isYellow ? 'text-white' : 'text-yellow-f-9-b-800'}>.</span>
      </div>
      <h3 className={`text-20.5xl sm:text-xs xl:text-2xl font-bold font-segoe text-dark-262626 mb-4.5`}>{card.title || ''}</h3>
      <p className={`text-lg sm:text-xs xl:text-xl font-semibold text-dark-262626 mb-0.5`}>{card.subtitle || ''}</p>
      <p className={`text-base sm:text-xs1 xl:text-lg text-dark-262626`}>{card.description || ''}</p>
    </div>
  )
}

function TextBlock({
  data,
  mobile,
}: {
  data: GridCardData
  mobile?: boolean
}) {
  return (
    <div className={`flex flex-col ${mobile ? 'justify-center items-center pt-12 px-5' : 'justify-center pt-12 md:pl-4 xl:pl-8 xl:pt-[170px] xl:max-w-[565px]'}`}>
      <p className={`text-yellow-f-9-b-800 text-xl ${mobile ? 'font-normal tracking-[0.4px] text-center' : 'sm:text-sm md:text-base lg:text-xl xl:text-xl font-medium'} font-segoe mb-4 ${mobile ? 'mb-5' : 'md:mb-5'}`}>
        {data.paragraph}
      </p>
      <h2 className={`${mobile ? 'text-4xl text-center mb-7.5' : 'text-4xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5.5xl mb-6 md:mb-8'} font-bold font-segoe text-white`}>
        {data.heading}
      </h2>
      <button className={`bg-white hover:bg-gray-100 text-dark-262626 font-medium font-segoe px-9.5 py-4 sm:px-6 sm:py-3 md:px-8 md:py-4 lg:px-12.5 lg:py-5.5 rounded-full text-lg sm:text-sm md:text-base lg:text-lg xl:text-2xl inline-flex items-center justify-between gap-4 transition-colors group ${mobile ? 'w-full' : 'sm:w-[220px] md:w-[280px] lg:w-[335px]'} h-[60px] sm:h-[48px] md:h-[54px] lg:h-[60px] xl:w-[350px] xl:h-[78px]`}>
        <span>{data.cta.label}</span>
        <ArrowRight className="group-hover:translate-x-1 transition-transform w-6 h-6 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 xl:w-7.5 xl:h-7.5" />
      </button>
    </div>
  )
}

export function GridCard({ data }: { data: GridCardData }) {
  const cards = data.cards || []

  return (
    <section className="relative z-1 pt-0 pb-10 px-2.5 sm:px-4 sm:pb-28 md:pb-36 lg:px-8 lg:pb-42 xl:px-27.5 xl:pb-78.75">
      {/* Dark Rounded Container */}
      <div className="mx-auto bg-dark-262626 rounded-[50px] xl:rounded-[100px] overflow-visible relative z-10 sm:max-h-[388px] md:max-h-[462px] lg:max-h-[542px] xl:max-h-[860px] sm:px-4 sm:py-10 md:px-5 md:py-14 lg:px-10 lg:py-20 xl:pl-31.5 xl:pr-20 xl:py-18">

        {/* Mobile only: text first, then cards stacked */}
        <div className="flex flex-col gap-10 sm:hidden">
          <TextBlock data={data} mobile />

          {/* Cards (Mobile stacked) */}
          <div className="flex flex-col gap-4 mb-4.5">
            {cards.map((card, idx) => (
              <Card key={idx} card={card} />
            ))}
          </div>
        </div>

        {/* Tablet + Desktop: 3-column staggered grid */}
        <div className="hidden sm:flex sm:flex-cols-3 gap-4 md:gap-6 xl:gap-15 items-start">

          {/* Left Column (Even indices: 0, 2, 4...) */}
          <div className="flex flex-col gap-4 md:gap-6 xl:gap-15 pt-0">
            {cards.filter((_, idx) => idx % 2 === 0).map((card, idx) => (
              <Card key={idx} card={card} />
            ))}
          </div>

          {/* Middle Column: shifted down (Odd indices: 1, 3, 5...) */}
          <div className="flex flex-col gap-4 md:gap-6 xl:gap-15 pt-4 md:pt-12 lg:pt-14 xl:pt-19.5">
            {cards.filter((_, idx) => idx % 2 === 1).map((card, idx) => (
              <Card key={idx} card={card} />
            ))}
          </div>

          {/* Right Column: Text block */}
          <TextBlock data={data} />

        </div>
      </div>
    </section>
  )
}
