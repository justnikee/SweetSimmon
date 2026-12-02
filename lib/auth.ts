import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

type CookieStore = Awaited<ReturnType<typeof cookies>>;

export function hasSupabaseSession(cookies: readonly { name: string; value: string }[]) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return false;

  const project = new URL(url).hostname.split(".")[0];
  const sessionCookie = "sb-" + project + "-auth-token";
  return cookies.some(({ name, value }) => Boolean(value) &&
    (name === sessionCookie || name.startsWith(sessionCookie + ".")));
}

function makeSupabaseServerClient(cookieStore: CookieStore, writeCookies: boolean) {
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll(cookiesToSet) {
          if (!writeCookies) return;
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        },
      },
    }
  );
}

export async function createSupabaseServerClient() {
  return makeSupabaseServerClient(await cookies(), true);
}

export async function getVerifiedUser(writeCookies = true) {
  const cookieStore = await cookies();
  if (!hasSupabaseSession(cookieStore.getAll())) return null;

  const supabase = makeSupabaseServerClient(cookieStore, writeCookies);
  const { data, error } = await supabase.auth.getUser();

  if (error && (error.status === 0 || (error.status ?? 0) >= 500)) {
    throw new Error("Supabase Auth is unavailable");
  }

  return data.user;
}
