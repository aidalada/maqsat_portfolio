import { NextResponse } from "next/server";
import { scanMaterials } from "@/lib/materials";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = scanMaterials();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
