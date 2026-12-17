import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Globe, Mail, MapPin, Phone, Send } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { Reveal, SectionReveal, TextReveal } from '../components/MotionPrimitives'
import { SITE } from '../config/site'

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Connect with Halo Angels Children's Services across Wayne, Macomb, and Oakland counties in Michigan. Call +1 (248) 890-7475 or email haloangels@hacsmi.org."
        path="/contact"
      />

      {/* Page Hero */}
      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="classic-eyebrow-light">Contact</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="Let's Connect."
            className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Whether you&apos;re a prospective foster family, a community partner, a donor, or simply
            someone who wants to learn more — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-[#FAF7F2] py-16 lg:py-24">
        <SectionReveal className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left: Reach Out Panel */}
          <Reveal direction="left" className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-xs">
              <p className="classic-eyebrow">Reach Out</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#163A5F]">
                Direct Contact Information
              </h2>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#148F8D]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#5E6B78]">
                      Website
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SITE.domain}
                        className="font-semibold text-[#163A5F] hover:text-[#148F8D]"
                      >
                        {SITE.displayDomain}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#148F8D]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#5E6B78]">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${SITE.email}`}
                        className="font-semibold text-[#163A5F] hover:text-[#148F8D]"
                      >
                        {SITE.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#148F8D]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#5E6B78]">
                      Phone
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SITE.phoneHref}
                        className="font-semibold text-[#163A5F] hover:text-[#148F8D]"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* 3 Office Locations */}
            <div className="rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-xs">
              <p className="classic-eyebrow">Michigan Offices</p>
              <h2 className="mt-3 font-serif text-2xl font-semibold text-[#163A5F]">Locations</h2>
              <ul className="mt-5 space-y-5 text-sm">
                {SITE.offices.map((office) => (
                  <li
                    key={office.county}
                    className="flex items-start gap-3 border-b border-[#EFE8DA] pb-4 last:border-b-0 last:pb-0"
                  >
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C49337]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#163A5F]">{office.county}</p>
                      <p className="mt-0.5 text-[#3D4A58]">
                        {office.address}
                        <br />
                        {office.cityStateZip}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right: Inquiry Form */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-7">
            <div className="rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-sm sm:p-10">
              <p className="classic-eyebrow">Send a Message</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#163A5F]">
                Interested in foster care placement?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3D4A58]">
                We work with families across Michigan. Reach out through the form and our team will
                connect with you about next steps.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-sm border border-[#148F8D] bg-[#E6F5F5] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#0F7675]" />
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl font-semibold text-[#163A5F]">
                        Thank You for Reaching Out
                      </h3>
                      <p className="text-sm leading-relaxed text-[#2C3947]">
                        We have received your inquiry, <strong>{formData.name}</strong>. A member of
                        the Halo Angels Children&apos;s Services team will respond to{' '}
                        <strong>{formData.email}</strong> promptly. For urgent matters, please call{' '}
                        <a href={SITE.phoneHref} className="font-semibold text-[#163A5F] underline">
                          {SITE.phoneDisplay}
                        </a>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false)
                          setFormData({ name: '', email: '', subject: '', message: '' })
                        }}
                        className="mt-2 inline-flex rounded-sm border border-[#163A5F] bg-white px-4 py-2 text-xs font-semibold text-[#163A5F] hover:bg-[#163A5F] hover:text-white"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#3D4A58]"
                      >
                        Name <span className="text-[#996E1E]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-2 w-full rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] px-4 py-3 text-sm text-[#1B2430] placeholder:text-[#7D8791] focus:border-[#163A5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#3D4A58]"
                      >
                        Email <span className="text-[#996E1E]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] px-4 py-3 text-sm text-[#1B2430] placeholder:text-[#7D8791] focus:border-[#163A5F] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold uppercase tracking-wider text-[#3D4A58]"
                    >
                      Subject <span className="text-[#996E1E]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="What would you like to discuss?"
                      className="mt-2 w-full rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] px-4 py-3 text-sm text-[#1B2430] placeholder:text-[#7D8791] focus:border-[#163A5F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#3D4A58]"
                    >
                      Message <span className="text-[#996E1E]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us how we can help..."
                      className="mt-2 w-full rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] px-4 py-3 text-sm text-[#1B2430] placeholder:text-[#7D8791] focus:border-[#163A5F] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <p className="text-xs leading-relaxed text-[#5E6B78]">
                    Your information is collected only to respond to your request and is kept
                    secure. See our{' '}
                    <Link
                      to="/privacy-policy?tab=privacy"
                      className="font-semibold text-[#163A5F] underline decoration-[#C49337] underline-offset-2"
                    >
                      Privacy Policy
                    </Link>
                    . We never sell your data.
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#163A5F] px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#112D4A]"
                  >
                    <span>Send Message</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </SectionReveal>
      </section>
    </>
  )
}
