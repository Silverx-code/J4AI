import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/db";
import { formatDate } from "@/lib/utils";
import { Icon } from "@/components/ui";
import { deleteSubscriber } from "@/app/admin/actions";

export default async function AdminOverview() {
  const count = async (t: any, cond: any) => (await db.select({ c: sql<number>`count(*)::int` }).from(t).where(cond))[0].c;
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 19).replace("T", " ");
  const [pendingSignups, unread, pendingDon, drafts, recent, subscribersResult] = await Promise.all([
    count(schema.signups, eq(schema.signups.status, "PENDING")),
    count(schema.enquiries, eq(schema.enquiries.status, "UNREAD")),
    count(schema.donations, eq(schema.donations.status, "PENDING")),
    count(schema.posts, eq(schema.posts.status, "DRAFT")),
    db.select().from(schema.signups).orderBy(desc(schema.signups.createdAt)).limit(6),
    db.select().from(schema.subscribers).orderBy(desc(schema.subscribers.subscribedAt)).catch(() => null),
  ]);
  const subscribers = subscribersResult ?? [];
  const analyticsResult = await Promise.all([
    db.select({
      total: sql<number>`count(*)::int`,
      visitors: sql<number>`count(distinct ${schema.pageViews.visitorId})::int`,
      last30Days: sql<number>`count(*) filter (where ${schema.pageViews.viewedAt} >= ${thirtyDaysAgo}::timestamp)::int`,
      visitorsLast30Days: sql<number>`count(distinct ${schema.pageViews.visitorId}) filter (where ${schema.pageViews.viewedAt} >= ${thirtyDaysAgo}::timestamp)::int`,
    }).from(schema.pageViews),
    db.select({ path: schema.pageViews.path, views: sql<number>`count(*)::int` })
      .from(schema.pageViews).groupBy(schema.pageViews.path).orderBy(sql`count(*) desc`).limit(6),
  ]).then(([summary, pages]) => ({ summary: summary[0], pages, error: false as const }))
    .catch(() => ({ summary: { total: 0, visitors: 0, last30Days: 0, visitorsLast30Days: 0 }, pages: [], error: true as const }));
  const traffic = analyticsResult.summary;
  const popularPages = analyticsResult.pages;
  const cards = [
    ["/admin/signups", "groups", "Pending signups", pendingSignups],
    ["/admin/enquiries", "mail", "Unread enquiries", unread],
    ["/admin/donations", "volunteer_activism", "Donations to verify", pendingDon],
    ["/admin/posts", "edit_note", "Draft posts", drafts],
    ["/admin/newsletter", "mark_email_read", "Email subscribers", subscribers.length],
  ] as const;
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-headline-md text-headline-md">Overview</h1>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(([href, icon, label, n]) => (
          <Link key={label} href={href} className="card p-4 transition hover:shadow-glow"><Icon name={icon} className="text-primary" /><p className="mt-2 font-headline-md text-headline-md font-extrabold">{n}</p><p className="font-label-sm text-label-sm uppercase text-on-surface-variant">{label}</p></Link>
        ))}
      </div>
      <section>
        <div className="mb-2 flex items-end justify-between gap-2">
          <div><h2 className="font-headline-sm text-headline-sm">Website traffic</h2><p className="font-body-sm text-body-sm text-on-surface-variant">Page views and estimated unique browsers. Admin pages are excluded.</p></div>
          <span className="chip">All time</span>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[["Page views", traffic.total], ["Unique browsers", traffic.visitors], ["Views · last 30 days", traffic.last30Days], ["Visitors · last 30 days", traffic.visitorsLast30Days]].map(([label, value]) => (
            <div key={label} className="card p-4"><p className="font-headline-md text-headline-md font-extrabold text-primary">{Number(value).toLocaleString()}</p><p className="font-label-sm text-label-sm uppercase text-on-surface-variant">{label}</p></div>
          ))}
        </div>
        <div className="card mt-3 divide-y divide-[#F3D9E2]">
          <p className="p-3 font-label-lg text-label-lg">Most visited pages</p>
          {popularPages.length ? popularPages.map((page) => <div key={page.path} className="flex justify-between gap-3 px-3 py-2 font-body-sm text-body-sm"><span className="truncate">{page.path}</span><b>{page.views.toLocaleString()} views</b></div>) : <p className="p-3 font-body-sm text-body-sm text-on-surface-variant">Traffic will appear here after visitors browse the site.</p>}
        </div>
        {analyticsResult.error && <p role="status" className="mt-2 rounded-xl bg-secondary-fixed p-3 font-body-sm text-body-sm text-on-secondary-fixed-variant">Traffic data is temporarily unavailable. Apply the latest database migrations to enable analytics.</p>}
      </section>
      <section>
        <div className="mb-2 flex items-end justify-between gap-2">
          <div><h2 className="font-headline-sm text-headline-sm">Email subscribers</h2><p className="font-body-sm text-body-sm text-on-surface-variant">All addresses that opted in to receive J4AI updates.</p></div>
          <Link href="/admin/newsletter" className="font-label-sm text-label-sm text-primary hover:underline">Manage list</Link>
        </div>
        <div className="card max-h-[28rem] divide-y divide-[#F3D9E2] overflow-y-auto">
          {subscribers.length ? subscribers.map((subscriber) => (
            <div key={subscriber.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
              <div><a href={`mailto:${subscriber.email}`} className="font-label-lg text-label-lg text-primary">{subscriber.email}</a><p className="font-body-sm text-body-sm text-on-surface-variant">Subscribed {formatDate(subscriber.subscribedAt)}</p></div>
              <form action={deleteSubscriber}><input type="hidden" name="id" value={subscriber.id} /><button className="btn-outline !min-h-9 !py-1 text-error">Remove</button></form>
            </div>
          )) : <p className="p-4 font-body-sm text-body-sm text-on-surface-variant">No subscribers yet.</p>}
        </div>
        {!subscribersResult && <p role="status" className="mt-2 rounded-xl bg-secondary-fixed p-3 font-body-sm text-body-sm text-on-secondary-fixed-variant">The subscriber list is temporarily unavailable. Apply the latest database migrations to enable newsletter signups.</p>}
      </section>
      <section>
        <h2 className="mb-2 font-headline-sm text-headline-sm">Latest signups</h2>
        <div className="card divide-y divide-[#F3D9E2]">
          {recent.length ? recent.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-3 p-3"><div><p className="font-label-lg text-label-lg">{r.name}</p><p className="font-body-sm text-body-sm text-on-surface-variant">{r.type === "VOLUNTEER" ? r.units.join(", ") : r.organisation} · {formatDate(r.createdAt)}</p></div><span className="chip">{r.status}</span></div>
          )) : <p className="p-4 font-body-sm text-body-sm text-on-surface-variant">No signups yet.</p>}
        </div>
      </section>
    </div>
  );
}
