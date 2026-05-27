'use client'

import React, { useEffect, useState } from 'react'
import { Formik, Form } from 'formik'
import { toast } from 'react-toastify'
import {
  Settings,
  Layout,
  Layers,
  Image as ImageIcon,
  HelpCircle,
  Link as LinkIcon,
  MessageSquare,
  Sparkles,
  Save,
  Globe,
  ExternalLink,
  ChevronRight,
  Eye,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'
import HeaderTab from './dashboard/HeaderTab';
import HeroTab from './dashboard/HeroTab';
import FeatureCardTab from './dashboard/FeatureCardTab';
import GridCardTab from './dashboard/GridCardTab';
import TestimonialTab from './dashboard/TestimonialTab';
import CtaSectionTab from './dashboard/CtaSectionTab';
import FaqSectionTab from './dashboard/FaqSectionTab';
import FooterTab from './dashboard/FooterTab';

import { useDispatch, useSelector } from 'react-redux';
import { getHeader, upsertHeader } from '@/Redux/Features/headerSlice';
import { getHero, upsertHero } from '@/Redux/Features/heroSlice';
import { getFeatureCards, upsertFeatureCard } from '@/Redux/Features/featureCardSlice';
import { getGridCards, upsertGridCard } from '@/Redux/Features/gridCardSlice';
import { getTestimonials, upsertTestimonial } from '@/Redux/Features/testimonialSlice';
import { getCTAs, upsertCTA } from '@/Redux/Features/ctaSlice';
import { getFAQs, upsertFAQ } from '@/Redux/Features/faqSlice';
import { getFooters, upsertFooter } from '@/Redux/Features/footerSlice';

// ─── TABS DEFINITION ──────────────────────────────────────────────────────────

type TabID =
  | 'header'
  | 'hero'
  | 'featureCard'
  | 'gridCard'
  | 'testimonialSection'
  | 'ctaSection'
  | 'faqSection'
  | 'footer'

interface TabItem {
  id: TabID
  label: string
  icon: React.ElementType
  description: string
}

const TABS: TabItem[] = [
  { id: 'header', label: 'Header & Logo', icon: Globe, description: 'Manage site branding, logo dimensions, and language translations.' },
  { id: 'hero', label: 'Hero Banner', icon: Sparkles, description: 'Customize the main title, eyebrow text, feature tags, and call-to-actions.' },
  { id: 'featureCard', label: 'Feature Banner', icon: Layers, description: 'Adjust the spotlight illustration, header text, and button link.' },
  { id: 'gridCard', label: 'Grid Services', icon: Layout, description: 'Configure the 4 main card offerings, icons, numbers, and backgrounds.' },
  { id: 'testimonialSection', label: 'Testimonial', icon: MessageSquare, description: 'Update the user feedback, client portrait image, and navigation tools.' },
  { id: 'ctaSection', label: 'CTA Showcase', icon: ImageBig, description: 'Modify the large illustration, promotional banners, and lists.' },
  { id: 'faqSection', label: 'FAQ Accordion', icon: HelpCircle, description: 'Maintain and add/delete user questions and comprehensive answers.' },
  { id: 'footer', label: 'Footer & Links', icon: LinkIcon, description: 'Update copyrights, bottom disclaimer links, and main closing CTA.' },
]

function ImageBig(props: any) {
  return <ImageIcon {...props} />
}

function clearObjectValues(obj: any): any {
  if (obj === null || obj === undefined) return obj;
  if (typeof obj === 'string') return '';
  if (typeof obj === 'number') return 0;
  if (typeof obj === 'boolean') return false;
  if (Array.isArray(obj)) return [];
  if (typeof obj === 'object') {
    const cleared: any = {};
    for (const key of Object.keys(obj)) {
      if (key === '_id' || key === '__v' || key === 'createdAt' || key === 'updatedAt') {
        // Omit database fields
      } else {
        cleared[key] = clearObjectValues(obj[key]);
      }
    }
    return cleared;
  }
  return obj;
}

// ─── THE CMS DASHBOARD COMPONENT ─────────────────────────────────────────────

export default function CMSDashboard() {
  const [activeTab, setActiveTab] = useState<TabID>('header')
  const [initialValues, setInitialValues] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const isDark = false
  const LOCAL_STORAGE_KEY = 'cms-site-data'

  const dispatch = useDispatch()

  // Selectors
  const headerState = useSelector((state: any) => state.header)
  const heroState = useSelector((state: any) => state.hero)
  const featureCardState = useSelector((state: any) => state.featureCard)
  const gridCardState = useSelector((state: any) => state.gridCard)
  const testimonialState = useSelector((state: any) => state.testimonial)
  const ctaState = useSelector((state: any) => state.cta)
  const faqState = useSelector((state: any) => state.faq)
  const footerState = useSelector((state: any) => state.footer)

  const [seedData, setSeedData] = useState<any>(null)

  // 1. Fetch all layout data from database on mount
  useEffect(() => {
    async function initData() {
      try {
        await Promise.all([
          dispatch(getHeader() as any),
          dispatch(getHero() as any),
          dispatch(getFeatureCards() as any),
          dispatch(getGridCards() as any),
          dispatch(getTestimonials() as any),
          dispatch(getCTAs() as any),
          dispatch(getFAQs() as any),
          dispatch(getFooters() as any),
        ]);
      } catch (err: any) {
        showToast('error', 'Error loading database resources: ' + err.message)
      }
    }
    initData()
  }, [dispatch])

  // 2. Load the JSON seed config as backup fallback data
  useEffect(() => {
    async function loadSeed() {
      try {
        const res = await fetch('/api/site-data')
        if (res.ok) {
          const data = await res.json()
          setSeedData(data)
        } else {
          showToast('error', 'Failed to retrieve site configuration.')
        }
      } catch (err: any) {
        showToast('error', 'Error loading backup seed data: ' + err.message)
      } finally {
        setLoading(false)
      }
    }
    loadSeed()
  }, [])

  // 3. Reactively populate initialValues with MongoDB entries or fallback seeds
  useEffect(() => {
    if (seedData) {
      const getFirstOrEmpty = (list: any[], errorState: any, seedKey: string) => {
        const errMsg = String(errorState || '').toLowerCase();
        // If the database explicitly says the record is not found (empty collection),
        // we ignore the persisted list and initialize with cleared/empty fields.
        if (errMsg.includes('not found')) {
          return clearObjectValues(seedData[seedKey]);
        }
        if (list && list.length > 0) {
          return list[0];
        }
        if (errorState) {
          return seedData[seedKey];
        }
        return clearObjectValues(seedData[seedKey]);
      };

      setInitialValues({
        header: getFirstOrEmpty(headerState.list, headerState.error, 'header'),
        hero: getFirstOrEmpty(heroState.list, heroState.error, 'hero'),
        featureCard: getFirstOrEmpty(featureCardState.list, featureCardState.error, 'featureCard'),
        gridCard: getFirstOrEmpty(gridCardState.list, gridCardState.error, 'gridCard'),
        testimonialSection: getFirstOrEmpty(testimonialState.list, testimonialState.error, 'testimonialSection'),
        ctaSection: getFirstOrEmpty(ctaState.list, ctaState.error, 'ctaSection'),
        faqSection: getFirstOrEmpty(faqState.list, faqState.error, 'faqSection'),
        footer: getFirstOrEmpty(footerState.list, footerState.error, 'footer'),
      });
    }
  }, [
    seedData,
    headerState.list, headerState.error,
    heroState.list, heroState.error,
    featureCardState.list, featureCardState.error,
    gridCardState.list, gridCardState.error,
    testimonialState.list, testimonialState.error,
    ctaState.list, ctaState.error,
    faqState.list, faqState.error,
    footerState.list, footerState.error,
  ]);

  const showToast = (type: 'success' | 'error', message: string) => {
    if (type === 'success') {
      toast.success(message)
    } else {
      toast.error(message)
    }
  }

  // Handle Form Submission — saves to BOTH MongoDB and local data disk copy
  const handleSave = async (values: any) => {
    setSaving(true)
    try {
      const executeUpsert = async (
        sectionKey: string,
        upsertThunk: any,
        getThunk: any,
        stateList: any[]
      ) => {
        const payload = { ...values[sectionKey] };
        const isCreating = !stateList || stateList.length === 0;
        if (isCreating) {
          delete payload._id;
          delete payload.__v;
          delete payload.createdAt;
          delete payload.updatedAt;
        }

        try {
          const result = await dispatch(upsertThunk(payload) as any).unwrap();
          const doc = result?.data || result;
          if (doc && doc._id) {
            values[sectionKey] = doc;
          }
        } catch (err: any) {
          const errMsg = String(err?.message || err || '');
          const isNotFoundError =
            errMsg.includes('not found') ||
            errMsg.includes('missing') ||
            errMsg.includes('ID') ||
            errMsg.includes('400') ||
            errMsg.includes('404') ||
            errMsg.includes('status code 400') ||
            errMsg.includes('status code 404');

          if (payload._id && isNotFoundError) {
            console.warn(`⚠️ ID ${payload._id} not found in MongoDB. Retrying ${sectionKey} save as a brand new creation...`);
            delete payload._id;
            delete payload.__v;
            delete payload.createdAt;
            delete payload.updatedAt;
            const retryResult = await dispatch(upsertThunk(payload) as any).unwrap();
            const doc = retryResult?.data || retryResult;
            if (doc && doc._id) {
              values[sectionKey] = doc;
            }
          } else {
            throw err;
          }
        }
        await dispatch(getThunk() as any);
      };

      // 1. Dispatch upsert thunk for ONLY the active tab section
      switch (activeTab) {
        case 'header':
          await executeUpsert('header', upsertHeader, getHeader, headerState.list);
          break;
        case 'hero':
          await executeUpsert('hero', upsertHero, getHero, heroState.list);
          break;
        case 'featureCard':
          await executeUpsert('featureCard', upsertFeatureCard, getFeatureCards, featureCardState.list);
          break;
        case 'gridCard':
          await executeUpsert('gridCard', upsertGridCard, getGridCards, gridCardState.list);
          break;
        case 'testimonialSection':
          await executeUpsert('testimonialSection', upsertTestimonial, getTestimonials, testimonialState.list);
          break;
        case 'ctaSection':
          await executeUpsert('ctaSection', upsertCTA, getCTAs, ctaState.list);
          break;
        case 'faqSection':
          await executeUpsert('faqSection', upsertFAQ, getFAQs, faqState.list);
          break;
        case 'footer':
          await executeUpsert('footer', upsertFooter, getFooters, footerState.list);
          break;
        default:
          break;
      }

      // 2. Back up all values locally to site-data.json so the backup disk file stays fully unified
      const res = await fetch('/api/site-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        console.warn('⚠️ MongoDB succeeded but failed to update local disk backup file.');
      }

      // 3. Sync local storage for local state triggers
      const json = JSON.stringify(values)
      localStorage.setItem(LOCAL_STORAGE_KEY, json)
      setInitialValues(values)

      // Notify the main page (same tab) that data changed
      window.dispatchEvent(new StorageEvent('storage', { key: LOCAL_STORAGE_KEY, newValue: json }))
    } catch (err: any) {
      showToast('error', 'Database save failed: ' + (err.message || err))
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-200 ${isDark ? 'bg-[#09090b] text-white' : 'bg-[#FFFAEB] text-[#262626]'
        }`}>
        <div className="flex flex-col items-center gap-4">
          <div className={`w-12 h-12 border-4 border-t-transparent rounded-full animate-spin ${isDark ? 'border-yellow-f-9-b-800' : 'border-[#F9B800]'
            }`}></div>
          <p className={`font-medium font-segoe animate-pulse ${isDark ? 'text-zinc-400' : 'text-zinc-600'
            }`}>Loading Premium Site Builder Engine...</p>
        </div>
      </div>
    )
  }

  if (!initialValues) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-6 transition-colors duration-200 ${isDark ? 'bg-[#09090b] text-white' : 'bg-[#FFFAEB] text-[#262626]'
        }`}>
        <div className={`max-w-md w-full border rounded-[24px] p-8 text-center transition-all ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-amber-200/60 shadow-sm'
          }`}>
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold font-segoe mb-2">Configuration Load Failure</h2>
          <p className={`mb-6 font-segoe ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Unable to resolve site data. Please ensure file exists at data/site-data.json.</p>
          <button
            onClick={() => window.location.reload()}
            className={`w-full text-zinc-950 font-bold py-3 rounded-full font-segoe transition-all cursor-pointer ${isDark ? 'bg-yellow-f-9-b-800 hover:bg-[#e6b800]' : 'bg-[#F9B800] hover:bg-[#e6b800]'
              }`}
          >
            Retry Loading
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans selection:bg-yellow-f-9-b-800 selection:text-zinc-950 transition-colors duration-200 ${isDark ? 'bg-[#09090b] text-zinc-100' : 'bg-[#FFFAEB] text-[#262626]'
      }`}>

      {/* Main Header */}
      <header className={`border-b sticky top-0 z-40 px-6 py-4 flex items-center justify-between transition-colors duration-200 ${isDark
        ? 'border-zinc-800/80 bg-[#0c0c0e]/80 backdrop-blur-md'
        : 'border-amber-200/60 bg-[#F5EFE0]/80 backdrop-blur-md'
        }`}>
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all ${isDark
            ? 'bg-gradient-to-tr from-yellow-f-9-b-800 to-amber-400 shadow-yellow-500/10'
            : 'bg-gradient-to-tr from-[#F9B800] to-amber-300 shadow-amber-500/10'
            }`}>
            <Settings className="w-5 h-5 text-zinc-950 animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-segoe flex items-center gap-2">
              Dashboard<span className={`text-xs px-2.5 py-0.5 rounded-full border font-bold uppercase tracking-wider transition-colors ${isDark
                ? 'bg-yellow-f-9-b-800/15 text-yellow-f-9-b-800 border-yellow-f-9-b-800/20'
                : 'bg-[#F9B800]/15 text-[#b28200] border-[#F9B800]/30'
                }`}>Dashboard</span>
            </h1>
            <p className={`text-xs font-segoe transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Empowered Client Layout Content Management Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold font-segoe transition-all shadow-sm group border ${isDark
              ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-800/60'
              : 'bg-white border-amber-200 text-zinc-700 hover:text-zinc-950 hover:bg-amber-100/60'
              }`}
          >
            <Eye className="w-4 h-4 group-hover:scale-105 transition-transform" />
            Live Preview
            <ExternalLink className="w-3.5 h-3.5 opacity-60" />
          </a>
        </div>
      </header>

      {/* Outer Dashboard Content Layout */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-[1920px] mx-auto w-full">

        {/* Sidebar Tabs */}
        <aside className={`w-full lg:w-[320px] border-b lg:border-b-0 lg:border-r p-6 flex flex-col gap-1.5 shrink-0 transition-colors duration-200 lg:sticky lg:top-[73px] lg:h-[calc(100vh-73px)] overflow-y-auto ${isDark
          ? 'border-zinc-800/80 bg-[#0c0c0e]'
          : 'border-amber-200/60 bg-[#F5EFE0]'
          }`}>
          <div className={`mb-4 text-xs font-bold uppercase tracking-wider font-segoe px-3 transition-colors ${isDark ? 'text-zinc-500' : 'text-zinc-500'
            }`}>
            Layout Components
          </div>
          <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-1.5 pb-3 lg:pb-0">
            {TABS.map((tab) => {
              const TabIcon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold font-segoe transition-all whitespace-nowrap lg:whitespace-normal text-left cursor-pointer group ${isActive
                    ? isDark
                      ? 'bg-yellow-f-9-b-800 text-zinc-950 font-bold shadow-lg shadow-yellow-500/10'
                      : 'bg-[#F9B800] text-zinc-950 font-bold shadow-md shadow-amber-500/10'
                    : isDark
                      ? 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-amber-100/60'
                    }`}
                >
                  <TabIcon className={`w-5 h-5 flex-shrink-0 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
                  <span className="flex-1">{tab.label}</span>
                  <ChevronRight className={`w-4 h-4 hidden lg:block opacity-40 transition-transform ${isActive
                    ? 'translate-x-1 opacity-80 text-zinc-950'
                    : 'group-hover:translate-x-0.5'
                    }`} />
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Form Container Area */}
        <main className={`flex-1 lg:overflow-y-visible p-6 md:p-8 flex flex-col justify-between transition-colors duration-200 ${isDark ? 'bg-[#09090b]' : 'bg-[#FFFAEB]'
          }`}>

          <Formik enableReinitialize initialValues={initialValues} validate={validateRequired} onSubmit={handleSave}>
            {({ values, setFieldValue, isSubmitting }) => {
              const activeTabMeta = TABS.find((t) => t.id === activeTab)!
              return (
                <Form className="flex flex-col h-full justify-between gap-8 max-w-5xl">

                  {/* Active Header Title */}
                  <div className={`border-b pb-6 transition-colors ${isDark ? 'border-zinc-800/60' : 'border-amber-200/60'
                    }`}>
                    <h2 className={`text-2xl font-bold font-segoe transition-colors ${isDark ? 'text-white' : 'text-[#262626]'}`}>{activeTabMeta.label} Settings</h2>
                    <p className={`text-sm mt-1 font-segoe transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>{activeTabMeta.description}</p>
                  </div>

                  {/* FORM FIELDS PER TABS */}
                  <div className="space-y-8 flex-1">
                    {activeTab === 'header' && <HeaderTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    {activeTab === 'hero' && <HeroTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    {activeTab === 'featureCard' && <FeatureCardTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    {activeTab === 'gridCard' && <GridCardTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    {activeTab === 'testimonialSection' && <TestimonialTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    {activeTab === 'ctaSection' && <CtaSectionTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    {activeTab === 'faqSection' && <FaqSectionTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                    {activeTab === 'footer' && <FooterTab values={values} setFieldValue={setFieldValue} isDark={isDark} />}
                  </div>
                  {/* Dashboard Save Panel Banner */}
                  <div className={`border-t pt-6 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 p-6 rounded-3xl border transition-all ${isDark ? 'border-zinc-800/80 bg-[#0a0a0c] border-zinc-800/40' : 'border-amber-200/60 bg-[#FAF5E6] border-amber-200/40 shadow-sm'
                    }`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all ${isDark ? 'bg-yellow-f-9-b-800/15 border-yellow-f-9-b-800/20 text-yellow-f-9-b-800' : 'bg-[#F9B800]/15 border-[#F9B800]/30 text-[#b28200]'
                        }`}>
                        <Save className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className={`text-sm font-bold font-segoe transition-colors ${isDark ? 'text-white' : 'text-[#262626]'}`}>Pending Changes Unsaved</h4>
                        <p className={`text-xs font-segoe transition-colors ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>Make sure you hit Save Changes to publish edits to your live website.</p>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={saving || isSubmitting}
                      className={`w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 text-zinc-950 font-bold rounded-full font-segoe hover:shadow-lg transition-all duration-200 cursor-pointer disabled:text-zinc-500 disabled:cursor-not-allowed text-base ${isDark
                        ? 'bg-yellow-f-9-b-800 hover:bg-[#e6b800] disabled:bg-zinc-800 hover:shadow-yellow-500/10'
                        : 'bg-[#F9B800] hover:bg-[#e6b800] disabled:bg-amber-100 hover:shadow-amber-500/10'
                        }`}
                    >
                      {saving ? (
                        <>
                          <div className="w-5 h-5 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin"></div>
                          <span>Publishing changes...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-5 h-5" />
                          <span>Save Changes</span>
                        </>
                      )}
                    </button>
                  </div>

                </Form>
              )
            }}
          </Formik>
        </main>
      </div>
    </div>
  )
}

// ─── VALIDATION HELPER ───────────────────────────────────────────────────────

function validateRequired(values: any): any {
  const errors: any = {}

  function walk(obj: any, errs: any) {
    if (!obj || typeof obj !== 'object') return

    for (const key of Object.keys(obj)) {
      const val = obj[key]
      if (val === null || val === undefined || val === '') {
        errs[key] = 'This field is required'
      } else if (Array.isArray(val)) {
        const arrErrs: any[] = []
        let hasError = false
        val.forEach((item, index) => {
          if (typeof item === 'object') {
            const itemErrs = {}
            walk(item, itemErrs)
            if (Object.keys(itemErrs).length > 0) {
              arrErrs[index] = itemErrs
              hasError = true
            }
          } else if (item === null || item === undefined || item === '') {
            arrErrs[index] = 'This field is required'
            hasError = true
          }
        })
        if (hasError) {
          errs[key] = arrErrs
        }
      } else if (typeof val === 'object') {
        const subErrs = {}
        walk(val, subErrs)
        if (Object.keys(subErrs).length > 0) {
          errs[key] = subErrs
        }
      }
    }
  }

  walk(values, errors)
  return errors
}
