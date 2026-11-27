"use client";

import { useFormState, useFormStatus } from "react-dom";
import { createAdminUser } from "@/app/admin/actions";

const initialState: { error?: string; success?: string } = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending} className="btn-primary disabled:opacity-60">{pending ? "Creating account…" : "Create admin account"}</button>;
}

export default function CreateAdminForm() {
  const [state, formAction] = useFormState(createAdminUser, initialState);
  return (
    <form action={formAction} className="card flex flex-col gap-4 p-5">
      <h2 className="font-headline-sm text-headline-sm">Add an admin</h2>
      <label className="flex flex-col gap-1 font-label-md text-label-md">Full name<input name="name" required minLength={2} maxLength={100} autoComplete="name" className="field" /></label>
      <label className="flex flex-col gap-1 font-label-md text-label-md">Email address<input name="email" type="email" required maxLength={254} autoComplete="email" className="field" /></label>
      <label className="flex flex-col gap-1 font-label-md text-label-md">Initial password<input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" className="field" /><span className="font-body-sm text-body-sm text-on-surface-variant">Use at least 12 characters and share the credentials through a secure channel.</span></label>
      {state.error && <p role="alert" className="rounded-xl bg-error-container p-3 font-body-sm text-body-sm text-error">{state.error}</p>}
      {state.success && <p role="status" className="rounded-xl bg-surface-container p-3 font-body-sm text-body-sm text-primary">{state.success}</p>}
      <div><SubmitButton /></div>
    </form>
  );
}
