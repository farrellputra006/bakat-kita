import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/auth/session";

export async function POST() {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { success: false, message: "Logout demo hanya tersedia saat development." },
      { status: 404 }
    );
  }

  await deleteSession();
  return NextResponse.json({ success: true, message: "Sesi demo dihapus." });
}
