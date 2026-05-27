'use client'

import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CTASection } from '@/components/cta-section'
import { FAQSection } from '@/components/faq-section'
import { FeatureCard } from '@/components/feature-card'
import { Footer } from '@/components/footer'
import { GridCard } from '@/components/grid-card'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { TestimonialSection } from '@/components/testimonial-section'

// Import fetch thunks
import { getHeader } from '@/Redux/Features/headerSlice'
import { getHero } from '@/Redux/Features/heroSlice'
import { getFeatureCards } from '@/Redux/Features/featureCardSlice'
import { getGridCards } from '@/Redux/Features/gridCardSlice'
import { getTestimonials } from '@/Redux/Features/testimonialSlice'
import { getCTAs } from '@/Redux/Features/ctaSlice'
import { getFAQs } from '@/Redux/Features/faqSlice'
import { getFooters } from '@/Redux/Features/footerSlice'

const LOCAL_STORAGE_KEY = 'cms-site-data'

export default function Home() {
  const dispatch = useDispatch()

  // Redux Selectors
  const headerState = useSelector((state: any) => state.header)
  const heroState = useSelector((state: any) => state.hero)
  const featureCardState = useSelector((state: any) => state.featureCard)
  const gridCardState = useSelector((state: any) => state.gridCard)
  const testimonialState = useSelector((state: any) => state.testimonial)
  const ctaState = useSelector((state: any) => state.cta)
  const faqState = useSelector((state: any) => state.faq)
  const footerState = useSelector((state: any) => state.footer)
  const [seedData, setSeedData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [initialLoadComplete, setInitialLoadComplete] = useState(false)

  // 1. Fetch live MongoDB layout contents on mount
  useEffect(() => {
    dispatch(getHeader() as any)
    dispatch(getHero() as any)
    dispatch(getFeatureCards() as any)
    dispatch(getGridCards() as any)
    dispatch(getTestimonials() as any)
    dispatch(getCTAs() as any)
    dispatch(getFAQs() as any)
    dispatch(getFooters() as any)
  }, [dispatch])

  // 2. Fetch server-side backup seed data as dynamic fallbacks
  useEffect(() => {
    async function loadSeed() {
      try {
        const res = await fetch('/api/site-data')
        if (res.ok) {
          const data = await res.json()
          setSeedData(data)
        }
      } catch (err) {
        console.error('Failed to load local backup seed:', err)
      } finally {
        setLoading(false)
      }
    }
    loadSeed()

    // Listen for storage events (legacy dashboard backup reload)
    function onStorage(e: StorageEvent) {
      if (e.key === LOCAL_STORAGE_KEY && e.newValue) {
        setSeedData(JSON.parse(e.newValue))

        // Re-dispatch all fetches to load the new MongoDB data in real time!
        dispatch(getHeader() as any)
        dispatch(getHero() as any)
        dispatch(getFeatureCards() as any)
        dispatch(getGridCards() as any)
        dispatch(getTestimonials() as any)
        dispatch(getCTAs() as any)
        dispatch(getFAQs() as any)
        dispatch(getFooters() as any)
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [dispatch])

  const isReduxLoading =
    headerState.loading ||
    heroState.loading ||
    featureCardState.loading ||
    gridCardState.loading ||
    testimonialState.loading ||
    ctaState.loading ||
    faqState.loading ||
    footerState.loading

  useEffect(() => {
    if (!loading && seedData && !isReduxLoading) {
      setInitialLoadComplete(true)
    }
  }, [loading, seedData, isReduxLoading])

  if (!initialLoadComplete) {
    return (
      <div className="min-h-screen bg-site flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#F9B800] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // Helper to dynamically resolve database record (No fallback dummy data)
  const getSectionData = (state: any) => {
    const errMsg = String(state.error || '').toLowerCase()
    // If the database explicitly tells us the record is not found, ignore the persisted list.
    if (errMsg.includes('not found')) {
      return null
    }
    // Directly show only what MongoDB has.
    if (state.list && state.list.length > 0) {
      return state.list[0]
    }
    return null
  }

  // Combine live MongoDB records
  const headerData = getSectionData(headerState)
  const heroData = getSectionData(heroState)
  const featureCardData = getSectionData(featureCardState)
  const gridCardData = getSectionData(gridCardState)
  const testimonialData = getSectionData(testimonialState)
  const ctaSectionData = getSectionData(ctaState)
  const faqSectionData = getSectionData(faqState)
  const footerData = getSectionData(footerState)

  return (
    <div className="min-h-screen bg-site mx-auto max-w-[1920px]">
      {headerData && <Header data={headerData} />}
      {heroData && <HeroSection data={heroData} />}
      {featureCardData && <FeatureCard data={featureCardData} />}
      {gridCardData && <GridCard data={gridCardData} />}
      {testimonialData && <TestimonialSection data={testimonialData} />}
      {ctaSectionData && <CTASection data={ctaSectionData} />}
      {faqSectionData && <FAQSection data={faqSectionData} />}
      {footerData && <Footer data={footerData} />}
    </div>
  )
}
