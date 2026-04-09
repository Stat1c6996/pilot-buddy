import { NextResponse } from "next/server";

const AVWX_BASE = "https://avwx.rest/api";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const station = searchParams.get("station") || "KBCT"; // Boca Raton default

  try {
    const [metarRes, tafRes] = await Promise.all([
      fetch(`${AVWX_BASE}/metar/${station}?options=info,translate`, {
        headers: { Authorization: process.env.AVWX_API_KEY || "" },
      }),
      fetch(`${AVWX_BASE}/taf/${station}?options=info,translate`, {
        headers: { Authorization: process.env.AVWX_API_KEY || "" },
      }),
    ]);

    const metar = metarRes.ok ? await metarRes.json() : null;
    const taf = tafRes.ok ? await tafRes.json() : null;

    return NextResponse.json({
      station,
      metar: metar?.raw || null,
      taf: taf?.raw || null,
      conditions: categorizeConditions(metar),
      winds: metar?.translate?.wind || null,
      visibility: metar?.translate?.visibility || null,
      ceiling: metar?.translate?.clouds || null,
      tempDewpoint: metar?.translate?.temperature || null,
      remarks: metar?.translate?.remarks || null,
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch weather" },
      { status: 500 },
    );
  }
}

function categorizeConditions(metar: Record<string, unknown> | null): string {
  if (!metar) return "unknown";
  const vis = metar.visibility as { repr?: string } | undefined;
  const visValue = vis?.repr ? parseFloat(vis.repr) : 10;
  if (visValue >= 5) return "vfr";
  if (visValue >= 3) return "mvfr";
  if (visValue >= 1) return "ifr";
  return "lifr";
}
