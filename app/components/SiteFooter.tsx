import Link from 'next/link';
import { ArrowRight, ExternalLink, Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { site } from '../content';

export function SiteFooter() {
  return (
    <footer className="relative bg-ink text-white">
      <div className="wrap grid gap-6 rounded-b-2xl bg-orange px-8 py-7 md:grid-cols-[1.4fr_1fr_1fr]">
        {[
          [MapPin, 'Address', site.address, null],
          [Mail, 'Send Email', site.email, `mailto:${site.email}`],
          [Phone, 'Call Us', site.phone, `tel:${site.phone.replace(/\s+/g, '')}`],
        ].map(([IconComp, label, value, href]: any) => (
          <div className="flex items-center gap-3" key={label}>
            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/30">
              <span className="grid size-8 place-items-center rounded-full bg-white text-orange">
                <IconComp size={16} />
              </span>
            </span>
            <div>
              <span className="text-[10px] text-white/80">{label}</span>
              <p className="text-xs font-bold">{href ? <a href={href}>{value}</a> : value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.1fr_.7fr_1.1fr_1.1fr]">
        <div>
          <img src="/brand/yosa-logo-white.svg" alt="YOSA" className="mb-6 w-40" />
          <p className="mb-6 text-xs text-white/60">
            Youth Opportunities South Africa, empowering learners in under-resourced schools through education, life skills, and community care.
          </p>
          <div className="flex gap-2">
            {[Globe, Share2, ExternalLink].map((IconComp, i) => (
              <a
                href={site.social[i]?.href || '/#contact'}
                aria-label={['Facebook', 'Instagram', 'YouTube'][i]}
                key={i}
                className="rounded border border-white/20 p-2 hover:bg-orange"
              >
                <IconComp size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Quick Links</h3>
          <div className="mb-6 h-0.5 w-16 bg-orange" />
          {[
            ['About Us', '/about'],
            ['Our Programmes', '/programmes'],
            ['Our Impact', '/impact'],
            ['Impact Gallery', '/gallery'],
            ['Newsletters', '/newsletters'],
            ['Contact Us', '/contact'],
          ].map(([t, h]) => (
            <Link href={h} key={t} className="mb-3 flex items-center gap-2 text-xs text-white/70 hover:text-orange">
              <ArrowRight size={12} />
              {t}
            </Link>
          ))}
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Registration</h3>
          <div className="mb-6 h-0.5 w-16 bg-orange" />
          <p className="text-xs text-white/70">Reg: {site.reg}</p>
          <p className="mt-2 text-xs text-white/70">Sekwati Primary School, 752 Metlatoe Street, Molapo, Soweto, 1818</p>
        </div>

        <div>
          <h3 className="mb-6 text-xl font-bold">Contact Us</h3>
          <div className="mb-6 h-0.5 w-16 bg-orange" />
          <a href={`mailto:${site.email}`} className="mb-3 flex items-center gap-2 text-xs">
            <Mail size={14} />
            {site.email}
          </a>
          <a href="tel:+27630712093" className="mb-3 flex items-center gap-2 text-xs">
            <Phone size={14} />
            +27 63 071 2093
          </a>
          <a href="tel:+27761186382" className="mb-5 flex items-center gap-2 text-xs">
            <Phone size={14} />
            +27 76 118 6382
          </a>
        </div>
      </div>

      <div className="bg-orange py-5">
        <div className="wrap flex flex-wrap justify-between gap-3 text-[10px]">
          <span>© {new Date().getFullYear()} Youth Opportunities South Africa (YOSA). All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
