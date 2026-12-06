import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getEditionBySlug, getNextEdition, getPublishedPosts, getStats } from "@/lib/queries";
import { formatDate, formatDateRange } from "@/lib/utils";
import { Icon, StatusChip } from "@/components/ui";
import NewsletterSignup from "@/components/NewsletterSignup";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Home" };

export default async function HomePage() {
  const [nextEdition, campaign, stats, posts] = await Promise.all([
    getNextEdition(),
    getEditionBySlug("3-0"),
    getStats(),
    getPublishedPosts(3),
  ]);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-6 md:gap-24 md:py-10">
      <section aria-labelledby="home-hero-title" className="cinematic-hero full-bleed-hero grid overflow-hidden bg-primary text-white md:min-h-[calc(100svh-4rem)] md:grid-cols-[0.95fr_1.05fr]">
        <div className="cinematic-hero-content flex flex-col items-start justify-center px-6 py-12 sm:px-10 sm:py-16 lg:pl-[8vw] lg:pr-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-label-sm text-label-sm uppercase tracking-[0.12em] text-white">
            <span className="h-2 w-2 rounded-full bg-secondary-fixed" />Pad A Girl campaign
          </span>
          <h1 id="home-hero-title" className="mt-6 max-w-2xl font-display-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
            Every girl deserves <em className="text-primary-fixed">dignity.</em>
          </h1>
          <p className="mt-5 max-w-xl font-body-md text-body-md text-white/85 md:text-body-lg">
            We help girls access menstrual health education and practical support so they can learn, grow, and take part in school with confidence.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/donate" className="btn-white">Support a girl <Icon name="arrow_forward" className="text-[18px]" /></Link>
            <Link href="/impact" className="btn-glass">See our impact</Link>
          </div>
          <div className="mt-8 grid w-full max-w-xl grid-cols-3 gap-3 border-t border-white/20 pt-5 text-white">
            <div>
              <p className="font-display-serif text-3xl leading-none sm:text-4xl">{stats.reach.toLocaleString()}+</p>
              <p className="mt-1 font-label-sm text-label-sm uppercase tracking-wide text-white/70">Girls reached</p>
            </div>
            <div>
              <p className="font-display-serif text-3xl leading-none sm:text-4xl">{stats.schools.toLocaleString()}+</p>
              <p className="mt-1 font-label-sm text-label-sm uppercase tracking-wide text-white/70">Schools supported</p>
            </div>
            <div>
              <p className="font-display-serif text-3xl leading-none sm:text-4xl">{stats.editions.toLocaleString()}+</p>
              <p className="mt-1 font-label-sm text-label-sm uppercase tracking-wide text-white/70">Campaigns held</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-label-sm text-label-sm uppercase tracking-wide text-primary-fixed">
            <span className="inline-flex items-center gap-1.5"><Icon name="school" className="text-[17px]" />Education</span>
            <span className="inline-flex items-center gap-1.5"><Icon name="health_and_safety" className="text-[17px]" />Health</span>
            <span className="inline-flex items-center gap-1.5"><Icon name="favorite" className="text-[16px]" />Dignity</span>
          </div>
        </div>

        <div className="cinematic-hero-media relative min-h-[22rem] bg-primary-container md:min-h-full">
          <Image
            src="/images/field-session-wide.jpg"
            alt="Girls gathered for a Pad A Girl menstrual health session"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 48vw"
            className="cinematic-hero-image object-cover object-[center_68%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent md:bg-gradient-to-l md:from-black/10 md:via-transparent md:to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-white/90 p-4 text-on-surface shadow-lg backdrop-blur-sm sm:bottom-7 sm:left-7 sm:right-7">
            <p className="font-label-sm text-label-sm uppercase text-primary">Pad A Girl</p>
            <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">A dignity kit, menstrual health education, and the confidence to stay in school.</p>
          </div>
        </div>
      </section>

      {nextEdition && <UpcomingCampaign edition={nextEdition} />}

      <section aria-labelledby="impact-title">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary">Progress we can verify</p>
            <h2 id="impact-title" className="mt-1 font-display-serif text-4xl leading-tight sm:text-5xl">Our impact so far</h2>
          </div>
          <Link href="/impact" className="inline-flex items-center gap-1 font-label-md text-label-md text-primary hover:underline">See impact &amp; transparency <Icon name="arrow_forward" className="text-[17px]" /></Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: stats.reach.toLocaleString(), label: "Girls reached", icon: "groups" },
            { value: stats.mothersReached.toLocaleString(), label: "Mothers reached", icon: "family_restroom" },
            { value: stats.schools.toLocaleString(), label: "Schools visited", icon: "school" },
            { value: stats.editions.toLocaleString(), label: "Editions held", icon: "event_available" },
          ].map((item) => (
            <div key={item.label} className="card flex items-center gap-4 p-4 sm:p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-fixed text-primary"><Icon name={item.icon} className="text-[25px]" /></div>
              <div>
                <p className="font-display-serif text-4xl leading-none text-primary">{item.value}</p>
                <p className="mt-1 font-label-sm text-label-sm uppercase text-on-surface-variant">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 font-body-sm text-body-sm text-on-surface-variant">Cumulative reach reported by J4AI across its programmes.</p>
      </section>

      {campaign && <CampaignFeature campaign={campaign} />}

      <section aria-labelledby="what-we-do-title" className="relative overflow-hidden rounded-[2rem] bg-[#fffaff] px-1 py-2 sm:px-2">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-[32px] border-primary-fixed/35" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-secondary-fixed/20 blur-3xl" />
        <div className="relative mb-6 max-w-2xl">
          <p className="font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary">What we do</p>
          <h2 id="what-we-do-title" className="mt-1 font-display-serif text-4xl leading-tight sm:text-5xl">Care that keeps girls learning</h2>
          <p className="mt-3 font-body-md text-body-md text-on-surface-variant">We pair practical support with useful information, meeting girls with care, respect, and an invitation to shape their own futures.</p>
        </div>
        <div className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Pillar number="01" icon="menu_book" title="Education" tone="bg-primary-fixed text-primary" body="Clear, age-appropriate menstrual health education that helps girls understand their bodies and make informed choices." />
          <Pillar number="02" icon="health_and_safety" title="Health" tone="bg-secondary-fixed text-secondary" body="Pads and hygiene kits, alongside practical guidance that supports health, comfort, and everyday wellbeing." />
          <Pillar number="03" icon="sentiment_satisfied" title="Dignity" tone="bg-[#E4F4F2] text-[#176B62]" body="Creating supportive spaces where periods do not stand between girls and school, confidence, or opportunity." />
          <Pillar number="04" icon="menu_book" title="Boys' education" tone="bg-secondary-fixed text-secondary" body="Helping boys understand menstrual health and support respectful, inclusive school communities." />
        </div>
      </section>

      <section aria-labelledby="field-stories-title">
        <div className="mb-6 max-w-2xl">
          <p className="font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary">Together in the community</p>
          <h2 id="field-stories-title" className="mt-1 font-display-serif text-4xl leading-tight sm:text-5xl">Support that meets girls where they are</h2>
          <p className="mt-3 font-body-md text-body-md text-on-surface-variant">From shared learning to practical care, our outreach is built around listening, trusted guidance, and showing up for girls.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-12">
          <figure className="field-photo card group relative min-h-[24rem] overflow-hidden md:col-span-7 md:row-span-2 md:min-h-[34rem]">
            <div className="field-photo-image absolute inset-0">
              <Image src="/images/field-students.jpg" alt="Students participating in a Pad A Girl outreach session" fill sizes="(max-width: 768px) 100vw, 58vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#250817]/85 via-[#250817]/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1 font-label-sm text-label-sm uppercase tracking-[0.12em] backdrop-blur-sm"><Icon name="groups" className="text-[16px]" />Field moments · 01</span>
              <p className="mt-3 max-w-lg font-display-serif text-3xl leading-tight sm:text-4xl">A welcoming space to learn, ask questions, and take part.</p>
            </figcaption>
          </figure>
          <FieldPhoto
            className="md:col-span-5"
            src="/images/field-speaker.jpg"
            alt="A facilitator leading a menstrual health discussion"
            label="Listen & learn · 02"
            icon="record_voice_over"
            caption="Clear, supportive conversations help break period stigma."
            imagePosition="object-top"
          />
          <FieldPhoto
            className="md:col-span-5"
            src="/images/field-kit-handover.jpg"
            alt="A volunteer handing a dignity kit to a student"
            label="Practical care · 03"
            icon="volunteer_activism"
            caption="Hygiene support shared with care, respect, and a smile."
          />
        </div>
      </section>

      <NewsletterSignup />

      <section aria-labelledby="news-title">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary">From the field</p>
            <h2 id="news-title" className="mt-1 font-display-serif text-4xl leading-tight sm:text-5xl">Stories &amp; updates</h2>
          </div>
          <Link href="/news" className="hidden items-center gap-1 font-label-md text-label-md text-primary hover:underline sm:inline-flex">All news <Icon name="arrow_forward" className="text-[17px]" /></Link>
        </div>
        {posts.length ? (
          <div className="grid gap-4 md:grid-cols-3">
            {posts.map((post) => <NewsCard key={post.id} post={post} />)}
          </div>
        ) : (
          <div className="card p-6"><p className="font-body-sm text-body-sm text-on-surface-variant">Campaign updates will appear here.</p></div>
        )}
        <Link href="/news" className="btn-outline mt-4 sm:hidden">View all updates <Icon name="arrow_forward" className="text-[18px]" /></Link>
      </section>

      <section className="overflow-hidden rounded-3xl bg-primary px-6 py-8 text-center text-white shadow-xl sm:px-10 sm:py-12">
        <p className="font-label-sm text-label-sm uppercase tracking-[0.14em] text-primary-fixed">Be part of the change</p>
        <h2 className="mx-auto mt-2 max-w-3xl font-display-serif text-4xl leading-tight sm:text-5xl">A girl’s future should never be limited by her period.</h2>
        <p className="mx-auto mt-3 max-w-2xl font-body-md text-body-md text-white/85">Volunteer your time, support a dignity kit, or learn more about the work happening in Borno State.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/get-involved" className="btn-white">Volunteer</Link>
          <Link href="/donate" className="btn-glass">Donate</Link>
          <Link href="/about" className="btn-glass">About J4AI</Link>
        </div>
      </section>
    </main>
  );
}

function UpcomingCampaign({ edition }: { edition: NonNullable<Awaited<ReturnType<typeof getNextEdition>>> }) {
  return (
    <section aria-labelledby="upcoming-title" className="grid overflow-hidden rounded-3xl border border-[#F3D9E2] bg-white shadow-warm md:grid-cols-[1.2fr_0.8fr]">
      <div className="p-5 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <StatusChip status={edition.status} />
          <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Next campaign · {formatDateRange(edition.startDate, edition.endDate, true)}</span>
        </div>
        <h2 id="upcoming-title" className="mt-4 font-display-serif text-4xl leading-[1.05] sm:text-5xl">{edition.tagline ?? edition.title}</h2>
        {edition.summary && <p className="mt-3 max-w-2xl font-body-md text-body-md text-on-surface-variant">{edition.summary}</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href={`/editions/${edition.slug}`} className="btn-primary">Campaign details</Link>
          <Link href="/get-involved" className="btn-outline">Volunteer for {edition.label}</Link>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 bg-surface-container-low p-5 sm:p-8">
        <div className="rounded-2xl bg-white p-4 sm:p-5">
          <Icon name="flag" className="text-[24px] text-primary" />
          <p className="mt-4 font-label-sm text-label-sm uppercase text-on-surface-variant">Campaign target</p>
          <p className="mt-1 font-display-serif text-4xl leading-none text-primary">{edition.targetReach?.toLocaleString() ?? "—"}</p>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">girls planned</p>
        </div>
        <div className="rounded-2xl bg-white p-4 sm:p-5">
          <Icon name="location_on" className="text-[24px] text-secondary" />
          <p className="mt-4 font-label-sm text-label-sm uppercase text-on-surface-variant">Venue</p>
          <p className="mt-1 font-display-serif text-3xl leading-tight">{edition.hostState ?? edition.locations[0] ?? "To be announced"}</p>
          <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">{edition.locations[0] ?? "Location details to follow"}</p>
        </div>
      </div>
    </section>
  );
}

function CampaignFeature({ campaign }: { campaign: NonNullable<Awaited<ReturnType<typeof getEditionBySlug>>> }) {
  return (
    <section aria-labelledby="campaign-feature-title" className="grid overflow-hidden rounded-3xl border border-[#F3D9E2] bg-white shadow-warm md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative min-h-[20rem] bg-white sm:min-h-[25rem]">
        <Image src="/images/pag-3-0-flier.jpg" alt="Pad A Girl 3.0 Children's Day Dignity Drive flyer" fill sizes="(max-width: 768px) 100vw, 42vw" className="object-contain p-2" />
        <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 font-label-sm text-label-sm uppercase text-primary shadow backdrop-blur-sm">Children’s Day Dignity Drive</div>
      </div>
      <div className="flex flex-col items-start justify-center p-6 sm:p-9 lg:p-12">
        <p className="font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary">Featured campaign · Pad A Girl {campaign.label}</p>
        <h2 id="campaign-feature-title" className="mt-2 font-display-serif text-4xl leading-tight sm:text-5xl">Dignity, health, and learning for every girl.</h2>
        <p className="mt-4 font-body-md text-body-md text-on-surface-variant">{campaign.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {campaign.startDate && <span className="chip"><Icon name="event" className="text-[15px]" />{formatDateRange(campaign.startDate, campaign.endDate, true)}</span>}
          {campaign.targetReach != null && <span className="chip">Target · {campaign.targetReach.toLocaleString()} girls</span>}
        </div>
        {campaign.reach == null && <p className="mt-3 font-label-sm text-label-sm text-on-surface-variant">Verified reach is pending.</p>}
        <Link href={`/editions/${campaign.slug}`} className="btn-outline mt-6">Explore the campaign <Icon name="arrow_forward" className="text-[18px]" /></Link>
      </div>
    </section>
  );
}

function Pillar({ number, icon, title, tone, body }: { number: string; icon: string; title: string; tone: string; body: string }) {
  return (
    <article className="group card relative flex min-h-[17rem] flex-col gap-5 overflow-hidden p-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary-fixed-dim hover:shadow-[0_18px_38px_-18px_rgba(183,0,81,0.35)] sm:p-6">
      <div className="absolute right-5 top-5 font-display-serif text-5xl leading-none text-primary/10 transition-colors duration-500 group-hover:text-primary/20">{number}</div>
      <div className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${tone} transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-110`}><Icon name={icon} className="text-[25px]" /></div>
      <div className="relative flex flex-1 flex-col">
        <h3 className="font-display-serif text-3xl leading-tight text-on-surface">{title}</h3>
        <span className="mt-3 h-px w-10 bg-primary-fixed-dim transition-all duration-500 group-hover:w-16" />
        <p className="mt-3 font-body-sm text-body-sm leading-relaxed text-on-surface-variant">{body}</p>
      </div>
      <div className="relative mt-auto flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-[0.12em] text-primary opacity-70 transition-all duration-500 group-hover:gap-3 group-hover:opacity-100">Explore focus <Icon name="arrow_forward" className="text-[16px]" /></div>
    </article>
  );
}

function FieldPhoto({ className, src, alt, label, icon, caption, imagePosition = "object-center" }: {
  className: string;
  src: string;
  alt: string;
  label: string;
  icon: string;
  caption: string;
  imagePosition?: string;
}) {
  return (
    <figure className={`field-photo card group relative min-h-[17rem] overflow-hidden ${className}`}>
      <div className="field-photo-image absolute inset-0">
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 42vw" className={`object-cover transition-transform duration-700 group-hover:scale-[1.035] ${imagePosition}`} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#250817]/85 via-[#250817]/15 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 font-label-sm text-label-sm uppercase tracking-[0.1em] backdrop-blur-sm"><Icon name={icon} className="text-[15px]" />{label}</span>
        <p className="mt-2 font-body-sm text-body-sm font-medium leading-relaxed">{caption}</p>
      </figcaption>
    </figure>
  );
}

function NewsCard({ post }: { post: { slug: string; title: string; category: string; excerpt: string | null; coverImage: string | null; publishedAt: Date | null } }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      {post.coverImage && (
        <div className="relative h-44 bg-surface-container">
          <Image src={post.coverImage} alt="" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col items-start p-5">
        <div className="flex w-full items-center justify-between gap-2"><span className="chip">{post.category}</span><span className="font-label-sm text-label-sm text-on-surface-variant">{formatDate(post.publishedAt)}</span></div>
        <h3 className="mt-4 font-display-serif text-3xl leading-tight">{post.title}</h3>
        {post.excerpt && <p className="mt-2 line-clamp-3 font-body-sm text-body-sm text-on-surface-variant">{post.excerpt}</p>}
        <Link href={`/news/${post.slug}`} className="mt-auto inline-flex items-center gap-1 pt-5 font-label-md text-label-md text-primary hover:underline">Read update <Icon name="arrow_forward" className="text-[17px]" /></Link>
      </div>
    </article>
  );
}
