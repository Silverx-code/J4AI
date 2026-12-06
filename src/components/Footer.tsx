import Link from "next/link";
import Image from "next/image";
import { getSettings } from "@/lib/settings";

export default async function Footer() {
  const s = await getSettings();
  const links = [["/impact", "Editions & impact"], ["/news", "News & press"], ["/get-involved", "Get involved"], ["/donate", "Donate"], ["/about", "About"], ["/contact", "Contact"]];

  return (
    <footer className="relative mt-10 overflow-hidden bg-[#210817] pb-28 pt-10 text-white md:pb-10">
      <div className="pointer-events-none absolute -right-32 -top-28 h-80 w-80 rounded-full border-[42px] border-primary/35" />
      <div className="pointer-events-none absolute -bottom-40 left-[38%] h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-4">
        <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary to-[#e40468] px-6 py-8 shadow-[0_22px_60px_-24px_rgba(255,42,122,0.7)] sm:px-10 sm:py-10">
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="font-label-sm text-label-sm uppercase tracking-[0.16em] text-primary-fixed">Keep dignity moving</p>
              <h2 className="mt-2 font-display-serif text-4xl leading-tight sm:text-5xl">A little support can protect a girl’s whole school day.</h2>
              <p className="mt-3 max-w-lg font-body-md text-body-md text-white/80">Help us pair practical care with the education and confidence every girl deserves.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/donate" className="btn-white">Donate today</Link>
              <Link href="/get-involved" className="btn-glass">Get involved</Link>
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-56 w-56 rounded-full border-[24px] border-white/10" />
        </section>

        <div className="grid gap-10 py-12 md:grid-cols-[1.3fr_0.9fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/brand/j4ai-emblem.png" alt="J4AI logo" width={40} height={44} className="h-10 w-auto rounded-sm" />
              <div>
                <p className="font-headline-sm text-headline-sm text-white">{s.site_name}</p>
                <p className="font-label-sm text-label-sm uppercase tracking-[0.1em] text-primary-fixed">Jesus for all</p>
              </div>
            </div>
            <p className="mt-5 max-w-sm font-body-md text-body-md leading-relaxed text-white/65">{s.tagline}. Every girl deserves dignity, education, and comfort.</p>
            <Link href="/about" className="mt-5 inline-flex items-center gap-2 font-label-md text-label-md text-primary-fixed transition hover:gap-3">More about J4AI <span aria-hidden>→</span></Link>
          </div>

          <div>
            <p className="font-label-sm text-label-sm uppercase tracking-[0.14em] text-primary-fixed">Explore</p>
            <nav className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 font-body-sm text-body-sm">
              {links.map(([href, label]) => <Link key={href} href={href} className="text-white/70 transition hover:translate-x-1 hover:text-white">{label}</Link>)}
            </nav>
          </div>

          <div>
            <p className="font-label-sm text-label-sm uppercase tracking-[0.14em] text-primary-fixed">Stay connected</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 font-body-sm text-body-sm text-white/70">
              <div className="space-y-1.5">
                {s.contact_email && <p className="break-words">{s.contact_email}</p>}
                {s.additional_contact_email && <p className="break-words">{s.additional_contact_email}</p>}
                {s.contact_phone && <p>{s.contact_phone}</p>}
                {s.additional_contact_phone && <p>{s.additional_contact_phone}</p>}
              </div>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                <a href={`https://instagram.com/${s.instagram_handle}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-3 py-1.5 font-label-sm text-label-sm text-white/80 transition hover:bg-white/10 hover:text-white">Instagram</a>
                <Link href="/contact" className="rounded-full border border-white/15 px-3 py-1.5 font-label-sm text-label-sm text-white/80 transition hover:bg-white/10 hover:text-white">Contact us</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 pt-5 font-label-sm text-[10px] uppercase tracking-[0.1em] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jesus For All Initiative</p>
          <p>Breaking stigma · Promoting dignity · Building confidence</p>
        </div>
      </div>
    </footer>
  );
}
