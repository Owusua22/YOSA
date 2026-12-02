'use client';
import { useState } from 'react';
import Link from 'next/link';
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

  return (
    <>
      <header className="sticky top-0 z-40 bg-ink/95 text-white shadow-md backdrop-blur-md">
        <div className="mx-auto flex h-20 w-[91%] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 rounded-b-[38%] bg-white px-5 pb-4 pt-4 shadow-sm">
            <img src="/brand/yosa-wordmark.svg" alt="YOSA home" className="w-32" />
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-bold lg:flex" aria-label="Primary">
            {NAV.map(([label, href]) => (
              <Link key={label} href={href} className="hover:text-orange">
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className="hidden sm:inline-flex items-center gap-3 rounded-full border border-orange bg-orange p-1.5 pr-5 text-xs font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-orange/90"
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
              <img src="/brand/yosa-wordmark.svg" alt="YOSA" className="w-32" />
              <button type="button" aria-label="Close navigation" onClick={() => setMobile(false)}>
                <X />
              </button>
            </div>
            {NAV.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                onClick={() => setMobile(false)}
                className="border-b border-black/10 py-4 font-bold hover:text-orange"
              >
                {label}
              </Link>
            ))}
          </aside>
        </div>
      )}
    </>
  );
}
