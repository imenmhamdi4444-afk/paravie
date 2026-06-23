import { NextResponse } from "next/server";
import { loginUser, loginAdmin } from "@/lib/auth";
import { apiError } from "@/lib/api-response";
import { loginSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Données invalides");
  }

  const { email, password } = parsed.data;

  // Try user login first
  const user = await loginUser(email, password);
  if (user) {
    return NextResponse.json({ role: "user", user });
  }

  // Fall back to admin login
  const isAdmin = await loginAdmin(email, password);
  if (isAdmin) {
    return NextResponse.json({ role: "admin" });
  }

  return apiError("Email ou mot de passe incorrect", 401);
}
