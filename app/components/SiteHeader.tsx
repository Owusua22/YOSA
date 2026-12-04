'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronsRight, Menu, X } from 'lucide-react';

const NAV = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Programmes', '/programmes'],
  ['Our Impact', '/impact'],
  ['Gallery', '/gallery'],
  ['Newsletters', '/newsletters'],
  ['Contact', '/contact'],
] as const;

export function SiteHeader() {
  const [mobile, setMobile] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-20 w-[91%] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 rounded-b-[38%] bg-white px-4 pb-3 pt-3 shadow-sm">
            <img src="/brand/yosa-wordmark.svg" alt="YOSA home" className="w-24" />
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-bold lg:flex">
            {NAV.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`transition hover:text-orange ${
                  isActive(href) ? 'text-orange underline decoration-2 underline-offset-8' : 'text-white'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden items-center gap-3 rounded-full border border-orange bg-orange p-1.5 pr-5 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-orange/90 sm:inline-flex"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white text-orange">
                <ChevronsRight size={16} />
              </span>
              Partner With Us
            </Link>
            <button
              type="button"
              className="lg:hidden"
              aria-label="Open navigation"
              onClick={() => setMobile(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      {mobile && (
        <div className="fixed inset-0 z-50 bg-black/60" onClick={() => setMobile(false)}>
          <aside
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 flex h-full w-80 flex-col bg-white p-7 text-ink"
          >
            <div className="mb-8 flex items-center justify-between">
              <img src="/brand/yosa-wordmark.svg" alt="YOSA" className="w-24" />
              <button type="button" aria-label="Close navigation" onClick={() => setMobile(false)}>
                <X />
              </button>
            </div>
            {NAV.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobile(false)}
                className={`border-b border-black/10 py-4 font-bold ${
                  isActive(href) ? 'text-orange' : 'text-ink hover:text-orange'
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobile(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-orange px-6 py-3 text-xs font-extrabold text-white"
            >
              Partner With Us
            </Link>
          </aside>
        </div>
      )}
    </>
  );
}
