import { NextResponse } from "next/server";
import { getAdminSession, getUserSession } from "@/lib/auth";

export async function GET() {
  const [user, admin] = await Promise.all([
    getUserSession(),
    getAdminSession(),
  ]);

  return NextResponse.json({
    user,
    isAdmin: !!admin,
  });
}
