import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Compass,
  Heart,
  Palette,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { PaymentBadges } from '../components/PaymentBadges'
import {
  CLASSIC_EASE,
  PhotoReveal,
  Reveal,
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../components/MotionPrimitives'
import { SITE, STRIPE_CONFIG } from '../config/site'

const FIVE_PILLARS = [
  {
    number: '01',
    icon: Palette,
    image: '/images/program-creative-arts.png',
    alt: 'Creative Arts — painting, drawing, mixed media, and design',
    title: 'Creative Arts Programs',
    description: 'Self-expression through painting, drawing, mixed media, and design',
  },
  {
    number: '02',
    icon: Wrench,
    image: '/images/program-vocational-trades.jpg',
    alt: 'Vocational Trades — hands-on training in skilled trades',
    title: 'Vocational Trades & Certification Prep',
    description: 'Hands-on training in skilled trades for real career readiness',
  },
  {
    number: '03',
    icon: BookOpen,
    image: '/images/program-academic-support.jpg',
    alt: 'Academic Support — youth studying together with books and laptops',
    title: 'Academic & Tutoring Support',
    description: 'Ensuring no young person falls behind academically',
  },
  {
    number: '04',
    icon: Compass,
    image: '/images/program-life-skills.jpg',
    alt: 'Life Skills & Self-Esteem — youth and mentor cooking together',
    title: 'Life Skills & Self-Esteem Development',
    description: 'Budgeting, communication, conflict resolution, and personal growth',
  },
  {
    number: '05',
    icon: Users,
    image: '/images/program-mentorship.jpg',
    alt: 'Community Mentorship — mentor walking with youth in park',
    title: 'Community Mentorship',
    description: 'Connecting youth with mentors who invest in their journey',
  },
] as const

export function HomePage() {
  const hasLiveStripeLink = Boolean(STRIPE_CONFIG.oneTimePaymentLink)

  return (
    <>
      <SeoHead
        title="Equipping Foster Youth in Michigan"
        description="Halo Angels Children's Services provides personalized care, advocacy, creative arts, vocational trades, academic support, and mentorship for foster youth across Metro Detroit and Michigan."
        path="/"
      />

      {/* Classic Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E5DCCB] bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: CLASSIC_EASE }}
            className="space-y-6 lg:col-span-6"
          >
            <p className="classic-eyebrow">Halo Angels Children&apos;s Services</p>

            <TextReveal
              as="h1"
              immediate
              delay={0.08}
              text="Every Child Deserves More Than a Place to Stay."
              className="font-serif text-4xl font-semibold leading-[1.12] text-[#163A5F] sm:text-5xl lg:text-[3.35rem]"
            />

            <p className="max-w-xl text-lg leading-relaxed text-[#3D4A58]">
              Halo Angels Children&apos;s Services supports youth with the programs, skills, and
              support they need to thrive — not just survive.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/our-programs"
                className="inline-flex items-center gap-2 rounded-sm bg-[#163A5F] px-6 py-3.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#112D4A] hover:shadow-md"
              >
                <span>Learn About Our Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/get-involved"
                className="inline-flex items-center gap-2 rounded-sm border border-[#163A5F] bg-white px-6 py-3.5 text-sm font-semibold tracking-wide text-[#163A5F] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#163A5F] hover:text-white"
              >
                <span>Get Involved Today</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E5DCCB] pt-6 text-xs font-semibold uppercase tracking-wider text-[#5E6B78]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#148F8D]" aria-hidden="true" />
                501(c)(3) Registered Nonprofit
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="h-4 w-4 text-[#C49337]" aria-hidden="true" />
                MDHHS Licensed Agency
              </span>
            </div>
          </motion.div>

          {/* Right Framed Editorial Photo */}
          <div className="lg:col-span-6">
            <figure className="relative mx-auto max-w-lg overflow-hidden rounded-sm border border-[#DDD4C3] bg-white p-2.5 shadow-md transition-shadow duration-300 hover:shadow-lg">
              <PhotoReveal
                src="/images/hero-art-studio.png"
                alt="Foster youth painting a colorful abstract canvas in a sunlit art studio — Equipping foster care youth through enrichment programs in Metro Detroit and Michigan"
                immediate
                delay={0.16}
                loading="eager"
                className="rounded-xs bg-[#FAF7F2]"
                imgClassName="w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Institutional Credentials Strip */}
      <section className="border-b border-[#E5DCCB] bg-white">
        <StaggerGroup className="mx-auto grid max-w-7xl divide-y divide-[#EFE8DA] px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
          <StaggerItem className="flex items-start gap-3.5 py-6 sm:px-5 first:sm:pl-0">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#148F8D]" aria-hidden="true" />
            <div>
              <p className="font-serif text-base font-semibold text-[#163A5F]">501(c)(3) Nonprofit</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5E6B78]">
                Tax-deductible contributions supporting Michigan foster youth
              </p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-start gap-3.5 py-6 sm:px-5">
            <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#C49337]" aria-hidden="true" />
            <div>
              <p className="font-serif text-base font-semibold text-[#163A5F]">MDHHS Licensed</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5E6B78]">
                Licensed Michigan child-placing agency upholding strict child safety
              </p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-start gap-3.5 py-6 sm:px-5">
            <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#163A5F]" aria-hidden="true" />
            <div>
              <p className="font-serif text-base font-semibold text-[#163A5F]">3 Michigan Counties</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5E6B78]">
                Offices in Wayne (Detroit), Macomb (Warren), and Oakland Counties
              </p>
            </div>
          </StaggerItem>
          <StaggerItem className="flex items-start gap-3.5 py-6 sm:px-5 last:sm:pr-0">
            <Heart className="mt-0.5 h-5 w-5 shrink-0 text-[#C49337]" aria-hidden="true" />
            <div>
              <p className="font-serif text-base font-semibold text-[#163A5F]">Whole-Child Focus</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5E6B78]">
                Arts, vocational trades, tutoring, life skills &amp; mentorship
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Who We Are — 50/50 Classic Editorial Split */}
      <section className="border-b border-[#E5DCCB] bg-[#FAF7F2] py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#DDD4C3] bg-white p-2 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <PhotoReveal
                  src="/images/community-gathering.png"
                  alt="Diverse community gathering seated together in circles on a sunlit green park lawn"
                  className="rounded-xs"
                  imgClassName="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>

            <Reveal direction="right" delay={0.1} className="space-y-5 lg:col-span-6">
              <p className="classic-eyebrow">Who We Are</p>
              <TextReveal
                as="h2"
                text="More Than a Foster Care Agency."
                className="font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl"
              />
            <p className="text-base leading-relaxed text-[#3D4A58] sm:text-lg">
              HACS is more than a foster care agency. We believe every young person in our care
              deserves enrichment, opportunity, and a real shot at the future. Through arts,
              vocational training, academic support, and life skills development, we make sure every
              child leaves better than when they came.
            </p>
            <div className="pt-2">
              <Link
                to="/about-us"
                className="group inline-flex items-center gap-2 font-semibold text-[#163A5F] underline decoration-[#C49337] decoration-2 underline-offset-4 transition-colors hover:text-[#148F8D]"
              >
                <span>Learn our story</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
            </Reveal>
          </div>
        </SectionReveal>
      </section>

      {/* What Makes Us Different — 5 Structured Pillars */}
      <section className="border-b border-[#E5DCCB] bg-white py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="classic-eyebrow">What Makes Us Different</p>
            <TextReveal
              as="h2"
              text="Most placement services find children a home. We help them build a life."
              className="font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl"
            />
          </div>

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FIVE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <StaggerItem key={pillar.title} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#E5DCCB] bg-[#FCFBF8] transition-all duration-300 hover:-translate-y-1 hover:border-[#C49337] hover:shadow-md">
                    <div className="border-b border-[#E5DCCB] bg-white">
                      <PhotoReveal
                        src={pillar.image}
                        alt={pillar.alt}
                        delay={idx * 0.05}
                        imgClassName="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5DCCB] bg-white text-[#163A5F] transition-colors duration-300 group-hover:border-[#C49337] group-hover:bg-[#163A5F] group-hover:text-[#E5C17B]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="font-serif text-sm font-semibold text-[#B58328]">
                            {pillar.number}
                          </span>
                        </div>
                        <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#163A5F]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#3D4A58]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </StaggerItem>
              )
            })}

            {/* 6th Architectural Callout Tile */}
            <StaggerItem className="h-full">
              <article className="flex h-full flex-col justify-between rounded-sm border border-[#163A5F] bg-[#163A5F] p-7 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E5C17B]">
                    Explore All Programs
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug">
                    More Than a Home. A Foundation for Life.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    Discover our Detroit Community-Based Services and all six youth enrichment tracks
                    designed for long-term stability and self-sufficiency.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    to="/our-programs"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C49337] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#AE7F28]"
                  >
                    <span>View All Programs</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          </StaggerGroup>
        </SectionReveal>
      </section>

      {/* Our Mission — Classic Centered Institutional Statement */}
      <section className="border-b border-[#E5DCCB] bg-[#F3EDE2] py-16 lg:py-20">
        <SectionReveal className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#0F7675]">
            <span className="h-[1.5px] w-8 bg-[#C49337]" aria-hidden="true" />
            Our Mission
            <span className="h-[1.5px] w-8 bg-[#C49337]" aria-hidden="true" />
          </p>
          <TextReveal
            as="h2"
            text="Personalized Care, Advocacy, and Lasting Support"
            className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl"
          />
          <p className="mx-auto mt-5 max-w-3xl font-serif text-lg leading-relaxed text-[#2C3947] sm:text-xl">
            &ldquo;Halo Angels Children&apos;s Services provides personalized care, advocacy, and
            lasting support to children and families affected by childhood trauma — ensuring
            healing, stability, and growth.&rdquo;
          </p>
        </SectionReveal>
      </section>

      {/* Online Donation & Stripe Giving Section (Classic Institutional Design) */}
      <section className="border-b border-[#E5DCCB] bg-white py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] shadow-sm transition-shadow duration-300 hover:shadow-md">
            <div className="grid lg:grid-cols-12">
              {/* Left: Online Stripe Donation */}
              <div className="space-y-5 p-8 sm:p-10 lg:col-span-7 lg:p-12">
                <p className="classic-eyebrow">Online Donation</p>
                <TextReveal
                  as="h2"
                  text="Help Us Change the Story for Foster Youth in Michigan."
                  className="font-serif text-3xl font-semibold leading-tight text-[#163A5F]"
                />
                <p className="text-base leading-relaxed text-[#3D4A58]">
                  Every contribution directly equips children and teens in foster care with art
                  supplies, vocational certification prep, academic tutoring, and caring community
                  mentors.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    to="/donate"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#C49337] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#AE7F28]"
                  >
                    <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Donate Now</span>
                  </Link>
                  {hasLiveStripeLink && (
                    <a
                      href={STRIPE_CONFIG.oneTimePaymentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-[#163A5F] bg-white px-6 py-3.5 text-sm font-semibold text-[#163A5F] transition-colors hover:bg-[#163A5F] hover:text-white"
                    >
                      <span>Quick Stripe Checkout</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#163A5F] bg-white px-6 py-3.5 text-sm font-semibold text-[#163A5F] transition-colors hover:bg-[#163A5F] hover:text-white"
                  >
                    <span>Volunteer With Us</span>
                  </Link>
                </div>

                <div className="border-t border-[#E5DCCB] pt-5">
                  <PaymentBadges />
                </div>
              </div>

              {/* Right: Offline Giving & 501(c)(3) Accountability */}
              <div className="flex flex-col justify-between border-t border-[#E5DCCB] bg-[#163A5F] p-8 text-white sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0 lg:p-12">
                <div className="space-y-4">
                  <p className="classic-eyebrow-light">Ways to Give</p>
                  <h3 className="font-serif text-2xl font-semibold leading-snug">
                    Transparent, Tax-Deductible Giving
                  </h3>
                  <p className="text-sm leading-relaxed text-white/80">
                    {SITE.disclosures.taxExempt}
                  </p>

                  <div className="space-y-3 rounded-sm border border-white/15 bg-white/5 p-5 text-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#E5C17B]">
                      Give by Mail / Check
                    </p>
                    <p className="text-white/90">
                      Make checks payable to{' '}
                      <strong className="text-white">{STRIPE_CONFIG.checkPayableTo}</strong>
                    </p>
                    <p className="text-xs leading-relaxed text-white/75">
                      {STRIPE_CONFIG.mailingAddress}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/75">
                  <span>IRS Form 990 &amp; Annual Report available upon request</span>
                  <Link
                    to="/privacy-policy?tab=charity"
                    className="shrink-0 font-semibold text-[#E5C17B] underline underline-offset-4 hover:text-white"
                  >
                    Disclosures
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}
