import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PortfolioForm } from "@/components/dashboard/portfolio-form";
import { DashboardSignOut } from "@/components/dashboard/sign-out-button";
import type { StylistProfile } from "@/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/dashboard/login");
  }

  const { data: profile } = await supabase
    .from("stylist_profiles")
    .select("*")
    .eq("user_id", user.id)
    .single();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-medium text-brand-purple">
            Stylist Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Signed in as {user.email}
          </p>
        </div>
        <DashboardSignOut />
      </div>

      <PortfolioForm
        profile={profile as StylistProfile | null}
        userId={user.id}
      />

      {profile?.slug && (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Your public portfolio:{" "}
          <a
            href={`/stylists/${profile.slug}`}
            className="text-primary underline-offset-4 hover:underline"
          >
            /stylists/{profile.slug}
          </a>
        </p>
      )}
    </div>
  );
}