import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getNextEdition, getPublishedPosts, getStats } from "@/lib/queries";
import { formatDate, formatDateRange } from "@/lib/utils";
import { getSettings } from "@/lib/settings";
import { EmptyState, HeroGradient, Icon } from "@/components/ui";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "News & Press" };

export default async function NewsPage() {
  const [posts, next, stats, s] = await Promise.all([getPublishedPosts(30), getNextEdition(), getStats(), getSettings()]);
  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => p.id !== featured?.id);
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-3">
      <section className="relative overflow-hidden rounded-[2rem] bg-[#210817] px-6 py-8 text-white shadow-[0_18px_45px_-24px_rgba(183,0,81,0.55)] sm:px-10 sm:py-10">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary-fixed"><Icon name="campaign" className="text-[16px]" /> Field notes &amp; press</span>
          <h1 className="mt-5 font-display-serif text-5xl leading-[0.95] sm:text-6xl">Stories from the work.</h1>
          <p className="mt-4 max-w-xl font-body-lg text-body-lg text-white/75">Official updates, outreach notices, and moments from Jesus For All Initiative communities.</p>
        </div>
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[34px] border-primary/50" />
        <div className="pointer-events-none absolute -bottom-24 right-28 h-48 w-48 rounded-full bg-primary/35 blur-3xl" />
      </section>

      {next && (
        <HeroGradient>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 font-label-sm text-label-sm uppercase">Special announcement · {next.title}</span>
          <h2 className="mt-3 font-headline-lg-mobile text-headline-lg-mobile uppercase md:font-headline-lg md:text-headline-lg">{next.tagline ?? s.tagline}</h2>
          <p className="mt-1 font-body-md text-body-md text-primary-fixed">Outreach date: <b>{formatDateRange(next.startDate, next.endDate, true)}</b></p>
          <div className="mt-4 flex flex-wrap gap-2"><Link href={`/editions/${next.slug}`} className="btn-white">Campaign details</Link><Link href="/get-involved" className="btn-glass">Volunteer</Link></div>
        </HeroGradient>
      )}

      <section className="grid gap-3 sm:grid-cols-3">
        {[[stats.reach.toLocaleString() + "+", "Girls reached"], [String(stats.schools), "Schools visited"], [String(stats.editions), "Editions held"]].map(([v, l]) => (
          <div key={l} className="card group relative overflow-hidden p-5 sm:p-6">
            <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-primary-fixed/35 transition-transform duration-500 group-hover:scale-150" />
            <p className="relative font-display-serif text-5xl leading-none text-primary">{v}</p>
            <div className="relative mt-3 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-secondary" /><p className="font-label-sm text-label-sm uppercase tracking-[0.1em] text-on-surface-variant">{l}</p></div>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-3">
        <div className="flex items-end justify-between gap-4 border-b border-primary-fixed-dim/50 pb-3"><div><p className="font-label-sm text-label-sm uppercase tracking-[0.14em] text-primary">From the field</p><h2 className="mt-1 font-display-serif text-4xl leading-tight">Recent notices &amp; bulletins</h2></div><Icon name="arrow_downward" className="hidden text-[24px] text-primary sm:block" /></div>
        {featured && <PostCard p={featured} big />}
        {rest.length ? <div className="grid gap-3 md:grid-cols-2">{rest.map((p) => <PostCard key={p.id} p={p} />)}</div>
          : !featured && <EmptyState icon="newspaper" title="No posts yet" body="Check back soon for field updates." />}
      </section>

      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#fff0f5] to-[#e4f4f2] p-6 sm:p-8">
        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary">Media &amp; press inquiries</p><p className="mt-1 font-display-serif text-3xl">Need the full story?</p></div>
          <p className="font-body-md text-body-md text-on-surface-variant">{s.press_email} · {s.contact_phone} · {s.additional_contact_phone}</p>
        </div>
        <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full border-[18px] border-white/60" />
      </section>
    </main>
  );
}

function PostCard({ p, big }: { p: { slug: string; title: string; category: string; excerpt: string | null; coverImage: string | null; publishedAt: Date | null; ctaLabel: string | null; ctaUrl: string | null }; big?: boolean }) {
  return (
    <article className={`card group flex overflow-hidden ${big ? "relative min-h-[22rem] flex-col md:min-h-[25rem] md:flex-row" : "flex-col"}`}>
      {p.coverImage && <div className={`relative ${big ? "h-56 md:h-auto md:w-2/5" : "h-40"} bg-surface-container`}><Image src={p.coverImage} alt="" fill sizes="(max-width: 768px) 100vw, 480px" className="object-cover transition duration-700 group-hover:scale-105" /></div>}
      <div className={`flex flex-1 flex-col gap-2 ${big ? "justify-center p-6 sm:p-8" : "p-5"}`}>
        <div className="flex items-center justify-between gap-3"><span className="chip">{p.category}</span><span className="font-label-sm text-label-sm text-on-surface-variant">{formatDate(p.publishedAt)}</span></div>
        <Link href={`/news/${p.slug}`} className={`${big ? "mt-3 font-display-serif text-4xl leading-tight sm:text-5xl" : "mt-2 font-display-serif text-3xl leading-tight"} transition-colors hover:text-primary`}>{p.title}</Link>
        {p.excerpt && <p className={`${big ? "mt-2 max-w-2xl font-body-md text-body-md" : "mt-1 font-body-sm text-body-sm"} text-on-surface-variant`}>{p.excerpt}</p>}
        <div className="mt-auto flex items-center gap-4 pt-4">
          <Link href={`/news/${p.slug}`} className="inline-flex items-center gap-1 font-label-md text-label-md text-primary">Read more <Icon name="arrow_forward" className="text-[16px]" /></Link>
          {p.ctaUrl && <a href={p.ctaUrl} className="font-label-md text-label-md text-secondary">{p.ctaLabel ?? "Learn more"}</a>}
        </div>
      </div>
    </article>
  );
}
