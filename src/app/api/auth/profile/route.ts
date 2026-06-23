import { NextResponse } from "next/server";
import { getUserSession, updateUserProfile } from "@/lib/auth";
import { apiError } from "@/lib/api-response";
import { profileSchema } from "@/lib/validations";

export async function GET() {
  const user = await getUserSession();
  if (!user) return apiError("Non connecté", 401);
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  const user = await getUserSession();
  if (!user) return apiError("Non connecté", 401);

  const body = await request.json();
  const parsed = profileSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Données invalides");
  }

  const updated = await updateUserProfile(user.id, parsed.data);
  return NextResponse.json({ user: updated });
}
