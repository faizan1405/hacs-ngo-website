import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Scale, ShieldCheck, Users } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { PhotoReveal, SectionReveal, TextReveal } from '../components/MotionPrimitives'
import { SITE } from '../config/site'

export function CareersPage() {
  return (
    <>
      <SeoHead
        title="Careers"
        description="Build a career with purpose at Halo Angels Children's Services. Express interest in direct care staff, case manager, program instructor, and mentor opportunities in Michigan."
        path="/careers"
      />

      {/* Page Hero */}
      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="classic-eyebrow-light">Careers</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="Build a Career With Purpose."
            className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
            Join a team dedicated to nurturing, equipping, and standing beside foster youth.
            We&apos;re growing our community of caregivers, educators, and mentors — and we&apos;d
            love to hear from you.
          </p>
        </div>
      </section>

      {/* Current Openings */}
      <section className="border-b border-[#E5DCCB] bg-[#FAF7F2] py-16 lg:py-20">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-xs sm:p-10 lg:p-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[#148F8D]">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.16em]">
                    Now Accepting Interest
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">
                  Current Openings
                </h2>
                <p className="text-base leading-relaxed text-[#3D4A58]">
                  We are currently accepting interest for direct care staff, case managers, program
                  instructors, and volunteer mentors. To express interest or request a full job
                  description, reach out through our contact page.
                </p>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {[
                    'Direct Care Staff',
                    'Case Managers',
                    'Program Instructors',
                    'Volunteer Mentors',
                  ].map((role) => (
                    <span
                      key={role}
                      className="rounded-sm border border-[#E5DCCB] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-semibold text-[#163A5F]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="w-full shrink-0 space-y-4 lg:w-80">
                <div className="overflow-hidden rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] p-2 shadow-xs">
                  <PhotoReveal
                    src="/images/about-vision-mentor.png"
                    alt="HACS mentor walking and talking with a teenager in a sunlit park"
                    className="rounded-xs"
                    imgClassName="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#163A5F] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#112D4A]"
                >
                  <span>Express Interest</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* Equal Opportunity & Employment Disclosures */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="classic-eyebrow">Employment Disclosures</p>
            <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">
              Equal Opportunity &amp; Fair Workplace Commitments
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="rounded-sm border border-[#E5DCCB] bg-[#FCFBF8] p-7">
              <Scale className="h-6 w-6 text-[#163A5F]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#163A5F]">
                Equal Employment Opportunity (EEO) Policy
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                Halo Angels Children&apos;s Services is an equal opportunity employer. We do not
                discriminate against employees or applicants for employment on the basis of race,
                color, national origin, ancestry, religion, sex, gender identity or expression,
                sexual orientation, age, disability, marital status, veteran status, or any other
                characteristic protected by federal, state, or local law. All employment decisions
                are based on valid job-related factors.
              </p>
            </article>

            <article className="rounded-sm border border-[#E5DCCB] bg-[#FCFBF8] p-7">
              <ShieldCheck className="h-6 w-6 text-[#148F8D]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#163A5F]">
                Pay Transparency Statement
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                In accordance with applicable pay transparency laws, HACS does not discriminate
                against employees or applicants for inquiring about, discussing, or disclosing
                compensation. We are committed to equitable, transparent compensation practices and
                will provide compensation ranges for posted positions upon request.
              </p>
            </article>

            <article className="rounded-sm border border-[#E5DCCB] bg-[#FCFBF8] p-7">
              <Users className="h-6 w-6 text-[#C49337]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#163A5F]">
                Reasonable Accommodation Statement
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                HACS is committed to providing reasonable accommodations to qualified individuals
                with disabilities throughout the application and employment process. If you require
                an accommodation to apply for a position or to perform essential job functions,
                please contact us at{' '}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-semibold text-[#163A5F] underline decoration-[#C49337] underline-offset-2"
                >
                  {SITE.email}
                </a>{' '}
                so we can assist you.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
