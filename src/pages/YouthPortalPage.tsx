import { Link } from 'react-router-dom'
import { ArrowLeft, BookOpen, Palette, Sparkles, Users, Wrench } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { StaggerGroup, StaggerItem, TextReveal } from '../components/MotionPrimitives'

const PORTAL_PREVIEWS = [
  {
    icon: Palette,
    title: 'Creative Arts',
    description: 'Browse and join art, design, and self-expression workshops.',
  },
  {
    icon: Wrench,
    title: 'Vocational Trades',
    description: 'Explore hands-on training and certification programs.',
  },
  {
    icon: BookOpen,
    title: 'Academic Support',
    description: 'Connect with tutoring and study resources tailored to you.',
  },
  {
    icon: Users,
    title: 'Mentorship',
    description: 'Get matched with mentors who invest in your journey.',
  },
] as const

export function YouthPortalPage() {
  return (
    <>
      <SeoHead
        title="Youth Portal (Coming Soon)"
        description="The Halo Angels Children's Services Youth Portal is on its way — a dedicated space for foster youth to explore enrichment programs, track progress, and connect with mentors."
        path="/youth-portal"
      />

      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-sm border border-[#E5C17B]/40 bg-[#C49337]/15 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#E5C17B]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Coming Soon
          </span>
          <TextReveal
            as="h1"
            immediate
            delay={0.08}
            text="The Youth Portal Is On Its Way"
            className="mt-5 font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            We&apos;re building a dedicated space where youth can discover enrichment programs, track
            their progress, and connect with mentors. It&apos;s not quite ready yet — but
            here&apos;s a glimpse of what&apos;s to come.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF7F2] py-16 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <StaggerGroup className="grid gap-6 sm:grid-cols-2">
            {PORTAL_PREVIEWS.map((item) => {
              const Icon = item.icon
              return (
                <StaggerItem key={item.title} className="h-full">
                  <article className="h-full rounded-sm border border-[#DDD4C3] bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#C49337] hover:shadow-md">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FAF7F2] text-[#163A5F] ring-1 ring-[#E5DCCB]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-[#163A5F]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#3D4A58]">{item.description}</p>
                  </article>
                </StaggerItem>
              )
            })}
          </StaggerGroup>

          <div className="mt-12 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#163A5F] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#112D4A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
