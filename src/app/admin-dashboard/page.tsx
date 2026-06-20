"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import {
  getAllPending,
  approveChanges,
  rejectChanges,
  getEffectiveStylist,
  clearAllPending,
  saveDirectChanges,
  getAllEffectiveStylists,
  fileToDataUrl,
  getPendingChanges,
  getCodeForSlug,
  updateStylistCode,
} from "@/lib/stylist-data";
import { cn } from "@/lib/utils";
import type { Stylist } from "@/types";

export default function AdminDashboard() {
  const [allStylists, setAllStylists] = useState<Stylist[]>([]);
  const [message, setMessage] = useState("");
  const [editingSlug, setEditingSlug] = useState<string | null>(null);

  // Code editing in All Stylists list
  const [codeEditSlug, setCodeEditSlug] = useState<string | null>(null);
  const [newCodeValue, setNewCodeValue] = useState("");

  // Direct edit form state (full control for admin)
  const [editBio, setEditBio] = useState("");
  const [editPronouns, setEditPronouns] = useState("");
  const [editSpecialties, setEditSpecialties] = useState<string[]>([]);
  const [editNewSpecialty, setEditNewSpecialty] = useState("");
  const [editInstagram, setEditInstagram] = useState("");
  const [editBookingUrl, setEditBookingUrl] = useState("");
  const [editCode, setEditCode] = useState("");
  const [editProfilePhoto, setEditProfilePhoto] = useState("");
  const [editPortfolioPhotos, setEditPortfolioPhotos] = useState<string[]>([]);

  const router = useRouter();

  const loadData = () => {
    const effectiveList = getAllEffectiveStylists();
    setAllStylists(effectiveList);
  };

  const loadEditForm = (slug: string) => {
    const current = getEffectiveStylist(slug);
    if (!current) return;

    setEditingSlug(slug);
    setEditBio(current.bio);
    setEditPronouns(current.pronouns);
    setEditSpecialties([...current.specialties]);
    setEditInstagram((((current as unknown) as Record<string, unknown>).instagram as string) || "");
    setEditBookingUrl(current.bookingUrl || "");
    setEditCode(getCodeForSlug(slug));
    setEditProfilePhoto(current.imageUrl);
    setEditPortfolioPhotos([...current.galleryUrls]);
    setEditNewSpecialty("");
  };

  const cancelEdit = () => {
    setEditingSlug(null);
    setEditNewSpecialty("");
  };

  const startCodeEdit = (slug: string) => {
    setCodeEditSlug(slug);
    setNewCodeValue(getCodeForSlug(slug));
  };

  const saveCodeEdit = () => {
    if (!codeEditSlug || !newCodeValue.trim()) return;
    updateStylistCode(codeEditSlug, newCodeValue);
    setMessage(`Secret code updated for ${codeEditSlug}. New code: ${newCodeValue.toUpperCase()}`);
    setCodeEditSlug(null);
    setNewCodeValue("");
    setTimeout(() => setMessage(""), 4000);
  };

  const cancelCodeEdit = () => {
    setCodeEditSlug(null);
    setNewCodeValue("");
  };

  useEffect(() => {
    const isAdmin = localStorage.getItem("admin_logged_in");
    if (!isAdmin) {
      router.push("/admin-login");
      return;
    }
    loadData();
  }, [router]);

  const handleApprove = (slug: string) => {
    approveChanges(slug);
    setMessage(`Approved changes for ${slug}. Updates are now live on the public site.`);
    loadData();
    setTimeout(() => setMessage(""), 4000);
  };

  const handleReject = (slug: string) => {
    rejectChanges(slug);
    setMessage(`Rejected changes for ${slug}.`);
    loadData();
    setTimeout(() => setMessage(""), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_logged_in");
    router.push("/admin-login");
  };

  // Direct admin edit save
  const handleSaveDirectEdit = () => {
    if (!editingSlug) return;

    const changes: Record<string, unknown> = {
      bio: editBio.trim(),
      pronouns: editPronouns.trim(),
      specialties: [...editSpecialties],
      imageUrl: editProfilePhoto,
      galleryUrls: [...editPortfolioPhotos],
      instagram: editInstagram.trim() || undefined,
      bookingUrl: editBookingUrl.trim() || "/contact",
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    saveDirectChanges(editingSlug, changes as any);

    // Save code if changed
    if (editCode && editCode !== getCodeForSlug(editingSlug)) {
      updateStylistCode(editingSlug, editCode);
    }

    setMessage(`Direct changes saved for ${editingSlug}. They are now live.`);
    cancelEdit();
    loadData();
    setTimeout(() => setMessage(""), 4000);
  };

  // Edit form helpers
  const addEditSpecialty = () => {
    const trimmed = editNewSpecialty.trim();
    if (trimmed && !editSpecialties.includes(trimmed)) {
      setEditSpecialties([...editSpecialties, trimmed]);
      setEditNewSpecialty("");
    }
  };

  const removeEditSpecialty = (s: string) => {
    setEditSpecialties(editSpecialties.filter((sp) => sp !== s));
  };

  const handleEditProfilePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToDataUrl(file);
      setEditProfilePhoto(dataUrl);
    } catch {
      alert("Failed to load image");
    }
  };

  const handleEditPortfolioDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
    const newUrls: string[] = [];
    for (const file of files) {
      try {
        newUrls.push(await fileToDataUrl(file));
      } catch {}
    }
    if (newUrls.length) setEditPortfolioPhotos((prev) => [...prev, ...newUrls]);
  };

  const handleEditPortfolioInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
    const newUrls: string[] = [];
    for (const file of files) {
      try {
        newUrls.push(await fileToDataUrl(file));
      } catch {}
    }
    if (newUrls.length) setEditPortfolioPhotos((prev) => [...prev, ...newUrls]);
    e.target.value = "";
  };

  const removeEditPortfolio = (index: number) => {
    setEditPortfolioPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const pendingSlugs = Object.keys(getAllPending());

  return (
    <div className="min-h-screen bg-[#f8f4ed]">
      {/* Luxurious Header */}
      <header className="sticky top-0 z-50 border-b border-gold/20 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-4">
            <Logo size="md" />
            <div>
              <div className="text-xs tracking-[0.2em] text-gold-dark">OWNER PORTAL</div>
              <div className="font-heading text-lg tracking-tight text-brand-purple">
                Admin Dashboard
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/stylist-login"
              className="text-sm text-muted-foreground hover:text-gold-dark transition"
            >
              Stylist Portal
            </Link>
            <button
              onClick={handleLogout}
              className="rounded-full border border-gold/30 px-5 py-1.5 text-xs font-medium tracking-wider text-foreground transition hover:bg-gold/5 hover:text-brand-purple"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8">
          <div className="text-xs tracking-[0.25em] text-gold-dark">OWNER CONTROL CENTER</div>
          <h1 className="font-heading text-5xl tracking-[-0.025em] text-brand-purple">
            Stylist Management
          </h1>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">
            Review pending submissions or directly edit any stylist profile (including booking links).
          </p>
        </div>

        {message && (
          <div className="mb-8 rounded-2xl border border-gold/30 bg-white px-6 py-4 text-sm shadow-sm">
            {message}
          </div>
        )}

        {/* Direct Edit Panel (when active) */}
        {editingSlug && (
          <div className="mb-10 rounded-3xl border border-gold/30 bg-white p-9 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-xs tracking-[0.2em] text-gold-dark">DIRECT EDIT MODE</div>
                <h2 className="font-heading text-3xl tracking-tight text-brand-purple">
                  Editing {allStylists.find((s) => s.slug === editingSlug)?.name}
                </h2>
              </div>
              <button
                onClick={cancelEdit}
                className="text-sm text-gold-dark hover:text-brand-purple"
              >
                Cancel Edit
              </button>
            </div>

            {/* Full Powerful Edit Form for Admin */}
            <div className="space-y-8">
              <div className="grid md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-sm font-medium mb-2">Pronouns</label>
                  <input
                    value={editPronouns}
                    onChange={(e) => setEditPronouns(e.target.value)}
                    className="w-full rounded-2xl border border-gold/25 px-5 py-3 focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Instagram</label>
                  <input
                    value={editInstagram}
                    onChange={(e) => setEditInstagram(e.target.value)}
                    className="w-full rounded-2xl border border-gold/25 px-5 py-3 focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Booking Link (editable by admin only)</label>
                <input
                  value={editBookingUrl}
                  onChange={(e) => setEditBookingUrl(e.target.value)}
                  className="w-full rounded-2xl border border-gold/25 px-5 py-3 focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Secret Code (editable by admin)</label>
                <input
                  value={editCode}
                  onChange={(e) => setEditCode(e.target.value.toUpperCase())}
                  className="w-full rounded-2xl border border-gold/25 px-5 py-3 focus:border-gold font-mono tracking-widest"
                  placeholder="RWC-XXXX"
                />
                <p className="text-xs text-gold-dark/70 mt-1">Changing this updates the login code immediately.</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  rows={6}
                  className="w-full rounded-2xl border border-gold/25 p-5 focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Specialties</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {editSpecialties.map((s, i) => (
                    <span key={i} className="rounded-full border border-gold/30 bg-[#fdf9f3] px-4 py-1 text-sm flex items-center gap-2">
                      {s}
                      <button onClick={() => removeEditSpecialty(s)} className="text-gold-dark">×</button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <input
                    value={editNewSpecialty}
                    onChange={(e) => setEditNewSpecialty(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addEditSpecialty()}
                    placeholder="Add specialty"
                    className="flex-1 rounded-2xl border border-gold/25 px-5 py-3"
                  />
                  <button onClick={addEditSpecialty} className={cn(buttonVariants({ variant: "gold-outline" }), "rounded-2xl px-6")}>Add</button>
                </div>
              </div>

              {/* Profile Photo */}
              <div>
                <label className="block text-sm font-medium mb-3">Profile Photo</label>
                <div className="flex gap-8">
                  <div className="h-44 w-44 rounded-2xl overflow-hidden ring-1 ring-gold/20 bg-[#f8f4ed]">
                    {editProfilePhoto && <img src={editProfilePhoto} alt="Preview" className="h-full w-full object-cover" />}
                  </div>
                  <div>
                    <input type="file" accept="image/*" onChange={handleEditProfilePhoto} className="block text-sm file:mr-4 file:rounded-full file:border-0 file:bg-brand-purple file:px-6 file:py-2.5 file:text-sm file:font-medium file:text-white" />
                  </div>
                </div>
              </div>

              {/* Portfolio */}
              <div>
                <label className="block text-sm font-medium mb-3">Portfolio Gallery</label>
                <div
                  onDrop={handleEditPortfolioDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="mb-4 rounded-2xl border-2 border-dashed border-gold/40 bg-[#fdf9f3] p-8 text-center"
                >
                  Drop images here or 
                  <label className="ml-2 cursor-pointer text-brand-purple underline">choose files
                    <input type="file" multiple accept="image/*" onChange={handleEditPortfolioInput} className="hidden" />
                  </label>
                </div>
                {editPortfolioPhotos.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
                    {editPortfolioPhotos.map((url, i) => (
                      <div key={i} className="relative aspect-square rounded-2xl overflow-hidden ring-1 ring-gold/15">
                        <img src={url} alt={`Portfolio ${i}`} className="h-full w-full object-cover" />
                        <button onClick={() => removeEditPortfolio(i)} className="absolute top-2 right-2 rounded bg-black/70 text-white text-xs px-2 py-0.5">Remove</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-gold/20">
                <button onClick={cancelEdit} className={cn(buttonVariants({ variant: "gold-outline" }), "rounded-full px-8")}>Cancel</button>
                <button onClick={handleSaveDirectEdit} className={cn(buttonVariants({ variant: "brand" }), "glowing-cta rounded-full px-10")}>
                  Save Direct Changes (Live Immediately)
                </button>
              </div>
            </div>
          </div>
        )}

        {/* All Stylists List - Clean & Powerful */}
        <div className="mb-8">
          <h2 className="font-heading text-3xl tracking-tight text-brand-purple mb-6">All Stylists</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {allStylists.map((stylist) => {
              const freshPending = getPendingChanges(stylist.slug) as Record<string, unknown> | undefined;
              const hasPending = !!freshPending && Object.keys(freshPending).length > 0;
              const status = hasPending ? "pending" : "live";

              return (
                <div key={stylist.slug} className="premium-card p-7 flex flex-col">
                  <div className="flex gap-6">
                    <div className="h-24 w-24 rounded-2xl overflow-hidden ring-1 ring-gold/20 flex-shrink-0 bg-[#f8f4ed]">
                      {stylist.imageUrl && <img src={stylist.imageUrl} alt={stylist.name} className="h-full w-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between">
                        <div>
                          <div className="font-heading text-2xl tracking-tight text-brand-purple">{stylist.name}</div>
                          <div className="text-sm text-gold-dark">{stylist.pronouns} · {stylist.title}</div>
                        </div>
                        <div className={cn(
                          "text-xs px-3 py-1 rounded-full self-start tracking-widest",
                          status === "pending" ? "bg-amber-100 text-amber-700 border border-amber-200" : "bg-emerald-100 text-emerald-700 border border-emerald-200"
                        )}>
                          {status.toUpperCase()}
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{stylist.bio}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {stylist.specialties.slice(0, 4).map((s, i) => (
                          <span key={i} className="text-xs border border-gold/25 rounded px-2 py-0.5">{s}</span>
                        ))}
                      </div>

                      {/* Secret Code - editable directly in list */}
                      <div className="mt-4 pt-3 border-t border-gold/15 text-sm">
                        <div className="font-medium text-gold-dark mb-1">Secret Code</div>
                        {codeEditSlug === stylist.slug ? (
                          <div className="flex gap-2">
                            <input
                              value={newCodeValue}
                              onChange={(e) => setNewCodeValue(e.target.value.toUpperCase())}
                              className="flex-1 rounded border border-gold/30 px-2 py-1 text-xs font-mono tracking-widest"
                              placeholder="RWC-XXXX"
                            />
                            <button
                              onClick={saveCodeEdit}
                              className="text-xs px-3 bg-brand-purple text-white rounded hover:bg-[#3a0a5c]"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelCodeEdit}
                              className="text-xs px-2 text-gold-dark hover:text-brand-purple"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 font-mono tracking-widest text-sm">
                            {getCodeForSlug(stylist.slug)}
                            <button
                              onClick={() => startCodeEdit(stylist.slug)}
                              className="text-xs text-brand-purple hover:underline ml-1"
                            >
                              Edit
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 flex gap-3 border-t border-gold/15">
                    <button
                      onClick={() => loadEditForm(stylist.slug)}
                      className={cn(buttonVariants({ variant: "gold-outline" }), "flex-1 rounded-full")}
                    >
                      Edit Directly
                    </button>
                    {hasPending && (
                      <button
                        onClick={() => {
                          // Scroll to pending section or highlight
                          const el = document.getElementById(`pending-${stylist.slug}`);
                          el?.scrollIntoView({ behavior: "smooth", block: "center" });
                        }}
                        className={cn(buttonVariants({ variant: "brand" }), "flex-1 rounded-full")}
                      >
                        Review Pending
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pending Reviews Section */}
        <div>
          <h2 className="font-heading text-3xl tracking-tight text-brand-purple mb-6">Pending Submissions</h2>

          {pendingSlugs.length === 0 ? (
            <div className="rounded-2xl border border-gold/15 bg-white p-10 text-center text-muted-foreground">
              No pending changes from stylists.
            </div>
          ) : (
            <div className="space-y-6">
              {pendingSlugs.map((slug) => {
                const stylist = allStylists.find((s) => s.slug === slug) || getEffectiveStylist(slug);
                const changes = (getPendingChanges(slug) as Record<string, unknown>) || {};
                if (!stylist) return null;

                return (
                  <div id={`pending-${slug}`} key={slug} className="premium-card p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <div className="font-heading text-2xl text-brand-purple">{stylist.name}</div>
                        <div className="text-sm text-gold-dark">{slug}</div>
                      </div>
                      <div className="flex gap-3">
                        <button onClick={() => handleApprove(slug)} className={cn(buttonVariants({ variant: "brand" }), "rounded-full px-8")}>Approve</button>
                        <button onClick={() => handleReject(slug)} className={cn(buttonVariants({ variant: "gold-outline" }), "rounded-full px-8")}>Reject</button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-x-10 gap-y-6 text-sm">
                      {changes.bio ? <div><span className="font-medium text-gold-dark">New Bio:</span><p className="mt-1 text-muted-foreground">{String(changes.bio)}</p></div> : null}
                      {changes.pronouns ? <div><span className="font-medium text-gold-dark">Pronouns:</span> {String(changes.pronouns)}</div> : null}
                      {changes.specialties ? <div><span className="font-medium text-gold-dark">Specialties:</span> {(changes.specialties as string[]).join(", ")}</div> : null}
                      {Boolean((changes as Record<string, unknown>).instagram) ? <div><span className="font-medium text-gold-dark">Instagram:</span> {String((changes as Record<string, unknown>).instagram)}</div> : null}
                      {changes.bookingUrl ? <div><span className="font-medium text-gold-dark">Booking Link:</span> {String(changes.bookingUrl)}</div> : null}
                      {changes.imageUrl ? <div><span className="font-medium text-gold-dark">New Profile Photo</span><div className="mt-2 h-32 w-32 rounded-xl overflow-hidden ring-1 ring-gold/20"><img src={String(changes.imageUrl)} className="h-full w-full object-cover" alt="New profile" /></div></div> : null}
                      {Array.isArray(changes.galleryUrls) && changes.galleryUrls.length > 0 && (
                        <div className="md:col-span-2">
                          <span className="font-medium text-gold-dark">New Portfolio Images ({(changes.galleryUrls as string[]).length})</span>
                          <div className="mt-3 grid grid-cols-4 sm:grid-cols-6 gap-3">
                            {(changes.galleryUrls as string[]).map((u, i) => <div key={i} className="aspect-square rounded-lg overflow-hidden ring-1 ring-gold/15"><img src={String(u)} className="h-full w-full object-cover" alt={`New portfolio ${i}`} /></div>)}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={() => {
              if (confirm("Clear ALL pending changes?")) {
                clearAllPending();
                loadData();
              }
            }}
            className="text-xs tracking-[0.2em] text-gold-dark/70 hover:text-red-600"
          >
            CLEAR ALL PENDING (DEV ONLY)
          </button>
        </div>
      </div>
    </div>
  );
}
