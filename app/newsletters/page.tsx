import { SiteHeader } from '../components/SiteHeader';
import { SiteFooter } from '../components/SiteFooter';

export const metadata = {
  title: 'Reports & Newsletters | YOSA',
  description: 'YOSA reports and newsletters archive.',
};

export default function NewslettersPage() {
  return (
    <>
      <SiteHeader />

      <main className="section min-h-[60vh] bg-[#f4f4f4]">
        <div className="wrap">
          <div className="eyebrow">Resources</div>
          <h1 className="heading">Reports &amp; Newsletters</h1>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
