import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { SeoHead } from '../components/SeoHead'
import { CLASSIC_EASE, TextReveal } from '../components/MotionPrimitives'
import { SITE } from '../config/site'

type TabId = 'terms' | 'privacy' | 'nondiscrimination' | 'accessibility' | 'charity'

const TABS: { id: TabId; label: string }[] = [
  { id: 'terms', label: 'Terms of Use' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'nondiscrimination', label: 'Nondiscrimination Statement' },
  { id: 'accessibility', label: 'Accessibility Statement' },
  { id: 'charity', label: 'Charity Registration' },
]

export function PoliciesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramTab = searchParams.get('tab') as TabId | null
  const [activeTab, setActiveTab] = useState<TabId>(
    paramTab && TABS.some((t) => t.id === paramTab) ? paramTab : 'terms',
  )

  useEffect(() => {
    if (paramTab && TABS.some((t) => t.id === paramTab)) {
      setActiveTab(paramTab)
    }
  }, [paramTab])

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab)
    setSearchParams({ tab }, { replace: true })
  }

  return (
    <>
      <SeoHead
        title="Policies & Disclosures"
        description="Legal, privacy, nondiscrimination, WCAG accessibility, and Michigan 501(c)(3) charity registration disclosures for Halo Angels Children's Services."
        path="/privacy-policy"
      />

      {/* Page Hero */}
      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="classic-eyebrow-light">Legal &amp; Compliance</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="Policies & Disclosures"
            className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
            Halo Angels Children&apos;s Services is committed to transparency, accountability, and
            the protection of every person we serve. The notices below govern use of this website
            and our public-facing practices.
          </p>
        </div>
      </section>

      {/* Tabbed Legal Hub */}
      <section className="bg-[#FAF7F2] py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Tab Strip */}
          <div
            role="tablist"
            aria-label="Legal and compliance policies"
            className="flex flex-wrap gap-2 border-b border-[#DDD4C3] pb-4"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`rounded-sm border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    selected
                      ? 'border-[#163A5F] bg-[#163A5F] text-white'
                      : 'border-[#DDD4C3] bg-white text-[#163A5F] hover:border-[#C49337]'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* Active Tab Panel */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: CLASSIC_EASE }}
              className="mt-8 rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-xs sm:p-10"
            >
            {activeTab === 'terms' && (
              <div className="space-y-5 text-sm leading-relaxed text-[#3D4A58]">
                <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">Terms of Use</h2>
                <p>
                  By accessing and using <strong>{SITE.displayDomain}</strong>, you agree to comply
                  with these Terms of Use and all applicable local, state, and federal laws.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">Acceptable Use</h3>
                <p>
                  You agree to use this website solely for lawful informational, volunteer,
                  partnership, career, or charitable giving purposes and not to disrupt or attempt
                  unauthorized access to site systems.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                  Intellectual Property
                </h3>
                <p>
                  All content, branding, logos, photography, and program descriptions on this site
                  are the property of Halo Angels Children&apos;s Services unless otherwise noted and
                  may not be reproduced without prior written permission.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                  No Professional Advice &amp; Child Safety Reporting
                </h3>
                <p>
                  Information published on this website is provided for general informational
                  purposes and does not constitute legal, medical, or clinical advice. To report
                  suspected child abuse or neglect in Michigan, call the 24/7 Michigan Centralized
                  Intake hotline at{' '}
                  <a
                    href={SITE.mandatedHotlineHref}
                    className="font-semibold text-[#163A5F] underline"
                  >
                    {SITE.mandatedHotlineDisplay}
                  </a>
                  .
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                  Third-Party Links, Liability &amp; Updates
                </h3>
                <p>
                  This website may link to external services (such as Stripe for secure online
                  donations). HACS is not responsible for the content or practices of third-party
                  websites. This site is provided &ldquo;as is&rdquo; without warranties of any
                  kind, and HACS may update these Terms of Use periodically.
                </p>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-5 text-sm leading-relaxed text-[#3D4A58]">
                <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">Privacy Policy</h2>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                  Information We Collect
                </h3>
                <p>
                  When you submit an inquiry or subscribe to updates, we collect only the
                  information you voluntarily provide (such as your name, email address, and message
                  content). Online donation payments are processed securely through our payment
                  provider (Stripe); HACS does not store credit card numbers on this website.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                  How We Use Information &amp; Cookies
                </h3>
                <p>
                  We use submitted information strictly to respond to your inquiries, coordinate
                  volunteering or partnerships, and share requested program updates. We never sell
                  your personal data. Basic analytics and functional cookies may be used to maintain
                  website performance and accessibility.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                  Child &amp; Family Privacy
                </h3>
                <p>
                  HACS operates in alignment with MiSACWIS and HIPAA-aligned confidentiality
                  frameworks. No personally identifying information about children or youth in care
                  is published on this public website.
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                  Data Security, Your Rights &amp; Contact
                </h3>
                <p>
                  This website uses HTTPS/TLS encryption in transit. To request access, correction,
                  or deletion of contact information you submitted, email{' '}
                  <a href={`mailto:${SITE.email}`} className="font-semibold text-[#163A5F] underline">
                    {SITE.email}
                  </a>{' '}
                  (Metro Detroit, Michigan).
                </p>
              </div>
            )}

            {activeTab === 'nondiscrimination' && (
              <div className="space-y-5 text-sm leading-relaxed text-[#3D4A58]">
                <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">
                  Nondiscrimination Statement
                </h2>
                <p>
                  Halo Angels Children&apos;s Services does not discriminate in its programs,
                  services, volunteer opportunities, or employment on the basis of race, color,
                  national origin, ancestry, religion, sex, gender identity or expression, sexual
                  orientation, age, disability, marital status, veteran status, or any other
                  characteristic protected by federal, state, or local law.
                </p>
                <p>
                  Our policies align with Title VI of the Civil Rights Act, the Americans with
                  Disabilities Act (ADA), Section 504 of the Rehabilitation Act, and the Age
                  Discrimination Act.
                </p>
                <p>
                  To submit a grievance or request accessible formats and language assistance,
                  please contact{' '}
                  <a href={`mailto:${SITE.email}`} className="font-semibold text-[#163A5F] underline">
                    {SITE.email}
                  </a>
                  .
                </p>
              </div>
            )}

            {activeTab === 'accessibility' && (
              <div className="space-y-5 text-sm leading-relaxed text-[#3D4A58]">
                <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">
                  Accessibility Statement
                </h2>
                <p>
                  Halo Angels Children&apos;s Services is committed to ensuring digital
                  accessibility for all visitors, including people with disabilities. We strive to
                  conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards
                  and maintain compatibility with screen readers, keyboard navigation, and assistive
                  technologies.
                </p>
                <p>
                  While we work continuously to keep all pages accessible, some third-party embedded
                  or linked services may operate outside our direct control. If you encounter an
                  accessibility barrier or need an accommodation, please reach out at{' '}
                  <a href={`mailto:${SITE.email}`} className="font-semibold text-[#163A5F] underline">
                    {SITE.email}
                  </a>{' '}
                  or{' '}
                  <a href={SITE.phoneHref} className="font-semibold text-[#163A5F] underline">
                    {SITE.phoneDisplay}
                  </a>
                  .
                </p>
              </div>
            )}

            {activeTab === 'charity' && (
              <div className="space-y-5 text-sm leading-relaxed text-[#3D4A58]">
                <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">
                  State Charity Registration Disclosures
                </h2>
                <p>{SITE.disclosures.taxExempt}</p>
                <p>
                  A copy of our IRS determination letter, most recent IRS Form 990, annual report,
                  and financial statements are available upon request by emailing{' '}
                  <a href={`mailto:${SITE.email}`} className="font-semibold text-[#163A5F] underline">
                    {SITE.email}
                  </a>
                  .
                </p>
                <p>{SITE.disclosures.mdhhs}</p>
                <div className="rounded-sm border border-[#E5DCCB] bg-[#FAF7F2] p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#163A5F]">
                    Michigan Attorney General Disclosure
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#3D4A58]">
                    {SITE.disclosures.miAg}
                  </p>
                </div>
              </div>
            )}
            </motion.article>
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
