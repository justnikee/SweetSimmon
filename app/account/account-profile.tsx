"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabaseClient";
import type { ProfileInput } from "@/lib/profile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const fields = [
  { name: "full_name", label: "Full Name", autocomplete: "name", max: 150 },
  { name: "phone", label: "Phone", autocomplete: "tel", max: 40 },
  { name: "address", label: "Address", autocomplete: "street-address", max: 250 },
  { name: "city", label: "City", autocomplete: "address-level2", max: 100 },
  { name: "state", label: "State", autocomplete: "address-level1", max: 100 },
  { name: "country", label: "Country", autocomplete: "country-name", max: 100 },
  { name: "postal_code", label: "Postal Code", autocomplete: "postal-code", max: 20 },
] as const;

export default function AccountProfile({
  email,
  initialProfile,
}: {
  email: string;
  initialProfile: ProfileInput;
}) {
  const router = useRouter();
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setError("");
    try {
      const { auth } = await getBrowserSupabase();
      const { error } = await auth.signOut();
      if (error) throw error;
      router.replace("/account/login");
      router.refresh();
    } catch {
      setError("Could not sign out. Try again.");
    }
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = Object.fromEntries(fields.map(({ name }) => [name, form.get(name)]));
    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error ?? "Could not save your profile.");
        return;
      }
      setProfile(data.profile);
      setEditing(false);
    } catch {
      setError("Could not save your profile. Try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="container mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">My Account</h1>
        <Button onClick={handleSignOut} variant="outline">Sign Out</Button>
      </div>
      {error && <p className="mb-4 text-sm text-red-700" role="alert">{error}</p>}

      <Card>
        <CardHeader><CardTitle>Profile Information</CardTitle></CardHeader>
        <CardContent>
          <p className="mb-4"><span className="font-medium">Email</span><br />{email || "Not provided"}</p>
          {editing ? (
            <form onSubmit={saveProfile} className="space-y-4">
              {fields.map(({ name, label, autocomplete, max }) => (
                <div key={name} className="space-y-2">
                  <Label htmlFor={name}>{label}</Label>
                  <Input
                    id={name}
                    name={name}
                    type={name === "phone" ? "tel" : "text"}
                    autoComplete={autocomplete}
                    defaultValue={profile[name]}
                    maxLength={max}
                    required={name === "full_name"}
                  />
                </div>
              ))}
              <div className="flex gap-2">
                <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save Changes"}</Button>
                <Button type="button" variant="outline" disabled={saving} onClick={() => { setEditing(false); setError(""); }}>Cancel</Button>
              </div>
            </form>
          ) : (
            <>
              <dl className="grid gap-4 sm:grid-cols-2">
                {fields.map(({ name, label }) => (
                  <div key={name}>
                    <dt className="font-medium">{label}</dt>
                    <dd>{profile[name] || "Not provided"}</dd>
                  </div>
                ))}
              </dl>
              <Button className="mt-6" onClick={() => setEditing(true)}>Edit Profile</Button>
            </>
          )}
        </CardContent>
      </Card>
      <Link className="mt-6 inline-block underline" href="/account/orders">View order history</Link>
    </section>
  );
}
