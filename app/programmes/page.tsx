import Link from 'next/link';
import { Award, BookOpen, ChevronsRight, GraduationCap, HandHeart, Heart, ShieldCheck, Users } from 'lucide-react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { pillars } from '../content';

export const metadata = {
  title: 'Programmes | YOSA',
  description: 'Explore YOSA core programmes: Learning Support, Life Skills Development, Community Outreach, and the 6C Framework.',
};

export default function ProgrammesPage() {
  const imgs = [
    '/photos/library/img-20260701-wa0027.jpg',
    '/photos/library/img-1405.jpg',
    '/photos/library/img-1692.jpg',
  ];

  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-ink py-20 text-center text-white">
          <img src="/photos/library/img-1611.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="wrap relative z-10">
            <h1 className="heading text-white">Our Core Programmes</h1>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-xs font-semibold">
              <Link href="/" className="hover:text-orange">Home</Link>
              <span>»</span>
              <span className="text-orange">Programmes</span>
            </div>
          </div>
        </section>

        <section className="section bg-cream">
          <div className="wrap">
            <div className="mb-10 max-w-xl">
              <div className="eyebrow">What We Do</div>
              <h2 className="heading">Structured Support Across 10 Partner Schools</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {pillars.map((p, idx) => (
                <article key={p.key} className="rounded-[20px] border border-black/10 bg-white p-5">
                  <div className="relative mb-5">
                    <img src={imgs[idx]} alt={p.title} className="aspect-[3/2] w-full rounded-xl object-cover" />
                    <span className="absolute left-3 top-3 bg-orange px-3 py-1 text-[10px] font-bold text-white">
                      {p.label}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold leading-tight">{p.title}</h3>
                  <p className="mb-4 mt-2 text-xs text-gray-500">{p.intro}</p>
                  <ul className="space-y-2" aria-label={`${p.title} components`}>
                    {p.fns.map(([fnTitle]) => (
                      <li key={fnTitle} className="border-l-4 border-orange bg-[#f7f7f9] px-3 py-2 text-xs font-semibold text-ink">
                        {fnTitle}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-white">
          <div className="wrap">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <div className="flex justify-center">
                <span className="eyebrow">The YOSA Model &amp; 6C Framework</span>
              </div>
              <h2 className="heading">How the Model Works in Practice</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ['01', 'Competence', 'Developing practical and academic skills', GraduationCap],
                ['02', 'Confidence', 'Strengthening belief in personal capability', Award],
                ['03', 'Connection', 'Building healthy relationships with peers, educators, and family', Users],
                ['04', 'Character', 'Reinforcing responsibility and integrity', ShieldCheck],
                ['05', 'Care', 'Cultivating empathy and social awareness', Heart],
                ['06', 'Contribution', 'Encouraging active participation in community wellbeing', HandHeart],
              ].map(([num, title, desc, IconComp]: any) => (
                <div key={title} className="rounded-2xl border border-black/10 bg-[#f7f7f9] p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-orange text-white">
                      <IconComp size={22} />
                    </span>
                    <span className="text-xs font-extrabold text-orange">{num}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-2 text-xs text-gray-600">{desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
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
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
