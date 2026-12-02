"use client";

import { useState, type ComponentProps, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getBrowserSupabase } from "@/lib/supabaseClient";
import { GoogleAuthButton } from "@/app/components/googleAuthButton";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm({ className, ...props }: ComponentProps<"div">) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [awaitingConfirmation, setAwaitingConfirmation] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim();
    if (name.length < 3) {
      setError("Enter a name of at least three characters.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const { auth } = await getBrowserSupabase();
      const { data, error } = await auth.signUp({
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
        options: {
          data: { name, full_name: name },
          emailRedirectTo: new URL("/auth/callback", window.location.origin).href,
        },
      });
      if (error) {
        setError(error.message);
      } else if (data.session) {
        router.replace("/account");
      } else {
        setAwaitingConfirmation(true);
      }
    } catch {
      setError("Registration is temporarily unavailable. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader><CardTitle>Create an account</CardTitle></CardHeader>
        <CardContent>
          {awaitingConfirmation ? (
            <p role="status">Check your email for a link to confirm your account.</p>
          ) : (
            <>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" autoComplete="name" minLength={3} maxLength={150} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" name="password" type="password" autoComplete="new-password" minLength={6} required />
                </div>
                {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
                <Button className="w-full" type="submit" disabled={submitting}>
                  {submitting ? "Creating account…" : "Create account"}
                </Button>
              </form>
              <div className="mt-4"><GoogleAuthButton /></div>
            </>
          )}
          <p className="mt-4 text-center text-sm">
            Already registered? <Link className="underline" href="/account/login">Sign in</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
