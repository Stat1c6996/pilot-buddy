import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

export async function GET() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return NextResponse.json([]);
  }
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("briefings")
    .select("*")
    .order("date", { ascending: false })
    .limit(7);

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
