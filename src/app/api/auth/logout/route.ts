import { NextResponse } from "next/server";
import { logoutAll } from "@/lib/auth";

export async function POST() {
  await logoutAll();
  return NextResponse.json({ ok: true });
}
