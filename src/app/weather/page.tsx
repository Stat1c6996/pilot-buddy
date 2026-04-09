"use client";

import { useState } from "react";
import { Cloud, RefreshCw } from "lucide-react";

const mockWeather = [
  {
    station: "KBCT",
    name: "Boca Raton",
    metar: "KBCT 091753Z 15010KT 10SM FEW040 SCT250 30/22 A3002",
    conditions: "vfr",
    winds: "150 at 10 knots",
    visibility: "10 statute miles",
    ceiling: "Few at 4,000",
    temp: "30C / 22C",
  },
  {
    station: "KFLL",
    name: "Fort Lauderdale",
    metar: "KFLL 091753Z 16012KT 10SM SCT040 BKN250 31/23 A3001",
    conditions: "vfr",
    winds: "160 at 12 knots",
    visibility: "10 statute miles",
    ceiling: "Scattered at 4,000",
    temp: "31C / 23C",
  },
  {
    station: "KPBI",
    name: "Palm Beach Intl",
    metar: "KPBI 091753Z 14008KT 10SM FEW035 SCT250 29/21 A3003",
    conditions: "vfr",
    winds: "140 at 8 knots",
    visibility: "10 statute miles",
    ceiling: "Few at 3,500",
    temp: "29C / 21C",
  },
];

const condColor: Record<string, string> = {
  vfr: "text-green-400 bg-green-500/10",
  mvfr: "text-blue-400 bg-blue-500/10",
  ifr: "text-red-400 bg-red-500/10",
  lifr: "text-purple-400 bg-purple-500/10",
};

export default function WeatherPage() {
  const [stations] = useState(mockWeather);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cloud size={16} strokeWidth={1.5} className="text-teal-400" />
          <h1 className="text-lg font-semibold text-zinc-100">Weather</h1>
        </div>
        <button className="flex items-center gap-1.5 rounded-md border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400 hover:bg-zinc-900">
          <RefreshCw size={12} />
          Refresh
        </button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {stations.map((wx) => (
          <div
            key={wx.station}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-zinc-100">
                  {wx.station}
                </h3>
                <p className="text-xs text-zinc-500">{wx.name}</p>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${condColor[wx.conditions]}`}
              >
                {wx.conditions}
              </span>
            </div>
            <div className="mt-3 space-y-1.5 text-xs text-zinc-400">
              <p>Winds: {wx.winds}</p>
              <p>Visibility: {wx.visibility}</p>
              <p>Ceiling: {wx.ceiling}</p>
              <p>Temp/Dew: {wx.temp}</p>
            </div>
            <div className="mt-3 rounded-md bg-zinc-950 p-2">
              <p className="font-mono text-[10px] leading-relaxed text-zinc-500">
                {wx.metar}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
