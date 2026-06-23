import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "../prisma";

const SESSION_COOKIE = "paravie_admin_session";

export async function loginAdmin(email: string, password: string) {
  const admin = await prisma.admin.findUnique({ where: { email } });
  if (!admin) return false;

  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) return false;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, admin.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return true;
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(SESSION_COOKIE)?.value;
  if (!sessionId) return null;

  return prisma.admin.findUnique({ where: { id: sessionId } });
}

export async function requireAdmin() {
  return getAdminSession();
}
