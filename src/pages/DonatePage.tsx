import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  CheckCircle2,
  ExternalLink,
  Heart,
  Info,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { PaymentBadges } from '../components/PaymentBadges'
import { CLASSIC_EASE, PhotoReveal, Reveal, SectionReveal, TextReveal } from '../components/MotionPrimitives'
import { SITE, STRIPE_CONFIG } from '../config/site'

export function DonatePage() {
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time')
  const [selectedAmount, setSelectedAmount] = useState<number>(100)
  const [customAmount, setCustomAmount] = useState<string>('')
  const [fund, setFund] = useState<string>(STRIPE_CONFIG.fundDesignations[0])
  const [showSetupNotice, setShowSetupNotice] = useState(false)

  const activeAmount = customAmount.trim() !== '' ? Number(customAmount) || 0 : selectedAmount
  const activeImpact =
    STRIPE_CONFIG.presetAmounts.find((item) => item.amount === selectedAmount)?.impact ||
    'Directly supports enrichment programs, vocational training, and mentorship for Michigan foster youth.'

  const stripeTargetUrl =
    frequency === 'monthly' ? STRIPE_CONFIG.monthlyPaymentLink : STRIPE_CONFIG.oneTimePaymentLink

  const handleProceedToStripe = (e: React.FormEvent) => {
    e.preventDefault()
    if (stripeTargetUrl) {
      window.open(stripeTargetUrl, '_blank', 'noopener,noreferrer')
    } else {
      setShowSetupNotice(true)
    }
  }

  return (
    <>
      <SeoHead
        title="Donate Online"
        description="Make a secure, tax-deductible 501(c)(3) donation via Stripe to support foster youth enrichment programs at Halo Angels Children's Services in Michigan."
        path="/donate"
      />

      {/* Page Hero */}
      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="classic-eyebrow-light">Support Our Mission</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="Invest in a Young Person's Future."
            className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Every contribution to Halo Angels Children&apos;s Services funds creative arts,
            vocational trades, academic tutoring, life-skills coaching, and community mentorship
            for foster youth across Metro Detroit and Michigan.
          </p>
        </div>
      </section>

      {/* Main Donation Hub */}
      <section className="bg-[#FAF7F2] py-14 lg:py-20">
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Interactive Classic Stripe Donation Card */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleProceedToStripe}
              className="rounded-sm border border-[#DDD4C3] bg-white p-6 shadow-sm sm:p-8 lg:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8DA] pb-5">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#163A5F]">
                    Online Donation
                  </h2>
                  <p className="mt-1 text-sm text-[#5E6B78]">
                    Secure hosted checkout powered by Stripe
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#E6F5F5] px-3 py-1 text-xs font-bold text-[#0F7675]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  501(c)(3) Tax-Deductible
                </span>
              </div>

              {/* Frequency Toggle */}
              <div className="mt-6">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#5E6B78]">
                  Giving Frequency
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFrequency('one-time')}
                    className={`rounded-sm border px-4 py-3 text-sm font-semibold transition-colors ${
                      frequency === 'one-time'
                        ? 'border-[#163A5F] bg-[#163A5F] text-white'
                        : 'border-[#DDD4C3] bg-[#FCFBF8] text-[#163A5F] hover:border-[#C49337]'
                    }`}
                  >
                    One-Time Gift
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('monthly')}
                    className={`rounded-sm border px-4 py-3 text-sm font-semibold transition-colors ${
                      frequency === 'monthly'
                        ? 'border-[#163A5F] bg-[#163A5F] text-white'
                        : 'border-[#DDD4C3] bg-[#FCFBF8] text-[#163A5F] hover:border-[#C49337]'
                    }`}
                  >
                    Monthly Partner
                  </button>
                </div>
              </div>

              {/* Preset Impact Amounts */}
              <div className="mt-6">
                <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#5E6B78]">
                  Select Contribution Amount
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {STRIPE_CONFIG.presetAmounts.map((tier) => {
                    const isSelected = customAmount === '' && selectedAmount === tier.amount
                    return (
                      <button
                        key={tier.amount}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(tier.amount)
                          setCustomAmount('')
                        }}
                        className={`rounded-sm border py-3 font-serif text-xl font-semibold transition-colors ${
                          isSelected
                            ? 'border-[#C49337] bg-[#F8F0DF] text-[#163A5F] ring-1 ring-[#C49337]'
                            : 'border-[#DDD4C3] bg-white text-[#163A5F] hover:border-[#C49337]'
                        }`}
                      >
                        {tier.label}
                      </button>
                    )
                  })}
                </div>

                {/* Custom Amount Input */}
                <div className="mt-3">
                  <label htmlFor="custom-donation-amount" className="sr-only">
                    Custom donation amount in USD
                  </label>
                  <div className="relative">
                    <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 font-serif text-lg font-semibold text-[#5E6B78]">
                      $
                    </span>
                    <input
                      id="custom-donation-amount"
                      type="number"
                      min="1"
                      step="1"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      placeholder="Enter custom amount (USD)"
                      className="w-full rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] py-3 pl-9 pr-4 text-sm text-[#1B2430] placeholder:text-[#7D8791] focus:border-[#163A5F] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Impact Preview */}
                <div className="mt-4 flex items-start gap-2.5 rounded-sm border border-[#E5DCCB] bg-[#FAF7F2] p-4 text-sm text-[#2C3947]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#148F8D]" aria-hidden="true" />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={activeImpact}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: CLASSIC_EASE }}
                    >
                      <strong className="text-[#163A5F]">Your Impact:</strong> {activeImpact}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>

              {/* Fund Designation */}
              <div className="mt-6">
                <label
                  htmlFor="donation-fund"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[#5E6B78]"
                >
                  Designate Your Gift (Optional)
                </label>
                <select
                  id="donation-fund"
                  value={fund}
                  onChange={(e) => setFund(e.target.value)}
                  className="mt-2 w-full rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] px-4 py-3 text-sm text-[#1B2430] focus:border-[#163A5F] focus:bg-white focus:outline-none"
                >
                  {STRIPE_CONFIG.fundDesignations.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Primary Stripe Checkout Button */}
              <div className="mt-8">
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#C49337] px-6 py-4 text-base font-bold tracking-wide text-white shadow-sm transition-colors hover:bg-[#AE7F28]"
                >
                  <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
                  <span>
                    Proceed to Secure Stripe Checkout
                    {activeAmount > 0
                      ? ` ($${activeAmount}${frequency === 'monthly' ? '/mo' : ''})`
                      : ''}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </div>

              {/* Helpful Merchant Activation Notice (shown only when live link env var is not yet set) */}
              {showSetupNotice && !stripeTargetUrl && (
                <div
                  role="status"
                  className="mt-5 rounded-sm border border-[#C49337] bg-[#F8F0DF] p-4 text-sm text-[#1B2430]"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#996E1E]" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <p className="font-semibold text-[#163A5F]">
                        Stripe Payment Link Ready for Merchant Activation
                      </p>
                      <p className="text-xs leading-relaxed text-[#3D4A58]">
                        This button is wired for HACS&apos;s hosted Stripe Payment Link (
                        <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">
                          https://buy.stripe.com/...
                        </code>
                        ). Add your live Stripe Payment Link URL to{' '}
                        <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">
                          VITE_STRIPE_PAYMENT_LINK
                        </code>{' '}
                        (or <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">src/config/site.ts</code>
                        ) to launch Stripe Checkout directly in a new tab.
                      </p>
                      <p className="text-xs text-[#3D4A58]">
                        Need to arrange a donation right now? Email{' '}
                        <a
                          href={`mailto:${SITE.email}`}
                          className="font-semibold text-[#163A5F] underline"
                        >
                          {SITE.email}
                        </a>{' '}
                        or call{' '}
                        <a href={SITE.phoneHref} className="font-semibold text-[#163A5F] underline">
                          {SITE.phoneDisplay}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 border-t border-[#EFE8DA] pt-5">
                <PaymentBadges />
              </div>
            </form>
          </div>

          {/* Right: Offline Giving, Trust & 501(c)(3) Info */}
          <Reveal delay={0.12} className="space-y-6 lg:col-span-5">
            <aside className="space-y-6">
              <div className="overflow-hidden rounded-sm border border-[#DDD4C3] bg-white p-2 shadow-xs">
                <PhotoReveal
                  src="/images/program-certification-prep.jpg"
                  alt="Smiling young woman holding a framed certification earned through HACS enrichment programs"
                  className="rounded-xs"
                  imgClassName="aspect-[16/10] w-full object-cover"
                />
              </div>
            <div className="rounded-sm border border-[#DDD4C3] bg-white p-7 shadow-xs">
              <p className="classic-eyebrow">Offline Giving</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#163A5F]">
                Donate by Check or Mail
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3D4A58]">
                Prefer to contribute offline? You may mail a check payable to{' '}
                <strong className="text-[#163A5F]">{STRIPE_CONFIG.checkPayableTo}</strong> to our
                Wayne County office:
              </p>
              <address className="mt-4 rounded-sm border border-[#E5DCCB] bg-[#FAF7F2] p-4 text-sm not-italic leading-relaxed text-[#163A5F]">
                <strong>{STRIPE_CONFIG.checkPayableTo}</strong>
                <br />
                Suite #404, 2751 E Jefferson Ave
                <br />
                Detroit, MI 48207
              </address>
            </div>

            <div className="rounded-sm border border-[#163A5F] bg-[#163A5F] p-7 text-white">
              <div className="flex items-center gap-2 text-[#E5C17B]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-bold uppercase tracking-[0.14em]">
                  Donor Accountability
                </span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-semibold">
                Registered 501(c)(3) Nonprofit
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                {SITE.disclosures.taxExempt}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-white/75">
                {SITE.disclosures.form990}
              </p>
              <div className="mt-5 border-t border-white/15 pt-4">
                <Link
                  to="/privacy-policy?tab=charity"
                  className="text-xs font-semibold text-[#E5C17B] underline underline-offset-4 hover:text-white"
                >
                  Read State Charity Registration Disclosures
                </Link>
              </div>
            </div>

            <div className="rounded-sm border border-[#DDD4C3] bg-white p-7 shadow-xs">
              <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                Questions About Giving?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3D4A58]">
                For corporate sponsorships, in-kind donations, or EIN / Form 990 requests, please
                reach out directly to our team:
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 font-semibold text-[#163A5F] hover:text-[#148F8D]"
                >
                  <Mail className="h-4 w-4 text-[#C49337]" aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
                <a
                  href={SITE.phoneHref}
                  className="flex items-center gap-2.5 font-semibold text-[#163A5F] hover:text-[#148F8D]"
                >
                  <Phone className="h-4 w-4 text-[#C49337]" aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>
            </aside>
          </Reveal>
        </SectionReveal>
      </section>
    </>
  )
}
