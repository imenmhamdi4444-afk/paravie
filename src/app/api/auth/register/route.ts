import { NextResponse } from "next/server";
import { registerUser } from "@/lib/auth";
import { apiError } from "@/lib/api-response";
import { registerSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Données invalides");
  }

  const result = await registerUser(parsed.data);

  if ("error" in result) {
    return apiError(result.error as string);
  }

  return NextResponse.json({ user: result.user });
}
