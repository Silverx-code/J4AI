import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/db";
import { formatDate } from "@/lib/utils";
import CreateAdminForm from "@/components/CreateAdminForm";

export default async function AdminUsersPage() {
  const admins = await db.select({ id: schema.users.id, name: schema.users.name, email: schema.users.email, createdAt: schema.users.createdAt })
    .from(schema.users).where(eq(schema.users.role, "ADMIN")).orderBy(desc(schema.users.createdAt));
  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1fr_0.9fr]">
      <section>
        <h1 className="mb-3 font-headline-md text-headline-md">Admin accounts <span className="text-body-md text-on-surface-variant">({admins.length})</span></h1>
        <div className="card divide-y divide-[#F3D9E2]">
          {admins.map((admin) => <div key={admin.id} className="p-4"><p className="font-label-lg text-label-lg">{admin.name}</p><a href={`mailto:${admin.email}`} className="font-body-sm text-body-sm text-primary">{admin.email}</a><p className="mt-1 font-body-sm text-body-sm text-on-surface-variant">Admin since {formatDate(admin.createdAt)}</p></div>)}
        </div>
      </section>
      <CreateAdminForm />
    </div>
  );
}
