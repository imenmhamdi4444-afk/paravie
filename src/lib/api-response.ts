import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function apiError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export function apiServerError() {
  return NextResponse.json(
    { error: "Une erreur est survenue. Réessayez plus tard." },
    { status: 500 },
  );
}

export function parseBody<T>(
  schema: { safeParse: (data: unknown) => { success: boolean; data?: T; error?: ZodError } },
  body: unknown,
): { data: T } | { error: NextResponse } {
  const result = schema.safeParse(body);
  if (!result.success) {
    const message = result.error?.issues[0]?.message ?? "Données invalides";
    return { error: apiError(message) };
  }
  return { data: result.data as T };
}
