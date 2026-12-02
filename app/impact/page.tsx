import Link from 'next/link';
import { ChevronsRight, Gift, HandHeart, Heart, Users } from 'lucide-react';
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
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <div className="flex justify-center">
                <span className="eyebrow">Measurable Change</span>
              </div>
              <h2 className="heading">From opportunity to measurable impact.</h2>
              <p className="mt-4 text-sm text-gray-600">
                Real, sustained outcomes across our 10 partner schools in Soweto, tracked year-on-year alongside educators and families.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['/photos/library/img-1405.jpg', '33 → 1', 'Teenage pregnancies (2018 to 2025)'],
                ['/photos/library/img-1573.jpg', '43 → 3', 'Substance abuse incidents'],
                ['/photos/careers-visit.jpg', '160+', 'University acceptances'],
                ['/photos/library/img-1611.jpg', '7,000+', 'Learners reached across 10 schools'],
              ].map(([img, stat, label]) => (
                <article key={label} className="overflow-hidden rounded-2xl border border-black/10 bg-[#f7f7f9] shadow-sm">
                  <div className="h-48 overflow-hidden">
                    <img src={img} alt={label} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-6">
                    <strong className="block text-3xl font-extrabold text-orange">{stat}</strong>
                    <p className="mt-2 text-xs font-semibold text-ink">{label}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-ink pattern">
          <div className="wrap grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              [Users, '7,000+', 'People directly supported'],
              [HandHeart, '10', 'Soweto junior & high schools'],
              [Gift, '150', 'Children in after-school care'],
              [Heart, '13', 'Child-headed households'],
            ].map(([IconComp, n, t]: any) => (
              <div
                key={n}
                className="flex aspect-square flex-col items-center justify-center rounded-full border border-white/20 p-4 text-white"
              >
                <IconComp size={42} strokeWidth={1.3} />
                <strong className="my-4 font-heading text-4xl">{n}</strong>
                <span className="text-center text-[11px]">{t}</span>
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
