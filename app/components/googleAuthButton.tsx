"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getBrowserSupabase } from "@/lib/supabaseClient";

export function GoogleAuthButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setLoading(true);
    setError("");
    try {
      const { auth } = await getBrowserSupabase();
      const { error } = await auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: new URL("/auth/callback", window.location.origin).href },
      });
      if (!error) return;
    } catch {
      // Show the same message for provider and network errors.
    }
    setError("Could not start Google sign-in. Try again.");
    setLoading(false);
  }

  return (
    <>
      <Button type="button" variant="outline" className="w-full" disabled={loading} onClick={handleLogin}>
        Continue with Google
      </Button>
      {error && <p className="mt-2 text-sm text-red-700" role="alert">{error}</p>}
    </>
  );
}
