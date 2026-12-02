import { redirect } from "next/navigation";
import { getVerifiedUser } from "@/lib/auth";
import PasswordForm from "../password-form";

export default async function ResetPasswordPage() {
  if (!await getVerifiedUser(false)) redirect("/account/recover");
  return <PasswordForm reset />;
}
