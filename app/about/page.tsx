import Link from 'next/link';
import {
  Check,
  ChevronsRight,
  Gift,
  HandHeart,
  Heart,
  Phone,
  Quote,
  Star,
  Users,
} from 'lucide-react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';
import { testimonials } from '../content';

export const metadata = {
  title: 'About Us | YOSA',
  description:
    'Learn about Youth Opportunities South Africa (YOSA), our history since 2015, our 6C Positive Youth Development model, and our Board of Governors.',
};

const BOARD = [
  { name: 'Dr Astonishment Mapurisa', role: 'YOSA Founder', initials: 'AM' },
  {
    name: 'Prof Thobeka S Nkomo',
    role: 'Associate Professor of Social Work at University of the Witwatersrand',
    initials: 'TN',
  },
  {
    name: 'Garth Smith',
    role: 'Executive Leader | Business Transformation | Technology | Financial Services',
    initials: 'GS',
  },
  {
    name: 'Susy James',
    role: 'Former Qantas Airways staff member who is a long-time friend of YOSA',
    initials: 'SJ',
  },
  {
    name: 'Brolin Castellino',
    role: 'Qantas Airline Pilot and Fintech Entrepreneur',
    initials: 'BC',
  },
  {
    name: 'Jennifer van Oerle (Chairperson)',
    role: 'Chief Operating Officer, Discovery Invest',
    initials: 'JO',
  },
  {
    name: 'Vusi Mashiloane',
    role: 'Board of Governors Member',
    initials: 'VM',
  },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* 1. Page Banner */}
        <section className="relative overflow-hidden bg-ink py-24 text-center text-white">
          <img
            src="/photos/hero.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="wrap relative z-10">
            <h1 className="heading text-white">About Us</h1>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-xs font-semibold">
              <Link href="/" className="hover:text-orange">
                Home
              </Link>
              <span>»</span>
              <span className="text-orange">About Us</span>
            </div>
          </div>
        </section>

        {/* 2. Heart-Shaped About Section */}
        <section className="section">
          <div className="wrap grid items-center gap-14 md:grid-cols-2">
            <div className="relative mx-auto w-full max-w-[520px]">
              <svg viewBox="0 0 540 500" className="block h-auto w-full" role="img" aria-label="YOSA team and learners">
                <defs>
                  <clipPath id="yosa-heart-clip">
                    <path d="M280,445 C280,445 55,310 55,165 C55,88 115,32 188,32 C232,32 265,55 280,88 C295,55 328,32 372,32 C445,32 505,88 505,165 C505,310 280,445 280,445 Z" />
                  </clipPath>
                  <clipPath id="yosa-inset-circle">
                    <circle cx="178" cy="175" r="76" />
                  </clipPath>
                </defs>
                {/* Soft peach/pink paint splash behind bottom-left */}
                <path
                  d="M12,275 C35,330 85,365 145,390 C190,410 235,435 265,470 C210,485 130,475 75,430 C25,388 2,325 12,275 Z"
                  fill="#EFBDBF"
                  opacity="0.75"
                />
                {/* Main heart photo */}
                <image
                  href="/photos/library/img-1405.jpg"
                  x="50"
                  y="28"
                  width="460"
                  height="425"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#yosa-heart-clip)"
                />
                {/* Orange ribbon & 10+ Years Of Impact badge clipped inside heart */}
                <g clipPath="url(#yosa-heart-clip)">
                  <path
                    d="M85,205 C85,115 155,65 235,105 C285,130 335,105 385,65 C445,20 510,75 495,145 C475,200 390,210 330,175 C270,140 235,235 260,365 L215,435 C150,360 85,295 85,205 Z"
                    fill="#F15822"
                  />
                  <image
                    href="/photos/library/img-1384.jpg"
                    x="100"
                    y="98"
                    width="156"
                    height="156"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#yosa-inset-circle)"
                  />
                  <text x="415" y="132" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="800">
                    10+
                  </text>
                  <text x="415" y="156" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600">
                    Years Of Impact
                  </text>
                </g>
              </svg>
            </div>

            <div>
              <div className="eyebrow">About YOSA</div>
              <h2 className="heading">Cultivating School Communities Where Young People Thrive</h2>
              <p className="mb-4 mt-5 text-sm text-gray-600">
                YOSA exists to cultivate school communities where young people are equipped to realise their potential and become agents of positive change. By embedding psychosocial support, leadership development, academic enrichment and family engagement directly into partner schools and the YOSA Centre, we strengthen the environments that shape young people.
              </p>
              <p className="mb-6 text-sm text-gray-600">
                We are driven by the conviction that meaningful transformation occurs when education, wellbeing and character development are intentionally aligned.
              </p>
              <div className="mb-7 flex flex-wrap items-center gap-5">
                <div>
                  <h3 className="mb-3 flex items-center gap-3 text-xl font-bold">
                    <span className="grid size-11 place-items-center rounded-2xl bg-orange text-white">
                      <Heart />
                    </span>
                    The YOSA Model &amp; 6C Framework
                  </h3>
                  <p className="flex items-center gap-2 text-xs">
                    <Check size={15} className="text-orange" /> Competence, Confidence, Connection, Character, Care &amp; Contribution
                  </p>
                </div>
                <img src="/photos/library/img-1593.jpg" className="h-16 w-48 rounded-full object-cover" alt="YOSA facilitators" />
              </div>
              <div className="flex flex-wrap items-center gap-7">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-3 rounded-full border border-orange bg-orange p-1.5 pr-5 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-orange/90"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-white text-orange">
                    <ChevronsRight size={16} />
                  </span>
                  Partner With Us
                </Link>
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full border">
                    <Phone size={18} />
                  </span>
                  <div className="text-xs">
                    <p className="text-gray-500">Call Any Time</p>
                    <a href="tel:+27630712093" className="font-extrabold">
                      +27 63 071 2093
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 4-Circle Reach Stats with Hover Image Reveal */}
        <section className="section bg-ink pattern">
          <div className="wrap grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              [Users, '7,000+', 'People directly supported', '/photos/library/img-1384.jpg'],
              [HandHeart, '10', 'Soweto junior & high schools', '/photos/library/img-1611.jpg'],
              [Gift, '150', 'Children in after-school care', '/photos/library/img-1405.jpg'],
              [Heart, '13', 'Child-headed households', '/photos/library/img-1692.jpg'],
            ].map(([IconComp, n, t, img]: any) => (
              <div
                key={n}
                className="group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-full border border-white/20 p-4 text-white transition hover:border-orange"
              >
                <img
                  src={img}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-300 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-ink/65 opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="relative z-10 flex flex-col items-center">
                  <IconComp size={42} strokeWidth={1.3} />
                  <strong className="my-4 font-heading text-4xl">{n}</strong>
                  <span className="text-center text-[11px]">{t}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Our Organization History */}
        <section className="section bg-ink pt-0 text-white pattern">
          <div className="wrap">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="eyebrow">Our Organization History</div>
                <h2 className="heading text-white">YOSA: Changing the world; one person at a time</h2>
              </div>
              <Link
                href="/newsletters"
                className="inline-flex items-center gap-3 rounded-full border border-orange bg-orange p-1.5 pr-5 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-orange/90"
              >
                <span className="grid size-8 place-items-center rounded-full bg-white text-orange">
                  <ChevronsRight size={16} />
                </span>
                Reports &amp; Newsletters
              </Link>
            </div>

            <div className="grid items-center gap-8 rounded-3xl bg-white p-6 text-ink md:grid-cols-[0.95fr_1.05fr] md:p-10">
              <img
                src="/photos/careers-visit.jpg"
                alt="YOSA learners and facilitators"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div>
                <h3 className="text-2xl font-bold">Our History &amp; Purpose</h3>
                <p className="mt-4 text-sm text-gray-600">
                  Founded by Dr. Astonishment Mapurisa in 2015, Youth Opportunities South Africa (YOSA) began with a clear commitment: to walk alongside learners in under-resourced Soweto schools and address the root causes of behavioural risk, academic disengagement, and poverty.
                </p>
                <p className="mt-4 text-sm text-gray-600">
                  Through long-term partnerships with 10 Soweto schools, families, and community leaders, YOSA has grown into a structured Positive Youth Development organisation reaching over 7,000 learners with academic support, psychosocial care, and digital skills.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Our Leadership & Governance (Board of Governors) */}
        <section id="leadership" className="section bg-[#f4f4f4]">
          <div className="wrap">
            <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
              <div>
                <div className="eyebrow">Our Leadership &amp; Governance</div>
                <h2 className="heading">YOSA Board of Governors</h2>
                <p className="mt-4 text-sm text-gray-600">
                  Leadership is committed to structured oversight and evidence-based delivery, operating with a clear governance framework aligned to partner and stakeholder expectations.
                </p>
              </div>
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <strong className="mb-3 block text-sm font-bold text-ink">Accountability is reinforced through:</strong>
                <div className="grid grid-cols-1 gap-2 text-xs text-gray-600 sm:grid-cols-2">
                  <span className="flex items-center gap-2"><Check size={14} className="text-orange" /> Regular reporting</span>
                  <span className="flex items-center gap-2"><Check size={14} className="text-orange" /> Partner-aligned data presentation</span>
                  <span className="flex items-center gap-2"><Check size={14} className="text-orange" /> Programme monitoring systems</span>
                  <span className="flex items-center gap-2"><Check size={14} className="text-orange" /> Transparent outcome communication</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {BOARD.map((m, i) => (
                <article
                  key={m.name}
                  className={`rounded-2xl bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 ${
                    i % 2 === 0 ? 'lg:translate-y-4' : ''
                  }`}
                >
                  <div className="mx-auto mb-4 grid size-20 place-items-center rounded-full bg-orange/15 text-xl font-extrabold text-orange">
                    {m.initials}
                  </div>
                  <h3 className="text-base font-bold leading-snug text-ink">{m.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-500">{m.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Full-Width CTA Banner */}
        <section className="relative overflow-hidden bg-ink py-28 text-center text-white">
          <img
            src="/photos/library/img-1611.jpg"
            alt="YOSA learners"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" />
          <svg
            viewBox="0 0 180 260"
            className="pointer-events-none absolute -left-4 top-1/2 h-56 w-40 -translate-y-1/2 text-orange opacity-90"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0,20 C45,10 90,45 120,90 C150,135 165,180 130,225 C95,260 35,245 0,220 Z" />
          </svg>
          <div className="wrap relative z-10 max-w-2xl">
            <div className="flex justify-center">
              <span className="eyebrow text-orange">Support Young Change Agents</span>
            </div>
            <h2 className="heading text-white">Children &amp; Youth Need Your Partnership Today</h2>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-orange bg-orange p-1.5 pr-6 text-xs font-extrabold text-white transition hover:bg-orange/90"
              >
                <span className="grid size-8 place-items-center rounded-full bg-white text-orange">
                  <ChevronsRight size={16} />
                </span>
                Partner With Us
              </Link>
            </div>
          </div>
          <svg
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-8 w-full text-white"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0,48 L0,24 Q36,0 72,24 T144,24 T216,24 T288,24 T360,24 T432,24 T504,24 T576,24 T648,24 T720,24 T792,24 T864,24 T936,24 T1008,24 T1080,24 T1152,24 T1224,24 T1296,24 T1368,24 T1440,24 L1440,48 Z" />
          </svg>
        </section>

        {/* 7. Testimonials */}
        <section className="section bg-[#f4f4f4]">
          <div className="wrap">
            <div className="mx-auto mb-10 max-w-lg text-center">
              <div className="flex justify-center">
                <span className="eyebrow">Testimonials</span>
              </div>
              <h2 className="heading">What People Say About Us</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials
                .filter((t) => !t.pending)
                .map((t, n) => (
                  <article key={n} className="rounded-xl bg-white p-7 shadow-sm">
                    <div className="mb-5 flex gap-1 text-amber-500">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mb-6 text-sm text-gray-500">&ldquo;{t.quote}&rdquo;</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="grid size-11 place-items-center rounded-full bg-orange/15 text-xs font-bold text-orange">
                          {(t.by || 'YO').slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold">{t.by}</h3>
                          <span className="text-[10px] text-gray-500">{t.role}</span>
                        </div>
                      </div>
                      <Quote size={30} className="text-orange" />
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
