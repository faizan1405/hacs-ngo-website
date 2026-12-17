import { Link } from 'react-router-dom'
import { ArrowRight, Award, HeartHandshake, Scale, ShieldAlert, ShieldCheck, Sprout, Users } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import {
  PhotoReveal,
  Reveal,
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../components/MotionPrimitives'
import { SITE } from '../config/site'

const VALUES = [
  {
    icon: HeartHandshake,
    title: 'Dignity',
    description: 'Every child deserves to be seen and respected',
  },
  {
    icon: Sprout,
    title: 'Growth',
    description: 'We invest in potential, not just placement',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We build networks of support around every youth',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We hold ourselves to the highest standard of care',
  },
] as const

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="At Halo Angels Children's Services, we see the whole child — combining compassionate foster care placement with enrichment programming across Metro Detroit and Michigan."
        path="/about-us"
      />

      {/* Page Hero */}
      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="classic-eyebrow-light">About Us</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="We See the Whole Child."
            className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            At Halo Angels Children&apos;s Services, we understand that foster care placement is
            only the beginning. True support means nurturing a young person&apos;s confidence,
            curiosity, and potential — every single day.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-b border-[#E5DCCB] bg-[#FAF7F2] py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal direction="left" className="space-y-5 lg:col-span-6">
              <p className="classic-eyebrow">Our Story</p>
              <TextReveal
                as="h2"
                text="Compassionate Placement Meets Enrichment Programming"
                className="font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl"
              />
              <p className="text-base leading-relaxed text-[#3D4A58] sm:text-lg">
                Founded on the belief that every child is worthy of investment, HACS combines
                compassionate placement services with robust enrichment programming designed to meet
                youth where they are and take them further than they imagined.
              </p>
              <p className="text-base leading-relaxed text-[#3D4A58] sm:text-lg">
                We serve children and teens across Metro Detroit and Michigan, partnering with
                families, educators, community organizations, and donors who share our vision: a
                generation of young people who leave our care equipped and ready.
              </p>
            </Reveal>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#DDD4C3] bg-white p-2.5 shadow-sm">
                <PhotoReveal
                  src="/images/about-story-students.png"
                  alt="Diverse group of smiling teenagers studying together around a wooden table with books and laptops"
                  className="rounded-xs"
                  imgClassName="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Our Vision */}
      <section className="border-b border-[#E5DCCB] bg-white py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] p-2.5 shadow-sm">
                <PhotoReveal
                  src="/images/about-vision-mentor.png"
                  alt="Mentor walking and conversing with a smiling teenager along a sunlit tree-lined park path"
                  className="rounded-xs"
                  imgClassName="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>

            <Reveal direction="right" delay={0.1} className="order-1 space-y-5 lg:order-2 lg:col-span-6">
              <p className="classic-eyebrow">Our Vision</p>
              <TextReveal
                as="h2"
                text="Nurture. Empower. Transform."
                className="font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl"
              />
              <p className="text-base leading-relaxed text-[#3D4A58] sm:text-lg">
                To nurture and equip youth through personalized readiness programs, fostering
                resilience, growth, and a brighter future.
              </p>
              <div className="pt-2">
                <Link
                  to="/our-programs"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#163A5F] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#112D4A]"
                >
                  <span>Explore our programs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </SectionReveal>
      </section>

      {/* Our Values */}
      <section className="border-b border-[#E5DCCB] bg-[#F3EDE2] py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="classic-eyebrow">Our Values</p>
            <TextReveal
              as="h2"
              text="The Principles That Guide Everything We Do"
              className="font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl"
            />
          </div>

          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((val) => {
              const Icon = val.icon
              return (
                <StaggerItem key={val.title} className="h-full">
                  <article className="h-full rounded-sm border border-[#DDD4C3] bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C49337] hover:shadow-md">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FAF7F2] text-[#163A5F] ring-1 ring-[#E5DCCB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#163A5F]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4A58]">{val.description}</p>
                  </article>
                </StaggerItem>
              )
            })}
          </StaggerGroup>
        </SectionReveal>
      </section>

      {/* Transparency & Accountability */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="classic-eyebrow">Transparency &amp; Accountability</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl">
              Operating With Integrity
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-sm border border-[#E5DCCB] bg-[#FCFBF8] p-8">
              <div>
                <div className="inline-flex items-center gap-2 text-[#148F8D]">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider">501(c)(3) Governance</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#163A5F]">
                  Nonprofit &amp; Funding Transparency
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                  Halo Angels Children&apos;s Services is a registered 501(c)(3) nonprofit.
                  Contributions are tax-deductible to the extent permitted by law. Our most recent
                  IRS Form 990 and annual report are available upon request.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/privacy-policy?tab=charity"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#163A5F] underline decoration-[#C49337] decoration-2 underline-offset-4 hover:text-[#148F8D]"
                >
                  <span>View charity disclosures</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-sm border border-[#E5DCCB] bg-[#FCFBF8] p-8">
              <div>
                <div className="inline-flex items-center gap-2 text-[#148F8D]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider">Safety Standards</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#163A5F]">
                  Child Protection Policy
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                  HACS maintains comprehensive child protection policies aligned with Michigan child
                  welfare law and MDHHS standards. Every staff member and volunteer undergoes
                  background screening, and our programs operate under strict safety and supervision
                  protocols.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  to="/our-programs"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#163A5F] underline decoration-[#C49337] decoration-2 underline-offset-4 hover:text-[#148F8D]"
                >
                  <span>Learn about our programs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          {/* Mandated Reporting Callout */}
          <div className="mt-8 flex flex-col items-start gap-4 rounded-sm border-l-4 border-[#C49337] bg-[#FAF7F2] p-6 sm:flex-row sm:items-center">
            <ShieldAlert className="h-6 w-6 shrink-0 text-[#B58328]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[#2C3947]">
              <strong className="text-[#163A5F]">Mandated Reporting:</strong> Our staff are mandated
              reporters under Michigan law. To report suspected child abuse or neglect, contact the
              Michigan Centralized Intake hotline at{' '}
              <a
                href={SITE.mandatedHotlineHref}
                className="font-bold text-[#163A5F] underline decoration-[#C49337] underline-offset-2"
              >
                {SITE.mandatedHotlineDisplay}
              </a>
              , available 24/7.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
