"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";
import type { StylistProfile } from "@/types";

interface PortfolioFormProps {
  profile: StylistProfile | null;
  userId: string;
}

export function PortfolioForm({ profile, userId }: PortfolioFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: profile?.name ?? "",
    slug: profile?.slug ?? "",
    title: profile?.title ?? "",
    bio: profile?.bio ?? "",
    specialties: profile?.specialties?.join(", ") ?? "",
    image_url: profile?.image_url ?? "",
    booking_url: profile?.booking_url ?? "",
    years_experience: profile?.years_experience ?? 0,
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const supabase = createClient();
    const payload = {
      user_id: userId,
      name: form.name,
      slug: form.slug,
      title: form.title,
      bio: form.bio,
      specialties: form.specialties
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      image_url: form.image_url || null,
      booking_url: form.booking_url || null,
      years_experience: Number(form.years_experience),
      gallery_urls: profile?.gallery_urls ?? [],
    };

    const { error } = profile
      ? await supabase
          .from("stylist_profiles")
          .update(payload)
          .eq("user_id", userId)
      : await supabase.from("stylist_profiles").insert(payload);

    setLoading(false);

    if (error) {
      setMessage(`Error: ${error.message}`);
      return;
    }

    setMessage("Portfolio saved successfully.");
    router.refresh();
  }

  return (
    <Card className="border-gold/25 shadow-sm">
      <CardHeader>
        <CardTitle className="font-heading text-xl font-medium">
          Your Portfolio
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Display Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">URL Slug</Label>
              <Input
                id="slug"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="your-name"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Senior Stylist & Colour Specialist"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              rows={5}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="specialties">Specialties (comma-separated)</Label>
            <Input
              id="specialties"
              value={form.specialties}
              onChange={(e) =>
                setForm({ ...form, specialties: e.target.value })
              }
              placeholder="Balayage, Cuts, Bridal"
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="image_url">Profile Photo URL</Label>
              <Input
                id="image_url"
                value={form.image_url}
                onChange={(e) =>
                  setForm({ ...form, image_url: e.target.value })
                }
                placeholder="https://..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="years_experience">Years of Experience</Label>
              <Input
                id="years_experience"
                type="number"
                min={0}
                value={form.years_experience}
                onChange={(e) =>
                  setForm({
                    ...form,
                    years_experience: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="booking_url">Booking Link</Label>
            <Input
              id="booking_url"
              value={form.booking_url}
              onChange={(e) =>
                setForm({ ...form, booking_url: e.target.value })
              }
              placeholder="/contact?s=Your+Name"
            />
          </div>
          {message && (
            <p
              className={`text-sm ${message.startsWith("Error") ? "text-destructive" : "text-primary"}`}
            >
              {message}
            </p>
          )}
          <Button
            type="submit"
            variant="brand"
            className="rounded-full"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Portfolio"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}