"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PasswordForm({ reset = false }: { reset?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setLoading(true);
    setError("");

    try {
      const { auth } = await getBrowserSupabase();
      if (reset) {
        const { error } = await auth.updateUser({ password: String(form.get("password")) });
        if (error) {
          setError(error.message);
          return;
        }
        router.replace("/account");
        return;
      }

      const callback = new URL("/auth/callback", window.location.origin);
      callback.searchParams.set("next", "/account/reset-password");
      const { error } = await auth.resetPasswordForEmail(String(form.get("email")).trim(), {
        redirectTo: callback.href,
      });
      if (error) {
        setError("Could not request a password reset. Try again.");
      } else {
        setSent(true);
      }
    } catch {
      setError("Password reset is temporarily unavailable. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm px-4 py-8">
      <Card>
        <CardHeader><CardTitle>{reset ? "Choose a new password" : "Reset your password"}</CardTitle></CardHeader>
        <CardContent>
          {sent ? (
            <p role="status">If an account exists for that email, you’ll receive a password reset link.</p>
          ) : (
            <form className="space-y-4" onSubmit={submit}>
              <div className="grid gap-2">
                {reset ? (
                  <>
                    <Label htmlFor="password">New password</Label>
                    <Input id="password" name="password" autoComplete="new-password" type="password" minLength={6} required />
                  </>
                ) : (
                  <>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" autoComplete="email" type="email" required />
                  </>
                )}
              </div>
              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              <Button className="w-full" type="submit" disabled={loading}>
                {loading ? "Please wait…" : reset ? "Save password" : "Send reset link"}
              </Button>
            </form>
          )}
          <Link className="mt-4 inline-block text-sm underline" href="/account/login">Back to sign in</Link>
        </CardContent>
      </Card>
    </div>
  );
}
