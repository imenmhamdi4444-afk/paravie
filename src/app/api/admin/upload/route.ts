import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { apiError, apiServerError } from "@/lib/api-response";
import { getSupabaseAdmin, isStorageConfigured } from "@/lib/supabase";

const BUCKET = "products";
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(request: Request) {
  const admin = await requireAdmin();
  if (!admin) return apiError("Non autorisé", 401);

  if (!isStorageConfigured()) {
    return apiError(
      "Upload non configuré. Ajoutez NEXT_PUBLIC_SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY dans .env, puis créez le bucket « products » dans Supabase Storage.",
      503,
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
      return apiError("Fichier requis");
    }

    if (!ALLOWED.includes(file.type)) {
      return apiError("Format accepté : JPG, PNG, WebP, GIF");
    }

    if (file.size > MAX_SIZE) {
      return apiError("Image trop volumineuse (max 5 Mo)");
    }

    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const supabase = getSupabaseAdmin()!;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error } = await supabase.storage
      .from(BUCKET)
      .upload(path, buffer, { contentType: file.type, upsert: false });

    if (error) {
      return apiError(
        error.message.includes("Bucket not found")
          ? `Créez le bucket « ${BUCKET} » dans Supabase → Storage (public)`
          : error.message,
      );
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);

    return NextResponse.json({ url: data.publicUrl });
  } catch {
    return apiServerError();
  }
}
