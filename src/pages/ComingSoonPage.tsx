import { Link } from 'react-router-dom'
import { ArrowLeft, Clock } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'
import { TextReveal } from '../components/MotionPrimitives'

interface ComingSoonPageProps {
  title: string
  path: string
  description?: string
}

export function ComingSoonPage({ title, path, description }: ComingSoonPageProps) {
  return (
    <>
      <SeoHead
        title={`${title} — Coming Soon`}
        description={
          description ||
          `${title} for Halo Angels Children's Services is currently in progress and will be available soon.`
        }
        path={path}
      />

      <section className="border-b border-[#E5DCCB] bg-[#163A5F] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-sm border border-[#E5C17B]/40 bg-[#C49337]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#E5C17B]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Coming Soon
          </span>

          <TextReveal
            as="h1"
            immediate
            text={`${title} — Coming Soon`}
            className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-5xl"
          />

          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            {description ||
              'This page is currently being finalized and will be available shortly. Thank you for your patience.'}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-sm bg-[#C49337] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#AE7F28]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
