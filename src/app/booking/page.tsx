import { Suspense } from 'react';
import { Calculator } from 'lucide-react';
import PriceCalculatorServer from '@/components/PriceCalculatorServer';
import Link from 'next/link';

export const metadata = {
  title: 'Book Cleaning Service Online | Instant Price & Booking',
  description:
    'Book house cleaning or maid service online in Boca Raton, FL. Get instant quotes, choose services, and schedule your appointment in 60 seconds.',
  alternates: { canonical: 'https://cleaningbocaraton.com/booking' },
  openGraph: {
    title: 'Book Cleaning Service Online',
    description:
      'Book your cleaning service online in Boca Raton, FL. Get instant quotes and schedule your appointment.',
    type: 'website',
    url: 'https://cleaningbocaraton.com/booking',
  },
  twitter: {
    card: 'summary',
    title: 'Book Cleaning Service Online',
    description:
      'Book your cleaning service online in Boca Raton, FL. Get instant quotes and schedule your appointment.',
  },
};

const processSteps = [
  {
    title: 'Tell us about the home',
    body: 'Bedrooms, bathrooms, approximate square footage, and service type (standard, deep, move-out, or Airbnb turnover) set the labor band for Boca Raton and Palm Beach County homes.',
  },
  {
    title: 'See instant pricing',
    body: 'The calculator returns a clear estimate before you commit. Frequency matters: weekly visits usually cost less per visit than biweekly because less soil builds between cleans.',
  },
  {
    title: 'Share access notes',
    body: 'Gate codes, parking, pets, alarm instructions, and rooms to skip keep the first visit on time—especially in gated communities and condo buildings.',
  },
  {
    title: 'Confirm and prepare',
    body: 'You receive confirmation with arrival window guidance. Clear clutter from counters and floors when you can; you do not need to pre-scrub bathrooms or kitchens.',
  },
];

const faqs = [
  {
    q: 'Which Boca Raton areas can I book?',
    a: 'We book residential and specialty cleans across Boca Raton communities such as East Boca, West Boca, Mizner Park, Boca West, Boca Del Mar, Spanish River, Woodfield, Whisper Walk, and nearby Palm Beach County addresses including Deerfield Beach when routes allow.',
  },
  {
    q: 'How long does online booking take?',
    a: 'Most customers finish pricing and scheduling in a few minutes. If your home needs a custom scope (heavy construction dust, large estate, or multi-unit turn), email hello@cleaningbocaraton.com with photos and address details.',
  },
  {
    q: 'Do I need a deep clean before weekly service?',
    a: 'If the home has not had professional cleaning recently, a first deep clean resets buildup so weekly or biweekly maintenance stays predictable. The calculator lets you choose the right starting service.',
  },
  {
    q: 'What if I am booking for an Airbnb or move-out?',
    a: 'Select the matching service type and note checkout or key-return timing. For turnover timing detail, read our Airbnb SLA guide; for vacancy checklists, see the move-out costs guide.',
  },
];

export default function BookingPage() {
  return (
    <>
      <div className="fixed inset-0 z-[100] bg-gray-50 flex flex-col h-[100dvh] md:relative md:z-auto md:h-auto md:bg-transparent md:block pt-0 md:pt-20">

        {/* --- Desktop Hero Header --- */}
        <section className="hidden md:block bg-primary py-12 border-b shrink-0">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl text-white mb-3">Book cleaning online</h1>
              <p className="text-lg text-white/75">Get instant pricing and schedule your appointment in minutes.</p>
            </div>
          </div>
        </section>

        {/* --- Calculator Section --- */}
        <section className="flex-1 flex flex-col bg-gray-50 md:bg-white md:py-12 overflow-hidden">
          <div className="container mx-auto px-0 md:px-4 flex-1 flex flex-col h-full">
            <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col h-full">

              <div className="flex-1 flex flex-col bg-transparent md:bg-white md:rounded-2xl md:shadow-2xl md:border md:border-gray-100 overflow-hidden">
                {/* Desktop Calculator Header */}
                <div className="hidden md:block bg-primary px-6 lg:px-8 py-6 shrink-0">
                  <div className="flex items-center justify-center gap-4">
                    <div className="bg-white/20 p-3 rounded-lg">
                      <Calculator className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-center">
                      <h2 className="font-display text-2xl lg:text-3xl text-white">Get your instant quote</h2>
                      <p className="text-white/80 text-lg">Professional pricing in 3 easy steps</p>
                    </div>
                  </div>
                </div>

                {/* Calculator Content */}
                <div id="price-calculator" className="flex-1 flex flex-col min-h-0 w-full p-0 lg:p-8">
                  <Suspense fallback={<div className="py-12 text-center text-gray-500">Loading booking options...</div>}>
                    <PriceCalculatorServer />
                  </Suspense>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>

      <section className="hidden md:block bg-white border-t">
        <div className="container mx-auto px-4 py-14 max-w-4xl">
          <h2 className="font-display text-3xl text-gray-900">How online booking works in Boca Raton</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Cleaning Boca Raton books house cleaning, deep cleans, move-outs, and Airbnb turnovers for Palm Beach
            County homes. The calculator above is the same path our office uses to size labor—no surprise surge
            pricing and no need to call for a first estimate.
          </p>
          <ol className="mt-8 grid gap-6 md:grid-cols-2">
            {processSteps.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-gray-100 p-5">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-2 text-gray-700 leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-14 font-display text-3xl text-gray-900">Booking FAQ</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-gray-900">{item.q}</dt>
                <dd className="mt-2 text-gray-700 leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 text-gray-700 leading-relaxed">
            Prefer to read before you book? Browse our{' '}
            <Link href="/guides" className="font-semibold text-primary hover:underline">
              Boca Raton cleaning guides
            </Link>
            , including the{' '}
            <Link
              href="/guides/how-much-does-house-cleaning-cost-boca-raton-fl"
              className="font-semibold text-primary hover:underline"
            >
              cost guide
            </Link>{' '}
            and{' '}
            <Link
              href="/guides/airbnb-turnover-sla-boca-raton-fl"
              className="font-semibold text-primary hover:underline"
            >
              Airbnb turnover SLA
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
