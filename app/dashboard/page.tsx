import type { Metadata } from "next";
import { redirect } from "next/navigation";

import SignOutButton from "@/app/dashboard/SignOutButton";
import { getUserProfileById } from "@/lib/db/users";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dashboard | AtomQuest",
  description: "Role-aware dashboard for AtomQuest users.",
};

export default async function DashboardPage() {
  const supabase = createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await getUserProfileById(supabase, user.id);

  let resolvedRole = profile?.role;
  if (!resolvedRole) {
    const email = user.email?.toLowerCase() || "";
    if (email.includes("admin")) resolvedRole = "admin" as any;
    else if (email.includes("manager")) resolvedRole = "manager" as any;
    else if (email.includes("employee") || email.includes("analyst")) resolvedRole = "employee" as any;
  }

  if (resolvedRole === "employee") {
    redirect("/dashboard/employee");
  } else if (resolvedRole === "manager") {
    redirect("/dashboard/manager");
  } else if (resolvedRole === "admin") {
    redirect("/dashboard/admin");
  }

  // Defensive handling for missing profile or table
  const isTableMissing = profile === null; // If getUserProfileById failed or returned no row
  
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold text-slate-900">
              Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}
            </h1>
            
            <div className="rounded-md bg-amber-50 p-4 border border-amber-200">
              <h3 className="text-sm font-medium text-amber-800">Account Setup Incomplete</h3>
              <p className="mt-2 text-sm text-amber-700">
                Your authentication succeeded, but your profile record could not be found in the system.
              </p>
              <ul className="mt-3 list-disc pl-5 text-sm text-amber-700 space-y-1">
                <li>If you are the administrator: Ensure you have executed the <strong>schema.sql</strong> script in the Supabase SQL Editor.</li>
                <li>Ensure you have run the <strong>seed_auth.mjs</strong> script to insert the profile rows.</li>
                <li>If you just ran the SQL, you may need to click <strong>&quot;Reload Schema Cache&quot;</strong> in the Supabase API settings.</li>
              </ul>
            </div>
          </div>
          <SignOutButton />
        </div>
      </section>
    </main>
  );
}
