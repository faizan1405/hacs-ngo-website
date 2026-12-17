import { Link } from 'react-router-dom'
import { ArrowRight, Building2, CheckCircle2, HandHeart, Heart } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import {
  PhotoReveal,
  Reveal,
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../components/MotionPrimitives'

const VOLUNTEER_ROLES = [
  'Art & Creative Instruction',
  'Trades & Vocational Mentoring',
  'Academic Tutoring',
  'Life Skills Coaching',
  'Event Support & Planning',
  'Administrative Support',
] as const

export function GetInvolvedPage() {
  return (
    <>
      <SeoHead
        title="Get Involved"
        description="Volunteer, partner, or donate to Halo Angels Children's Services and help change the story for foster youth across Metro Detroit and Michigan."
        path="/get-involved"
      />

      {/* Page Hero */}
      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="classic-eyebrow-light">Get Involved</p>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="You Can Change a Young Person's Story."
            className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/85">
            Behind every program, every certification, and every breakthrough moment is a community
            of people who believed it was possible. That community is growing — and there&apos;s a
            place in it for you.
          </p>
        </div>
      </section>

      {/* Ways to Get Involved */}
      <section className="border-b border-[#E5DCCB] bg-[#FAF7F2] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid gap-8 lg:grid-cols-3">
            {/* Donate Card */}
            <StaggerItem className="h-full">
              <article className="flex h-full flex-col justify-between rounded-sm border border-[#C49337] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#F8F0DF] text-[#996E1E]">
                  <Heart className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#163A5F]">
                  Make a Donation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                  Support foster youth with a secure, tax-deductible 501(c)(3) online donation via
                  Stripe. Every gift funds art materials, vocational certification prep, tutoring,
                  and mentorship.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/donate"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#C49337] px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#AE7F28]"
                >
                  <span>Donate Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
            </StaggerItem>

            {/* Volunteer Card */}
            <StaggerItem className="h-full">
              <article className="flex h-full flex-col justify-between rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C49337] hover:shadow-md">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#E6F5F5] text-[#0F7675]">
                  <HandHeart className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#163A5F]">Volunteer</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                  Whether you&apos;re a teacher, tradesperson, artist, or simply someone who cares —
                  we have a role for you. Share your skills, your time, and your presence with youth
                  who need to see what&apos;s possible.
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#EFE8DA] pt-5 text-sm text-[#2C3947]">
                  {VOLUNTEER_ROLES.map((role) => (
                    <li key={role} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#148F8D]"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#163A5F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#112D4A]"
                >
                  <span>Sign Up to Volunteer</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
            </StaggerItem>

            {/* Partner With Us Card */}
            <StaggerItem className="h-full">
              <article className="flex h-full flex-col justify-between rounded-sm border border-[#DDD4C3] bg-white p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C49337] hover:shadow-md">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#E8EFF6] text-[#163A5F]">
                  <Building2 className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#163A5F]">
                  Partner With Us
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#3D4A58]">
                  Businesses, schools, faith communities, and organizations — we welcome
                  partnerships that expand opportunity for the youth we serve. Let&apos;s build
                  something meaningful together.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-[#163A5F] bg-white px-5 py-3 text-sm font-semibold text-[#163A5F] transition-colors hover:bg-[#163A5F] hover:text-white"
                >
                  <span>Become a Partner</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Closing Section with Community Gathering Photo */}
      <section className="bg-white py-16 lg:py-24">
        <SectionReveal showRule className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal direction="left" className="space-y-5 lg:col-span-6">
              <p className="classic-eyebrow">Community Impact</p>
              <TextReveal
                as="h2"
                text="Together, we are the difference."
                className="font-serif text-3xl font-semibold leading-tight text-[#163A5F] sm:text-4xl"
              />
              <p className="text-base leading-relaxed text-[#3D4A58] sm:text-lg">
                Every action — a donation, an hour volunteered, a partnership formed — creates ripples
                that reach a young person&apos;s future.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  to="/donate"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#C49337] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#AE7F28]"
                >
                  <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>Donate Online</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#163A5F] px-6 py-3 text-sm font-semibold text-[#163A5F] transition-colors hover:bg-[#163A5F] hover:text-white"
                >
                  <span>Contact Our Team</span>
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#DDD4C3] bg-[#FCFBF8] p-2.5 shadow-sm">
                <PhotoReveal
                  src="/images/community-gathering.png"
                  alt="Community members gathered in circles on a park lawn during golden hour"
                  className="rounded-xs"
                  imgClassName="aspect-[16/11] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}
