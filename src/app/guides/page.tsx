import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Boca Raton FL Cleaning Guides | House Cleaning Tips & Local Pricing',
  description:
    'Local cleaning guides for Boca Raton, FL homeowners and renters. Learn house cleaning prices, how to book a maid service, deep cleaning tips, and move-out costs.',
  alternates: { canonical: 'https://cleaningbocaraton.com/guides' },
  openGraph: {
    title: 'Boca Raton FL Cleaning Guides | House Cleaning Tips & Local Pricing',
    description:
      'Practical cleaning guides for Boca Raton, FL. Pricing, booking, deep cleaning, move-out costs, and how to choose a local cleaning company.',
    url: 'https://cleaningbocaraton.com/guides',
    siteName: 'Cleaning Boca Raton',
    images: ['https://cleaningbocaraton.com/boca-raton-cleaning-homepage.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boca Raton FL Cleaning Guides | House Cleaning Tips & Local Pricing',
    description:
      'Practical cleaning guides for Boca Raton, FL homeowners and renters.',
    images: ['https://cleaningbocaraton.com/boca-raton-cleaning-homepage.webp'],
  },
};

const guides = [
  { href: '/guides/how-much-does-house-cleaning-cost-boca-raton-fl', title: 'How Much Does House Cleaning Cost in Boca Raton, FL? (2026)', blurb: 'Palm Beach County price bands by home size, frequency, and deep-clean scope.' },
  { href: '/guides/boca-raton-fl-house-cleaning-prices-packages', title: 'House Cleaning Packages in Boca Raton, FL (Weekly & Biweekly)', blurb: 'What recurring packages include for East Boca, West Boca, and nearby communities.' },
  { href: '/guides/airbnb-turnover-sla-boca-raton-fl', title: 'Airbnb Turnover SLA in Boca Raton, FL', blurb: 'Same-day guest turns, linen resets, and host QA for Boca short-term rentals.' },
  { href: '/guides/rough-vs-final-post-construction-cleaning-boca-raton-fl', title: 'Rough vs Final Post-Construction Cleaning in Boca Raton, FL', blurb: 'Rough, soft, and final cleans for remodes and new finishes.' },
  { href: '/guides/best-house-cleaning-services-boca-raton-fl', title: 'Best House Cleaning Services in Boca Raton FL', blurb: 'How to compare Boca cleaners on scope, insurance, and consistency.' },
  { href: '/guides/affordable-deep-cleaning-companies-boca-raton-fl', title: 'Affordable Deep Cleaning Companies Near Boca Raton FL', blurb: 'What a first deep clean should still cover when you are watching budget.' },
  { href: '/guides/how-to-book-professional-house-cleaner-boca-raton-fl', title: 'How to Book a Professional House Cleaner in Boca Raton FL', blurb: 'Gate codes, parking, pets, and scope notes that keep visits smooth.' },
  { href: '/guides/how-to-book-house-cleaner-boca-raton-fl', title: 'How to Book a House Cleaner in Boca Raton FL', blurb: 'From online quote to confirmed appointment in Boca Raton.' },
  { href: '/guides/how-to-book-professional-house-cleaner-boca-raton-fl-customer-reviews', title: 'How to Book a House Cleaner Using Customer Reviews', blurb: 'Review signals that predict reliable Palm Beach County service.' },
  { href: '/guides/top-rated-house-cleaning-companies-boca-raton-fl-reviews', title: 'Top-Rated House Cleaning Companies in Boca Raton FL with Customer Reviews', blurb: 'Reading local ratings without chasing perfect five-star theater.' },
  { href: '/guides/eco-friendly-house-cleaning-options-boca-raton-fl', title: 'Eco-Friendly House Cleaning Options Available in Boca Raton FL', blurb: 'Greener product choices for families, pets, and coastal homes.' },
  { href: '/guides/compare-house-cleaning-companies-boca-raton-fl-service-quality', title: 'Compare House Cleaning Companies in Boca Raton FL by Service Quality', blurb: 'Checklists, corrections, and insurance—beyond the cheapest bid.' },
  { href: '/guides/boca-raton-fl-house-cleaning-service-providers-quality', title: 'Boca Raton FL House Cleaning Service Providers by Quality', blurb: 'Quality markers for recurring routes in Palm Beach County.' },
  { href: '/guides/boca-raton-fl-move-out-cleaning-services-costs', title: 'Boca Raton FL Move-Out Cleaning Services and Costs', blurb: 'Deposit-focused vacancy cleans landlords actually inspect.' },
  { href: '/guides/boca-raton-fl-weekly-biweekly-house-cleaning-providers', title: 'Weekly & Biweekly House Cleaning in Boca Raton FL', blurb: 'Picking a cadence for humidity, guests, and busy households.' },
  { href: '/guides/best-house-cleaning-deals-discounts-boca-raton-fl', title: 'Best House Cleaning Deals and Discounts in Boca Raton FL', blurb: 'How to judge promotions without shrinking the checklist.' },
  { href: '/guides/apartment-deep-cleaning-boca-raton-fl', title: 'Apartment Deep Cleaning in Boca Raton FL', blurb: 'Condo and apartment deep cleans with building-access coordination.' },
  { href: '/guides/florida-humidity-deep-cleaning-boca-raton-waterfront-homes', title: 'Florida Humidity & Deep Cleaning for Boca Raton Waterfront Homes', blurb: 'Salt air, hard water, and moisture-aware deep cleaning near the Intracoastal.' },
];

const featured = [
  { href: '/guides/how-much-does-house-cleaning-cost-boca-raton-fl', label: 'cost guide' },
  { href: '/guides/boca-raton-fl-house-cleaning-prices-packages', label: 'packages guide' },
  { href: '/guides/airbnb-turnover-sla-boca-raton-fl', label: 'Airbnb turnover SLA' },
  { href: '/guides/boca-raton-fl-move-out-cleaning-services-costs', label: 'move-out costs' },
];

export default function Page() {
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cleaningbocaraton.com/' },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://cleaningbocaraton.com/guides' },
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Boca Raton FL Cleaning Guides',
    itemListElement: guides.map((g, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: g.title,
      url: `https://cleaningbocaraton.com${g.href}`,
    })),
  };

  return (
    <main className="pt-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <section className="bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Cleaning Guides for Boca Raton FL</h1>
          <p className="mt-4 text-slate-700 max-w-3xl leading-relaxed">
            Cleaning Boca Raton is a Palm Beach County cleaning company serving Boca Raton and nearby communities.
            These guides explain how house cleaning, deep cleaning, move-outs, and Airbnb turnovers work here—pricing
            logic, package scope, humidity and hard-water realities, and how to book without guessing.
          </p>
          <p className="mt-4 text-slate-700 max-w-3xl leading-relaxed">
            Most-read starting points: the{' '}
            {featured.map((item, index) => (
              <span key={item.href}>
                {index > 0 && (index === featured.length - 1 ? ', and ' : ', ')}
                <Link href={item.href} className="font-semibold text-blue-700 hover:underline">
                  {item.label}
                </Link>
              </span>
            ))}
            . Ready to schedule? Use our{' '}
            <Link href="/booking" className="font-semibold text-blue-700 hover:underline">
              online booking
            </Link>{' '}
            flow for an instant quote.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-slate-900">Palm Beach County focus</h2>
          <p className="mt-3 text-slate-700 leading-relaxed">
            Every article on this hub is written for Boca Raton and Palm Beach County homes—not Central Florida
            metros and not national templates with the city swapped in. Coastal humidity, AC dust, lanai grit, and
            hard-water film on fixtures show up again and again in real Boca jobs. East Boca condos, West Boca family
            homes, and gated communities each bring different access notes, parking rules, and cleaning priorities.
          </p>
          <p className="mt-3 text-slate-700 leading-relaxed">
            Our service area centers on Boca Raton neighborhoods and communities such as Mizner Park, Boca West,
            Boca Del Mar, East Boca, Spanish River, Woodfield, Whisper Walk, West Boca, and Royal Palm Yacht &amp;
            Country Club, with Deerfield Beach and broader Palm Beach County routes when scheduling allows. If your
            address sits just outside those corridors, ask when you request a quote—route density changes week to week.
          </p>

          <h2 className="mt-10 text-2xl font-bold text-slate-900">How booking and pricing usually work</h2>
          <p className="mt-3 text-slate-700 leading-relaxed">
            A useful Boca quote needs bedrooms, bathrooms, approximate square footage, current condition, pets, and
            whether you want a standard maintenance clean or a first deep clean. Weekly visits cost less per visit than
            biweekly for the same home because less builds up between appointments. Move-outs and Airbnb turns price
            differently because kitchens, baths, and restocking work expand the checklist.
          </p>
          <p className="mt-3 text-slate-700 leading-relaxed">
            Online booking is the fastest path:{' '}
            <Link href="/booking" className="font-semibold text-blue-700 hover:underline">
              get a price and pick a date
            </Link>
            , share access notes (gate codes, parking, pets), and confirm scope. Prefer email first? Reach{' '}
            <a href="mailto:hello@cleaningbocaraton.com" className="font-semibold text-blue-700 hover:underline">
              hello@cleaningbocaraton.com
            </a>
            . For service pages, see{' '}
            <Link href="/house-cleaning" className="font-semibold text-blue-700 hover:underline">
              house cleaning
            </Link>
            ,{' '}
            <Link href="/airbnb-cleaning" className="font-semibold text-blue-700 hover:underline">
              Airbnb cleaning
            </Link>
            , and{' '}
            <Link href="/move-in-move-out-cleaning" className="font-semibold text-blue-700 hover:underline">
              move-out cleaning
            </Link>
            .
          </p>

          <h2 className="mt-10 text-2xl font-bold text-slate-900">FAQ for Boca Raton readers</h2>
          <dl className="mt-4 space-y-6">
            <div>
              <dt className="font-semibold text-slate-900">Do you only serve Palm Beach County?</dt>
              <dd className="mt-2 text-slate-700 leading-relaxed">
                Yes—our marketing and routes focus on Boca Raton and Palm Beach County communities listed above. We
                do not present Seminole County or Orlando-area service as part of this brand.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">What should I clean before the crew arrives?</dt>
              <dd className="mt-2 text-slate-700 leading-relaxed">
                Clear counters and floors of clutter when you can, secure pets, and leave notes for fragile items or
                rooms to skip. You do not need to pre-scrub; that is what the visit is for.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Is a deep clean required before weekly service?</dt>
              <dd className="mt-2 text-slate-700 leading-relaxed">
                Often yes if the home has not had professional cleaning in months. A first deep clean resets
                baseboards, tracks, fans, and buildup so weekly or biweekly maintenance stays predictable afterward.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">Can property managers book recurring turns?</dt>
              <dd className="mt-2 text-slate-700 leading-relaxed">
                Yes. Share checkout and check-in windows, lockbox or smart-lock details, and linen expectations. The{' '}
                <Link
                  href="/guides/airbnb-turnover-sla-boca-raton-fl"
                  className="font-semibold text-blue-700 hover:underline"
                >
                  Airbnb SLA guide
                </Link>{' '}
                explains timing math hosts use in Boca.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">All Boca Raton cleaning guides</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {guides.map((g) => (
            <Link key={g.href} href={g.href} className="rounded-lg border p-5 hover:bg-slate-50">
              <h3 className="text-lg font-semibold">{g.title}</h3>
              <p className="mt-2 text-slate-700">{g.blurb}</p>
              <p className="mt-3 text-sm font-medium text-blue-700">Read the full guide →</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
