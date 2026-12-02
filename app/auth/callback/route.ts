import { createSupabaseServerClient } from "@/lib/auth";
import { requestOrigin } from "@/lib/request-origin";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const origin = requestOrigin(request);
  const code = request.nextUrl.searchParams.get("code");
  const next = request.nextUrl.searchParams.get("next") === "/account/reset-password"
    ? "/account/reset-password"
    : "/account";

  if (code) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(new URL(next, origin));
    }
  }

  return NextResponse.redirect(new URL("/account/login?error=auth_callback", origin));
}
