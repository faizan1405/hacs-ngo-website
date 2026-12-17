import { Lock, ShieldCheck } from 'lucide-react'

interface PaymentBadgesProps {
  dark?: boolean
  compact?: boolean
}

export function PaymentBadges({ dark = false, compact = false }: PaymentBadgesProps) {
  const pillClass = dark
    ? 'border-white/20 bg-white/10 text-white/95'
    : 'border-[#DDD4C3] bg-white text-[#163A5F]'

  const mutedText = dark ? 'text-white/75' : 'text-[#5E6B78]'

  return (
    <div className={compact ? 'space-y-2' : 'space-y-3'}>
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-bold tracking-wide ${
            dark
              ? 'border-[#C49337]/60 bg-[#C49337]/15 text-[#F2D59B]'
              : 'border-[#163A5F]/20 bg-[#163A5F]/5 text-[#163A5F]'
          }`}
        >
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          Powered by Stripe
        </span>
        {['VISA', 'Mastercard', 'AMEX', 'Discover'].map((brand) => (
          <span
            key={brand}
            className={`inline-flex items-center rounded border px-2 py-1 text-[11px] font-bold tracking-wider ${pillClass}`}
          >
            {brand}
          </span>
        ))}
      </div>
      <p className={`inline-flex items-center gap-1.5 text-xs ${mutedText}`}>
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#148F8D]" aria-hidden="true" />
        <span>256-bit SSL encrypted checkout · Tax-deductible 501(c)(3) contribution</span>
      </p>
    </div>
  )
}
