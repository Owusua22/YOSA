import Link from 'next/link';
import { ArrowRight, ChevronsRight, Gift, HandHeart, Heart, Users } from 'lucide-react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';

export const metadata = {
  title: 'Our Impact | YOSA',
  description: 'Measurable outcomes and community impact across YOSA partner schools in Soweto.',
};

export default function ImpactPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-ink py-20 text-center text-white">
          <img src="/photos/impact.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="wrap relative z-10">
            <h1 className="heading text-white">Our Impact</h1>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-xs font-semibold">
              <Link href="/" className="hover:text-orange">Home</Link>
              <span>»</span>
              <span className="text-orange">Our Impact</span>
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="wrap">
            <div className="mx-auto mb-8 max-w-2xl text-center">
              <h2 className="heading">Our Impact</h2>
              <p className="mt-3 text-base font-medium text-gray-600">
                Where we began. How far we&apos;ve come.
              </p>
            </div>
            <div className="mb-10 border-t border-black/10" />

            <div className="grid gap-8 md:grid-cols-3">
              {[
                [
                  '/photos/library/img-1405.jpg',
                  'Reducing teenage pregnancy',
                  'Our journey towards healthier, brighter futures.',
                ],
                [
                  '/photos/careers-visit.jpg',
                  'Empowering through technology',
                  'Opening doors to digital education and opportunity.',
                ],
                [
                  '/photos/library/img-1611.jpg',
                  'Strengthening education',
                  'Empowering educators to inspire the next generation.',
                ],
              ].map(([img, title, desc]) => (
                <article key={title} className="group">
                  <div className="mb-4 overflow-hidden rounded-2xl">
                    <img
                      src={img}
                      alt={title}
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm text-gray-500">{desc}</p>
                  <a
                    href="#progress"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-orange"
                  >
                    See our progress <ArrowRight size={15} />
                  </a>
                </article>
              ))}
            </div>

            <div id="progress" className="mt-16 grid gap-6 rounded-3xl bg-[#f4f4f4] p-8 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-bold text-ink">Measurable School Outcomes (2018 to 2025)</h3>
                <div className="mt-5 space-y-4">
                  {[
                    ['Teenage pregnancy reduction', '97% reduction (33 → 1)', '97%'],
                    ['Substance abuse incident reduction', '93% reduction (43 → 3)', '93%'],
                    ['Tertiary & university placement', '160+ acceptances', '85%'],
                  ].map(([title, sub, pct]) => (
                    <div key={title}>
                      <div className="mb-1.5 flex justify-between text-xs font-bold">
                        <span>{title}</span>
                        <span className="text-orange">{sub}</span>
                      </div>
                      <div className="h-2 rounded-full bg-black/10">
                        <div className="h-full rounded-full bg-orange" style={{ width: pct }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-lg font-bold text-ink">Consistent, Accountable Delivery</h3>
                <p className="mt-3 text-xs text-gray-600">
                  Every programme is tracked through regular reporting, partner-aligned data presentation, programme monitoring systems, and transparent outcome communication across 10 partner schools in Soweto.
                </p>
                <div className="mt-5">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-3 rounded-full border border-orange bg-orange p-1.5 pr-5 text-xs font-extrabold text-white"
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-white text-orange">
                      <ChevronsRight size={16} />
                    </span>
                    Explore History &amp; Governance
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-ink pattern">
          <div className="wrap grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              [Users, '7,000+', 'People directly supported', '/photos/library/img-1384.jpg'],
              [HandHeart, '10', 'Soweto junior & high schools', '/photos/library/img-1405.jpg'],
              [Gift, '150', 'Children in after-school care', '/photos/library/img-1611.jpg'],
              [Heart, '13', 'Child-headed households', '/photos/library/img-1692.jpg'],
            ].map(([IconComp, n, t, bg]: any) => (
              <div
                key={n}
                className="group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-full border border-white/20 p-4 text-white transition hover:border-orange"
              >
                <img
                  src={bg}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition duration-300 group-hover:opacity-30"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <IconComp size={42} strokeWidth={1.3} />
                  <strong className="my-4 font-heading text-4xl">{n}</strong>
                  <span className="text-center text-[11px]">{t}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-orange bg-orange p-1.5 pr-5 text-xs font-extrabold text-white"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-orange">
                <ChevronsRight size={16} />
              </span>
              Partner With Us
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
