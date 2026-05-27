'use client'

import { useState } from 'react'
import Image from 'next/image'

// ─── Types ────────────────────────────────────────────────────────────────────

interface Language {
  code: string
  label: string
}

interface HeaderData {
  logo: {
    src: string
    alt: string
    href: string
    width: number
    height: number
  }
  languageSelector: {
    flag: {
      src: string
      alt: string
      width: number
      height: number
    }
    arrow: {
      src: string
      width: number
      height: number
    }
    languages: Language[]
  }
}

// ─── Component ────────────────────────────────────────────────────────────────

interface HeaderProps {
  data: HeaderData
}

export function Header({ data }: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false)
  const { logo, languageSelector } = data

  return (
    <header className="bg-site">
      <div className="mx-auto px-2.5 sm:px-6 md:px-8 lg:px-10 xl:px-25 py-3 sm:py-3.5 md:py-4 lg:pb-3.5 xl:pt-10 flex items-center justify-between">

        {/* Logo */}
        <a href={logo.href} className="flex items-center shrink-0" aria-label={logo.alt}>
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            priority
            className="h-[47px] w-[95px] xl:h-auto xl:w-auto object-contain"
          />
        </a>

        {/* Right: Language selector */}
        <div className="flex items-center">
          <div className="relative">
            <button
              id="lang-toggle"
              aria-haspopup="true"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1 sm:gap-1.75 transition-colors duration-150"
            >
              {/* Flag */}
              <Image
                src={languageSelector.flag.src}
                alt={languageSelector.flag.alt}
                width={languageSelector.flag.width}
                height={languageSelector.flag.height}
                className="w-[26px] h-[18px] xl:h-auto xl:w-auto rounded-[2px] shadow-sm object-cover"
              />
              {/* Dropdown arrow */}
              <Image
                src={languageSelector.arrow.src}
                alt=""
                aria-hidden="true"
                width={languageSelector.arrow.width}
                height={languageSelector.arrow.height}
                className={`w-[18px] h-[18px] xl:w-auto xl:h-auto object-contain transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown panel */}
            {langOpen && (
              <div
                className="absolute right-0 mt-2 w-28 sm:w-32 bg-white border border-[#e8e0d0] rounded-lg shadow-lg py-1 z-50"
                role="menu"
              >
                {languageSelector.languages.map((lang) => (
                  <button
                    key={lang.code}
                    role="menuitem"
                    onClick={() => setLangOpen(false)}
                    className="w-full text-left px-3 py-1.5 text-xs sm:text-sm text-[#3d3d3d] hover:bg-[#faf6ee] transition-colors"
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Line breaker */}
      <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-25">
        <hr className="border h-px stroke-divider" />
      </div>

      {/* Click-outside overlay */}
      {langOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setLangOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  )
}
