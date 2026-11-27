import { desc } from "drizzle-orm";
import { db, schema } from "@/db";
import { formatDate } from "@/lib/utils";
import { deleteSubscriber } from "@/app/admin/actions";

export default async function NewsletterAdminPage() {
  const subscribers = await db.select().from(schema.subscribers).orderBy(desc(schema.subscribers.subscribedAt));
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="font-headline-md text-headline-md">Email subscribers <span className="text-body-md text-on-surface-variant">({subscribers.length})</span></h1>
        <p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">People who agreed to receive occasional campaign news, field stories, and impact reports.</p>
      </div>
      <div className="card divide-y divide-[#F3D9E2]">
        {subscribers.length ? subscribers.map((subscriber) => (
          <div key={subscriber.id} className="flex flex-wrap items-center justify-between gap-3 p-3">
            <div><a href={`mailto:${subscriber.email}`} className="font-label-lg text-label-lg text-primary">{subscriber.email}</a><p className="font-body-sm text-body-sm text-on-surface-variant">Subscribed {formatDate(subscriber.subscribedAt)}</p></div>
            <form action={deleteSubscriber}><input type="hidden" name="id" value={subscriber.id} /><button className="btn-outline !min-h-9 !py-1 text-error">Remove</button></form>
          </div>
        )) : <p className="p-5 text-center font-body-sm text-body-sm text-on-surface-variant">No subscribers yet. New signups will appear here.</p>}
      </div>
    </div>
  );
}
