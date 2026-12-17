import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, Mail, Menu, Phone, ShieldCheck, X } from 'lucide-react'
import { NAV_LINKS, SITE } from '../config/site'
import { CLASSIC_EASE, ScrollProgressRule } from './MotionPrimitives'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5DCCB] bg-[#FCFBF8]/95 backdrop-blur-md">
      {/* Classic Institutional Top Utility Bar */}
      <div className="border-b border-[#1E4772] bg-[#112D4A] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/85">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-3.5 w-3.5 text-[#E5C17B]" aria-hidden="true" />
              Registered 501(c)(3) Nonprofit
            </span>
            <span className="hidden text-white/30 sm:inline" aria-hidden="true">
              |
            </span>
            <span className="hidden text-white/80 sm:inline">
              MDHHS-Licensed Child-Placing Agency · Metro Detroit &amp; Michigan
            </span>
          </div>
          <div className="flex items-center gap-4 text-white/90">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#E5C17B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#E5C17B]" aria-hidden="true" />
              <span>{SITE.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-[#E5C17B] md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#E5C17B]" aria-hidden="true" />
              <span>{SITE.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:rounded"
          aria-label="Halo Angels Children's Services Home"
        >
          <img
            src="/images/logo-header.png"
            alt="Halo Angels Children's Services Logo"
            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-16"
          />
          <div className="hidden xl:block">
            <p className="font-serif text-base font-semibold leading-tight text-[#163A5F]">
              Halo Angels
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5E6B78]">
              Children&apos;s Services
            </p>
          </div>
        </Link>

        {/* Desktop Nav with Shared Gold Underline Indicator */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'text-[#163A5F]' : 'text-[#3D4A58] hover:text-[#163A5F]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="hacs-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-[#C49337]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Primary Donate CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/donate"
              className="inline-flex items-center gap-2 rounded-sm border border-[#B58328] bg-[#C49337] px-4 py-2.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-colors hover:bg-[#AE7F28] sm:px-5"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Donate</span>
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-sm border border-[#DDD4C3] bg-white p-2 text-[#163A5F] transition-colors hover:bg-[#F3EDE2] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Classic Gold-to-Teal Scroll Progress Hairline */}
      <ScrollProgressRule />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: CLASSIC_EASE }}
            className="overflow-hidden border-t border-[#E5DCCB] bg-[#FCFBF8] shadow-lg lg:hidden"
          >
            <div className="px-4 pb-6 pt-3">
              <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#EFE8DA]">
                {NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-3 text-base font-semibold transition-colors ${
                        isActive
                          ? 'text-[#163A5F] underline decoration-[#C49337] underline-offset-4'
                          : 'text-[#3D4A58]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-4 flex flex-col gap-3 border-t border-[#E5DCCB] pt-4">
                <Link
                  to="/donate"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#163A5F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#112D4A]"
                >
                  <Heart className="h-4 w-4 text-[#E5C17B]" aria-hidden="true" />
                  <span>Make a Tax-Deductible Donation</span>
                </Link>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E6B78]">
                  <a href={SITE.phoneHref} className="hover:text-[#163A5F]">
                    {SITE.phoneDisplay}
                  </a>
                  <a href={`mailto:${SITE.email}`} className="hover:text-[#163A5F]">
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
