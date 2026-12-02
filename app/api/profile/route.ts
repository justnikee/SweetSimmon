import { getVerifiedUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { profileSchema } from "@/lib/profile";
import { requestOrigin } from "@/lib/request-origin";
import type { NextRequest } from "next/server";

export async function PATCH(request: NextRequest) {
  if (request.headers.get("origin") !== requestOrigin(request)) {
    return Response.json({ error: "Invalid request origin" }, { status: 403 });
  }

  try {
    const user = await getVerifiedUser();
    if (!user?.email) return Response.json({ error: "Sign in to edit your profile" }, { status: 401 });

    const profile = profileSchema.safeParse(await request.json().catch(() => null));
    if (!profile.success) {
      return Response.json({ error: "Check your name and contact details" }, { status: 400 });
    }

    const data = { ...profile.data, email: user.email };
    await prisma.profiles.upsert({
      where: { id: user.id },
      update: data,
      create: { ...data, id: user.id },
    });

    return Response.json({ profile: profile.data });
  } catch (error) {
    console.error("Profile update failed", error);
    return Response.json({ error: "Could not save your profile" }, { status: 500 });
  }
}
