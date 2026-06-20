"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { isValidAdminCode } from "@/lib/stylist-auth";
import { cn } from "@/lib/utils";

export default function AdminLoginPage() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (isValidAdminCode(code)) {
      localStorage.setItem("admin_logged_in", "true");
      localStorage.setItem("admin_login_time", Date.now().toString());
      router.push("/admin-dashboard");
    } else {
      setError("Invalid admin code.");
      setLoading(false);
    }
  };

  return (
    <div className="luxe-hero min-h-screen">
      <div
        className="luxe-hero-bg"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=2000&q=85')",
        }}
      />
      <div className="luxe-hero-overlay" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="mb-12 flex justify-center">
            <Logo size="lg" variant="light" />
          </div>

          <div className="rounded-3xl border border-white/20 bg-white/10 p-10 shadow-2xl backdrop-blur-xl">
            <div className="text-center">
              <div className="mb-2 text-xs tracking-[0.3em] text-gold-light/80 uppercase">
                Owner Access Only
              </div>
              <h1 className="font-heading text-5xl tracking-[-0.03em] text-white">
                Admin Access
              </h1>
              <p className="mt-4 text-lg text-white/75">
                Enter the master code to review stylist submissions
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-6">
              <div>
                <label
                  htmlFor="admin-code"
                  className="mb-2 block text-sm font-medium tracking-wide text-white/90"
                >
                  Admin Secret Code
                </label>
                <input
                  id="admin-code"
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="ADMIN-RUNWAY-2026"
                  className="w-full rounded-2xl border border-white/30 bg-white/10 px-6 py-4 text-xl tracking-[0.2em] text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/50 backdrop-blur"
                  required
                  autoComplete="off"
                  autoFocus
                />
              </div>

              {error && (
                <div className="rounded-2xl border border-red-400/30 bg-red-950/40 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !code}
                className={cn(
                  buttonVariants({ variant: "brand", size: "lg" }),
                  "glowing-cta w-full text-base font-semibold tracking-[0.05em]"
                )}
              >
                {loading ? "Verifying..." : "Enter Admin Dashboard"}
              </button>
            </form>
          </div>

          <p className="mt-8 text-center text-[10px] tracking-[0.25em] text-white/40">
            RUNWAY HAIR DESIGN • ADMIN PORTAL
          </p>
        </div>
      </div>
    </div>
  );
}
