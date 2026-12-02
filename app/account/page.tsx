import { redirect } from "next/navigation";
import { getVerifiedUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import AccountProfile from "./account-profile";

export default async function AccountPage() {
  const user = await getVerifiedUser(false);
  if (!user) redirect("/account/login");

  const profile = await prisma.profiles.findUnique({
    where: { id: user.id },
    select: {
      email: true,
      full_name: true,
      phone: true,
      address: true,
      city: true,
      state: true,
      country: true,
      postal_code: true,
    },
  });
  const name = user.user_metadata.full_name;

  return (
    <AccountProfile
      email={user.email ?? profile?.email ?? ""}
      initialProfile={{
        full_name: profile?.full_name || (typeof name === "string" ? name : ""),
        phone: profile?.phone ?? "",
        address: profile?.address ?? "",
        city: profile?.city ?? "",
        state: profile?.state ?? "",
        country: profile?.country ?? "",
        postal_code: profile?.postal_code ?? "",
      }}
    />
  );
}
