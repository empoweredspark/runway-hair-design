"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import {
  getEditableStylist,
  savePendingChanges,
  getStylistStatus,
  fileToDataUrl,
} from "@/lib/stylist-data";
import type { Stylist } from "@/types";
import { cn } from "@/lib/utils";

export default function StylistDashboard() {
  const [stylist, setStylist] = useState<Stylist | null>(null);
  const [slug, setSlug] = useState<string>("");
  const [status, setStatus] = useState<"live" | "pending">("live");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  // Form state
  const [bio, setBio] = useState("");
  const [pronouns, setPronouns] = useState("");
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [newSpecialty, setNewSpecialty] = useState("");
  const [instagram, setInstagram] = useState("");
  const [bookingUrl, setBookingUrl] = useState("");
  const [profilePhoto, setProfilePhoto] = useState<string>("");
  const [portfolioPhotos, setPortfolioPhotos] = useState<string[]>([]);

  // Auth check + load data
  useEffect(() => {
    const loggedSlug = localStorage.getItem("stylist_logged_in");
    if (!loggedSlug) {
      router.push("/stylist-login");
      return;
    }

    const effective = getEditableStylist(loggedSlug);
    if (!effective) {
      router.push("/stylist-login");
      return;
    }

    setSlug(loggedSlug);
    setStylist(effective);
    setBio(effective.bio);
    setPronouns(effective.pronouns);
    setSpecialties([...effective.specialties]);
    setInstagram(
      (((effective as unknown) as Record<string, unknown>).instagram as string) || ""
    );
    setBookingUrl(effective.bookingUrl || "");
    setProfilePhoto(effective.imageUrl);
    setPortfolioPhotos([...effective.galleryUrls]);

    setStatus(getStylistStatus(loggedSlug));
  }, [router]);

  const handleAddSpecialty = () => {
    const trimmed = newSpecialty.trim();
    if (trimmed && !specialties.includes(trimmed)) {
      const updated = [...specialties, trimmed];
      setSpecialties(updated);
      setNewSpecialty("");
    }
  };

  const handleRemoveSpecialty = (s: string) => {
    setSpecialties(specialties.filter((sp) => sp !== s));
  };

  const handleProfilePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      setProfilePhoto(dataUrl);
    } catch {
      alert("Failed to load image. Please try again.");
    }
  };

  const handlePortfolioDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter((f) =>
      f.type.startsWith("image/")
    );
    await addPortfolioFiles(files);
  };

  const addPortfolioFiles = async (files: File[]) => {
    const newUrls: string[] = [];
    for (const file of files) {
      try {
        const url = await fileToDataUrl(file);
        newUrls.push(url);
      } catch (e) {
        console.error(e);
      }
    }
    if (newUrls.length) {
      setPortfolioPhotos((prev) => [...prev, ...newUrls]);
    }
  };

  const handlePortfolioFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((f) =>
      f.type.startsWith("image/")
    );
    await addPortfolioFiles(files);
    e.target.value = "";
  };

  const removePortfolioPhoto = (index: number) => {
    setPortfolioPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!slug) return;

    setSaving(true);
    setMessage("");

    const changes: Record<string, unknown> = {
      bio: bio.trim(),
      pronouns: pronouns.trim(),
      specialties: [...specialties],
      imageUrl: profilePhoto,
      galleryUrls: [...portfolioPhotos],
      instagram: instagram.trim() || undefined,
      // bookingUrl intentionally omitted - stylists cannot edit it
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    savePendingChanges(slug, changes as any);

    const updated = getEditableStylist(slug);
    if (updated) setStylist(updated);

    setStatus("pending");
    setMessage(
      "Changes saved successfully. They have been sent for admin approval and will go live once reviewed."
    );

    setSaving(false);
    setTimeout(() => setMessage(""), 5000);
  };

  const handleLogout = () => {
    localStorage.removeItem("stylist_logged_in");
    router.push("/stylist-login");
  };

  if (!stylist) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f4ed]">
        <div className="font-heading text-xl tracking-tight text-brand-purple">
          Preparing your private studio...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f4ed]">
      {/* Luxurious Header */}
      <header className="sticky top-0 z-50 border-b border-gold/20 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <Logo size="md" />
            <div>
              <div className="text-xs tracking-[0.2em] text-gold-dark">PRIVATE STUDIO</div>
              <div className="font-heading text-lg tracking-tight text-brand-purple">
                Stylist Portal
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              {stylist.name.split(" ")[0]}
            </div>
            <button
              onClick={handleLogout}
              className="rounded-full border border-gold/30 px-5 py-1.5 text-xs font-medium tracking-wider text-foreground transition hover:bg-gold/5 hover:text-brand-purple"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Header */}
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="text-xs tracking-[0.25em] text-gold-dark">WELCOME BACK</div>
            <h1 className="font-heading text-5xl tracking-[-0.025em] text-brand-purple">
              Your Profile
            </h1>
            <p className="mt-2 max-w-md text-lg text-muted-foreground">
              Update your public presence. All changes require approval before going live.
            </p>
          </div>

          <div className="shrink-0">
            <div
              className={cn(
                "inline-flex items-center rounded-full px-5 py-1.5 text-xs font-medium tracking-[0.15em]",
                status === "pending"
                  ? "bg-amber-100 text-amber-700 border border-amber-200"
                  : "bg-emerald-100 text-emerald-700 border border-emerald-200"
              )}
            >
              {status === "pending" ? "PENDING REVIEW" : "PUBLISHED LIVE"}
            </div>
          </div>
        </div>

        {message && (
          <div className="mb-8 rounded-2xl border border-gold/30 bg-white px-6 py-4 text-sm text-brand-purple shadow-sm">
            {message}
          </div>
        )}

        <div className="space-y-10">
          {/* Basic Information */}
          <FadeIn>
            <div className="premium-card p-9">
              <h2 className="font-heading text-2xl tracking-tight text-brand-purple mb-8">
                Basic Information
              </h2>

              <div className="grid gap-x-6 gap-y-7 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                    Pronouns
                  </label>
                  <input
                    type="text"
                    value={pronouns}
                    onChange={(e) => setPronouns(e.target.value)}
                    className="w-full rounded-2xl border border-gold/25 bg-background px-5 py-3.5 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                    Instagram
                  </label>
                  <input
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="@yourhandle"
                    className="w-full rounded-2xl border border-gold/25 bg-background px-5 py-3.5 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-7">
                <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                  Booking Link
                </label>
                <div className="rounded-2xl border border-gold/20 bg-[#f8f4ed] px-5 py-3.5 text-muted-foreground text-sm">
                  {bookingUrl || "/contact"} <span className="text-xs ml-2 text-gold-dark/60">(managed by admin)</span>
                </div>
                <p className="mt-1.5 text-xs text-gold-dark/70">This field is managed by the salon and cannot be changed here.</p>
              </div>

              <div className="mt-7">
                <label className="mb-2 block text-sm font-medium tracking-wide text-foreground">
                  Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={7}
                  className="w-full resize-y rounded-2xl border border-gold/25 bg-background p-5 text-[15px] leading-relaxed focus:border-gold focus:outline-none"
                />
              </div>
            </div>
          </FadeIn>

          {/* Specialties */}
          <FadeIn delay={40}>
            <div className="premium-card p-9">
              <h2 className="font-heading text-2xl tracking-tight text-brand-purple mb-6">
                Specialties
              </h2>

              <div className="mb-4 flex flex-wrap gap-2">
                {specialties.map((s, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-[#fdf9f3] px-4 py-1.5 text-sm"
                  >
                    {s}
                    <button
                      onClick={() => handleRemoveSpecialty(s)}
                      className="ml-1 text-gold-dark hover:text-red-500 transition"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {specialties.length === 0 && (
                  <div className="text-sm text-muted-foreground">No specialties added yet.</div>
                )}
              </div>

              <div className="flex gap-3">
                <input
                  value={newSpecialty}
                  onChange={(e) => setNewSpecialty(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSpecialty();
                    }
                  }}
                  placeholder="Add specialty (e.g. Balayage, Curly Cuts)"
                  className="flex-1 rounded-2xl border border-gold/25 bg-background px-5 py-3 focus:border-gold focus:outline-none"
                />
                <button
                  onClick={handleAddSpecialty}
                  className={cn(
                    buttonVariants({ variant: "gold-outline" }),
                    "rounded-2xl px-7"
                  )}
                >
                  Add
                </button>
              </div>
            </div>
          </FadeIn>

          {/* Profile Photo */}
          <FadeIn delay={70}>
            <div className="premium-card p-9">
              <h2 className="font-heading text-2xl tracking-tight text-brand-purple mb-6">
                Profile Photo
              </h2>

              <div className="flex flex-col gap-8 md:flex-row md:items-start">
                <div className="relative h-60 w-60 flex-shrink-0 overflow-hidden rounded-2xl ring-1 ring-gold/20 bg-[#f8f4ed]">
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      No photo selected
                    </div>
                  )}
                </div>

                <div className="flex-1 pt-2">
                  <label className="mb-3 block text-sm font-medium tracking-wide text-foreground">
                    Upload New Photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePhotoChange}
                    className="block w-full text-sm file:mr-4 file:rounded-full file:border-0 file:bg-brand-purple file:px-6 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-[#3a0a5c]"
                  />
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    Professional headshot recommended. High resolution with good lighting works best.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Portfolio Photos */}
          <FadeIn delay={100}>
            <div className="premium-card p-9">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-heading text-2xl tracking-tight text-brand-purple">
                  Portfolio Photos
                </h2>
                <span className="text-sm text-gold-dark">{portfolioPhotos.length} images</span>
              </div>

              {/* Beautiful Drop Zone */}
              <div
                onDrop={handlePortfolioDrop}
                onDragOver={(e) => e.preventDefault()}
                onDragEnter={(e) => e.preventDefault()}
                className="mb-8 flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gold/40 bg-[#fdf9f3] py-14 text-center transition hover:border-gold/60"
              >
                <div className="mb-3 text-gold-dark">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903 5 5 0 0110.39 0A4 4 0 0117 16m-7-3v7m0 0l-3-3m3 3l3-3" />
                  </svg>
                </div>
                <p className="font-medium text-brand-purple">Drop images here</p>
                <p className="text-sm text-muted-foreground mt-1">or click to browse</p>
                <label className="mt-5 cursor-pointer rounded-full border border-gold/40 bg-white px-8 py-2 text-sm font-medium tracking-wide text-brand-purple transition hover:bg-gold/5">
                  Select Files
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePortfolioFileInput}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Portfolio Grid - Luxurious */}
              {portfolioPhotos.length > 0 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {portfolioPhotos.map((url, index) => (
                    <div
                      key={index}
                      className="group relative aspect-square overflow-hidden rounded-2xl ring-1 ring-gold/15 shadow-sm"
                    >
                      <img
                        src={url}
                        alt={`Portfolio ${index + 1}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <button
                        onClick={() => removePortfolioPhoto(index)}
                        className="absolute right-3 top-3 rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </FadeIn>

          {/* Save Section */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-8 md:flex-row">
            <p className="max-w-md text-sm text-muted-foreground">
              All edits are submitted for review. They will appear on your public profile only after approval.
            </p>
            <button
              onClick={handleSave}
              disabled={saving}
              className={cn(
                buttonVariants({ variant: "brand", size: "lg" }),
                "glowing-cta rounded-full px-14 text-base font-semibold tracking-wide",
                saving && "opacity-70 cursor-wait"
              )}
            >
              {saving ? "Submitting for Review..." : "Save & Submit for Approval"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
