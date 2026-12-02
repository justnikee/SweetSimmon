import { LoginForm } from "@/components/login-form";
import { getVerifiedUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, user] = await Promise.all([searchParams, getVerifiedUser(false)]);
  if (user) redirect("/account");
  return (
    <div className="flex w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm callbackError={error === "auth_callback"} />
      </div>
    </div>
  );
}
