'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '' });
  const [sent, setSent] = useState(false);

  return (
    <>
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-ink py-20 text-center text-white">
          <img src="/photos/careers-visit.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="wrap relative z-10">
            <h1 className="heading text-white">Contact Us</h1>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-xs font-semibold">
              <Link href="/" className="hover:text-orange">Home</Link>
              <span>»</span>
              <span className="text-orange">Contact</span>
            </div>
          </div>
        </section>

        <section className="section bg-[#f4f4f4]">
          <div className="wrap grid gap-12 lg:grid-cols-2">
            <div>
              <div className="eyebrow">Contact Us</div>
              <h2 className="heading">Get in Touch</h2>
              <p className="mt-4 text-sm text-gray-600">
                <strong>Mondays to Fridays</strong> · 09:00am to 5:00pm
              </p>
              <div className="mt-6">
                <a
                  href="https://wa.me/27630712093"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-orange px-6 py-3 text-xs font-extrabold text-white transition hover:bg-orange/90"
                >
                  <MessageCircle size={16} /> Message us on WhatsApp
                </a>
              </div>

              <div className="mt-8 space-y-4 rounded-2xl bg-white p-7 shadow-sm">
                <p className="text-sm font-bold text-ink">Youth Opportunities South Africa</p>
                <p className="flex items-start gap-3 text-xs text-gray-600">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-orange" />
                  Sekwati Primary School, 752 Metlatoe Street, Molapo, Soweto, 1818, South Africa
                </p>
                <p className="flex items-center gap-3 text-xs text-gray-600">
                  <Mail size={16} className="shrink-0 text-orange" />
                  <a href="mailto:info@youthopportunitiessa.org" className="hover:text-orange">
                    info@youthopportunitiessa.org
                  </a>
                </p>
                <p className="flex items-center gap-3 text-xs text-gray-600">
                  <Phone size={16} className="shrink-0 text-orange" />
                  <a href="tel:+27630712093" className="hover:text-orange">+27 63 071 2093</a>
                  <span>·</span>
                  <a href="tel:+27761186382" className="hover:text-orange">+27 76 118 6382</a>
                </p>
              </div>
            </div>

            <form
              className="rounded-2xl bg-white p-8 shadow-sm"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setForm({ name: '', email: '', mobile: '' });
              }}
            >
              <h3 className="mb-2 text-xl font-bold text-ink">Send an Enquiry</h3>
              <p className="mb-6 text-xs text-gray-500">
                If you have any enquiries or questions, leave your details here, and we will contact you as soon as possible.
              </p>
              {sent && (
                <div className="mb-4 rounded-xl bg-orange/10 p-3 text-xs font-semibold text-orange">
                  Thank you! Your enquiry has been received.
                </div>
              )}
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-ink">Name*</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm outline-orange"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-ink">Email*</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.org"
                    className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm outline-orange"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-ink">Mobile</label>
                  <input
                    type="tel"
                    value={form.mobile}
                    onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                    placeholder="+27 ..."
                    className="w-full rounded-xl border border-black/15 px-4 py-3 text-sm outline-orange"
                  />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="rounded-full bg-orange px-7 py-3 text-xs font-extrabold text-white transition hover:bg-orange/90"
                  >
                    Send
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ name: '', email: '', mobile: '' })}
                    className="rounded-full border border-black/15 px-6 py-3 text-xs font-bold text-ink hover:bg-black/5"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
