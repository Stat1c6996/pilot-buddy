import { NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";

export async function GET() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return NextResponse.json([]);
  }
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from("checklists")
    .select("*")
    .order("category", { ascending: true });

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PATCH(request: Request) {
  const supabase = createServerClient();
  const { id, completed } = await request.json();
  const { data, error } = await supabase
    .from("checklists")
    .update({ completed })
    .eq("id", id)
    .select()
    .single();

  if (error)
    return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
