export const SITE = {
  name: "Halo Angels Children's Services",
  shortName: 'HACS',
  tagline: 'Building Resilience. Restoring Hope. Empowering Futures.',
  domain: 'https://hacsmi.org',
  displayDomain: 'www.hacsmi.org',
  email: 'haloangels@hacsmi.org',
  phoneDisplay: '+1 (248) 890-7475',
  phoneHref: 'tel:+12488907475',
  mandatedHotlineDisplay: '1-855-444-3911',
  mandatedHotlineHref: 'tel:+18554443911',
  copyright: "© 2026 Halo Angels Children's Services. All rights reserved.",
  offices: [
    {
      county: 'Wayne County',
      address: 'Suite #404, 2751 E Jefferson Ave',
      cityStateZip: 'Detroit, MI 48207',
      full: 'Suite# 404, 2751 E Jefferson Ave, Detroit, MI 48207',
    },
    {
      county: 'Macomb County',
      address: '28673 Hoover Road',
      cityStateZip: 'Warren, MI 48093',
      full: '28673 Hoover Road, Warren, MI 48093',
    },
    {
      county: 'Oakland County',
      address: '6521 Red Maple Lane',
      cityStateZip: 'Bloomfield Hills, MI 48301',
      full: '6521 Red Maple Lane, Bloomfield Hills, MI 48301',
    },
  ],
  disclosures: {
    taxExempt:
      "Halo Angels Children's Services is a registered 501(c)(3) nonprofit organization. Contributions are tax-deductible to the extent permitted by law. EIN available upon request.",
    form990:
      'Our most recent IRS Form 990 and annual report are available upon request.',
    mdhhs:
      'HACS is licensed as a child-placing agency under the Michigan Department of Health and Human Services (MDHHS).',
    miAg:
      "HACS is registered with the Michigan Attorney General's Charitable Trust Section. Registration does not imply endorsement by the Attorney General. Financial and registration information may be obtained from the Michigan Department of Attorney General, Charitable Trust Section, P.O. Box 30214, Lansing, MI 48909.",
    mandatedReporter:
      'Our staff are mandated reporters under Michigan law. To report suspected child abuse or neglect, contact the Michigan Centralized Intake hotline at 1-855-444-3911, available 24/7.',
  },
} as const

/**
 * Stripe Merchant Payment Link Configuration
 * ---------------------------------------------------------------------------
 * Follows the same hosted Stripe Payment Link architecture as the client's
 * reference site (saisamajofsaginaw.com), keeping donations 100% PCI-compliant
 * with zero card data touching this server.
 *
 * TO ACTIVATE LIVE STRIPE PAYMENTS:
 * 1. Create a Payment Link in your Stripe Dashboard (https://dashboard.stripe.com/payment-links)
 *    with "Customer chooses what to pay" enabled (or create separate monthly & one-time links).
 * 2. Set VITE_STRIPE_PAYMENT_LINK (and optionally VITE_STRIPE_MONTHLY_LINK) in `.env`
 *    or replace the placeholder URLs below.
 */
export const STRIPE_CONFIG = {
  // Replace with HACS's live Stripe Payment Link (e.g., https://buy.stripe.com/xxxxxxxxxxxx)
  oneTimePaymentLink:
    (import.meta.env.VITE_STRIPE_PAYMENT_LINK as string | undefined) || '',
  monthlyPaymentLink:
    (import.meta.env.VITE_STRIPE_MONTHLY_LINK as string | undefined) ||
    (import.meta.env.VITE_STRIPE_PAYMENT_LINK as string | undefined) ||
    '',
  presetAmounts: [
    {
      amount: 25,
      label: '$25',
      impact: 'Supplies art materials and sketchbooks for one foster youth in Creative Arts.',
    },
    {
      amount: 50,
      label: '$50',
      impact: 'Funds academic tutoring materials and study resources for a month.',
    },
    {
      amount: 100,
      label: '$100',
      impact: 'Supports life-skills coaching and personal development workshops.',
    },
    {
      amount: 250,
      label: '$250',
      impact: 'Helps cover vocational trade tools or certification prep fees for a teen.',
    },
  ],
  fundDesignations: [
    'Where Most Needed (General Enrichment Fund)',
    'Creative Arts Programs',
    'Vocational Trades & Certification Prep',
    'Academic & Tutoring Support',
    'Life Skills & Self-Esteem Development',
    'Community Mentorship',
  ],
  checkPayableTo: "Halo Angels Children's Services",
  mailingAddress: 'Suite #404, 2751 E Jefferson Ave, Detroit, MI 48207',
} as const

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Our Programs', to: '/our-programs' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
  { label: 'Youth Portal', to: '/youth-portal' },
] as const

export const FOOTER_QUICK_LINKS = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Our Programs', to: '/our-programs' },
  { label: 'Get Involved', to: '/get-involved' },
  { label: 'Donate', to: '/donate' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
] as const

export const LEGAL_LINKS = [
  { label: 'Terms of Use', to: '/privacy-policy?tab=terms' },
  { label: 'Privacy Policy', to: '/privacy-policy?tab=privacy' },
  { label: 'Accessibility', to: '/privacy-policy?tab=accessibility' },
  { label: 'Charity Registration', to: '/privacy-policy?tab=charity' },
] as const
