import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Heart, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react'
import { FOOTER_QUICK_LINKS, LEGAL_LINKS, SITE } from '../config/site'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="border-t-4 border-[#C49337] bg-[#0F2944] text-white">
      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Mission */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-4">
              <div className="shrink-0 overflow-hidden rounded-sm bg-white p-1.5 shadow-sm">
                <img
                  src="/images/logo-footer.png"
                  alt="Halo Angels Children's Services"
                  className="h-16 w-16 object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold leading-snug text-white">
                  {SITE.name}
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E5C17B]">
                  501(c)(3) Nonprofit · Michigan
                </p>
              </div>
            </div>

            <p className="font-serif text-base italic text-white/90">{SITE.tagline}</p>

            <p className="text-sm leading-relaxed text-white/75">
              {SITE.disclosures.taxExempt}
            </p>

            <div className="space-y-2 pt-1 text-sm text-white/85">
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-[#E5C17B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E5C17B]" aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#E5C17B]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E5C17B]" aria-hidden="true" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#E5C17B]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/80 transition-colors hover:text-white hover:underline hover:decoration-[#C49337] hover:underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/youth-portal"
                  className="text-white/80 transition-colors hover:text-white hover:underline hover:decoration-[#C49337] hover:underline-offset-4"
                >
                  Youth Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: County Locations */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#E5C17B]">
              Locations
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-white/80">
              {SITE.offices.map((office) => (
                <li key={office.county} className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#19A9A7]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">{office.county}</p>
                    <p className="leading-snug text-white/75">
                      {office.address}
                      <br />
                      {office.cityStateZip}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Stay Informed + Donate */}
          <div className="space-y-5 lg:col-span-3">
            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#E5C17B]">
                Stay Informed
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Receive updates on youth enrichment programs, community partnerships, and ways to
                support foster youth in Michigan.
              </p>

              {subscribed ? (
                <div className="mt-4 flex items-start gap-2 rounded-sm border border-[#19A9A7]/50 bg-[#148F8D]/20 p-3 text-xs text-white">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5DE2E0]" />
                  <span>
                    Thank you for subscribing. We&apos;ll keep you updated on HACS programs and
                    community impact.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email"
                    className="w-full rounded-l-sm border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-[#E5C17B] focus:bg-white/15 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex items-center justify-center rounded-r-sm bg-[#148F8D] px-4 py-2.5 text-white transition-colors hover:bg-[#19A9A7]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            <div className="rounded-sm border border-white/15 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E5C17B]">
                Support Michigan Foster Youth
              </p>
              <p className="mt-1 text-xs leading-relaxed text-white/75">
                Make a secure online contribution via Stripe to fund arts, trades, and mentorship.
              </p>
              <Link
                to="/donate"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C49337] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#AE7F28]"
              >
                <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Donate Online</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mandated Reporter & Licensing Strip */}
        <div className="mt-12 flex flex-col gap-3 rounded-sm border border-white/15 bg-[#0C2137] px-5 py-4 text-xs text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5 sm:items-center">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C17B] sm:mt-0" aria-hidden="true" />
            <p>
              <strong className="text-white">Mandated Reporting (24/7):</strong> To report suspected
              child abuse or neglect in Michigan, call Centralized Intake at{' '}
              <a
                href={SITE.mandatedHotlineHref}
                className="font-semibold text-[#E5C17B] underline underline-offset-2 hover:text-white"
              >
                {SITE.mandatedHotlineDisplay}
              </a>
              .
            </p>
          </div>
          <span className="shrink-0 text-white/65">MDHHS-Licensed Child-Placing Agency</span>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#0B1E33]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-5 text-xs text-white/70 sm:flex-row sm:px-6 lg:px-8">
          <p>{SITE.copyright}</p>
          <nav aria-label="Legal Links" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="transition-colors hover:text-[#E5C17B]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
