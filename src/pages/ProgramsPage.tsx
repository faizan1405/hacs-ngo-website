import { Link } from 'react-router-dom'
import { Award, Heart, ShieldAlert, ShieldCheck } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import {
  PhotoReveal,
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../components/MotionPrimitives'
import { SITE } from '../config/site'

const PROGRAMS = [
  {
    title: 'Creative Arts',
    image: '/images/program-creative-arts.png',
    alt: 'Hands creating a mixed-media gold-leaf and navy botanical painting surrounded by brushes and paints',
    description:
      'Through painting, drawing, mixed media, and design, youth explore self-expression in a safe and supportive environment. Art builds emotional resilience, creative thinking, and confidence.',
  },
  {
    title: 'Vocational Trades',
    image: '/images/program-vocational-trades.jpg',
    alt: 'Trainee wearing protective welding gear working on a steel frame in a workshop',
    description:
      'We connect teens and young adults with hands-on training in skilled trades — preparing them for real careers and financial independence long before they age out of the system.',
  },
  {
    title: 'Certification Prep',
    image: '/images/program-certification-prep.jpg',
    alt: 'Smiling young woman holding up a framed industry certification with navy ribbon and gold seal',
    description:
      'From CPR to industry-recognized credentials, we help youth earn certifications that give them a competitive edge in the workforce and a sense of real accomplishment.',
  },
  {
    title: 'Academic Support',
    image: '/images/program-academic-support.jpg',
    alt: 'Four teenagers collaborating around a study table with textbooks, notebooks, and laptops',
    description:
      'Tutoring, homework help, and educational guidance ensure that no young person falls behind because of the instability that brought them to us.',
  },
  {
    title: 'Life Skills & Self-Esteem',
    image: '/images/program-life-skills.jpg',
    alt: 'Teenage girl and mentor smiling while preparing food together in a bright kitchen',
    description:
      "Budgeting, communication, conflict resolution, personal development — we prepare youth for adulthood with the tools schools don't always teach.",
  },
  {
    title: 'Mentorship & Community',
    image: '/images/program-mentorship.jpg',
    alt: 'Mentor walking and talking with a smiling teenage boy along a sunlit tree-lined park path',
    description:
      'We connect youth with mentors, community partners, and volunteers who invest in their growth and walk alongside them on their journey.',
  },
] as const

export function ProgramsPage() {
  return (
    <>
      <SeoHead
        title="Our Programs"
        description="Explore Halo Angels Children's Services enrichment programs in Metro Detroit and Michigan: Creative Arts, Vocational Trades, Certification Prep, Academic Support, Life Skills, and Mentorship."
        path="/our-programs"
      />

      {/* Page Hero */}
      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="classic-eyebrow-light">Our Programs</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="More Than a Home. A Foundation for Life."
            className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
            Our enrichment programs are designed to build confidence, develop skills, and open
            doors. Whether a young person discovers a passion for art or earns a vocational
            certification, every program moves them closer to independence and self-worth.
          </p>
        </div>
      </section>

      {/* Community-Based Services – Detroit, Michigan */}
      <section className="border-b border-[#E5DCCB] bg-[#FAF7F2] py-16 lg:py-20">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-xs sm:p-10 lg:p-12">
            <p className="classic-eyebrow">Detroit Initiative</p>
            <TextReveal
              as="h2"
              text="Community-Based Services – Detroit, Michigan"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#163A5F]"
            />
            <div className="mt-6 grid gap-6 text-base leading-relaxed text-[#3D4A58] lg:grid-cols-3">
              <p>
                Our Child Placing Agency is committed to strengthening children, youth, and families
                throughout the City of Detroit by providing accessible, family-centered
                community-based services. Our goal is to help families overcome barriers, build
                stability, strengthen parenting and life skills, and connect with resources that
                promote long-term well-being and self-sufficiency.
              </p>
              <p>
                Services may include family support and preservation, youth mentoring, independent
                and life-skills development, parenting education, case management, resource
                navigation and referrals, educational support, workforce readiness, and other
                individualized services based on family needs.
              </p>
              <p>
                Through partnerships with schools, community organizations, service providers,
                businesses, and local stakeholders, the agency will create a coordinated network of
                support for Detroit families. Services will emphasize prevention, early
                intervention, family engagement, safety, and positive outcomes while helping
                children and families remain connected to their communities.
              </p>
            </div>
          </div>
        </SectionReveal>
      </section>

      {/* 6 Program Showcase Cards */}
      <section className="border-b border-[#E5DCCB] bg-white py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="classic-eyebrow">Enrichment Tracks</p>
            <TextReveal
              as="h2"
              text="Six Pathways to Independence & Self-Worth"
              className="font-serif text-3xl font-semibold text-[#163A5F] sm:text-4xl"
            />
          </div>

          <StaggerGroup className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((program, idx) => (
              <StaggerItem key={program.title} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#E5DCCB] bg-[#FCFBF8] transition-all duration-300 hover:-translate-y-1 hover:border-[#C49337] hover:shadow-md">
                  <div className="border-b border-[#E5DCCB] bg-white">
                    <PhotoReveal
                      src={program.image}
                      alt={program.alt}
                      delay={idx * 0.06}
                      imgClassName="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B58328]">
                      Program 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#163A5F]">
                      {program.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                      {program.description}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Support Programs CTA */}
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-sm border border-[#DDD4C3] bg-[#F3EDE2] p-8 sm:flex-row">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#163A5F]">
                Sponsor a Youth Enrichment Program
              </h3>
              <p className="mt-1 text-sm text-[#3D4A58]">
                Your tax-deductible Stripe donation directly funds art supplies, trade tools,
                tutoring, and certification exams.
              </p>
            </div>
            <Link
              to="/donate"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#C49337] px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#AE7F28]"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Support Our Youth</span>
            </Link>
          </div>
        </SectionReveal>
      </section>

      {/* Licensing & Child Safety Compliance Cards */}
      <section className="bg-[#FAF7F2] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="classic-eyebrow">Standards &amp; Compliance</p>
            <h2 className="font-serif text-3xl font-semibold text-[#163A5F]">
              Safety, Licensing &amp; Child Protection
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="rounded-sm border border-[#E5DCCB] bg-white p-7">
              <Award className="h-6 w-6 text-[#C49337]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#163A5F]">
                Licensing &amp; Accreditation
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3D4A58]">
                HACS is licensed as a child-placing agency under the Michigan Department of Health
                and Human Services (MDHHS). Our programs are reviewed for compliance with state
                child welfare regulations and accreditation standards.
              </p>
            </article>

            <article className="rounded-sm border border-[#E5DCCB] bg-white p-7">
              <ShieldCheck className="h-6 w-6 text-[#148F8D]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#163A5F]">
                Child Protection Policy Summary
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3D4A58]">
                All staff and volunteers are screened and trained in child safety. Our programs
                follow strict supervision, behavior, and incident-response protocols designed to
                protect every young person in our care.
              </p>
            </article>

            <article className="rounded-sm border border-[#E5DCCB] bg-white p-7">
              <ShieldAlert className="h-6 w-6 text-[#B58328]" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#163A5F]">
                Mandated Reporter Policy
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#3D4A58]">
                HACS staff are mandated reporters. To report suspected child abuse or neglect, call
                the Michigan Centralized Intake hotline at{' '}
                <a
                  href={SITE.mandatedHotlineHref}
                  className="font-bold text-[#163A5F] underline decoration-[#C49337] underline-offset-2"
                >
                  {SITE.mandatedHotlineDisplay}
                </a>
                , available 24 hours a day, 7 days a week.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
