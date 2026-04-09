import { RefreshCw, Wind, Eye, Thermometer } from "lucide-react";

const mockWeather = [
  { station: "KBCT", name: "Boca Raton", metar: "KBCT 091753Z 15010KT 10SM FEW040 SCT250 30/22 A3002", conditions: "vfr" as const, winds: "150° at 10 knots", visibility: "10 statute miles", ceiling: "Few at 4,000", temp: "30°C / 22°C" },
  { station: "KFLL", name: "Fort Lauderdale", metar: "KFLL 091753Z 16012KT 10SM SCT040 BKN250 31/23 A3001", conditions: "vfr" as const, winds: "160° at 12 knots", visibility: "10 statute miles", ceiling: "Scattered at 4,000", temp: "31°C / 23°C" },
  { station: "KPBI", name: "Palm Beach Intl", metar: "KPBI 091753Z 14008KT 10SM FEW035 SCT250 29/21 A3003", conditions: "vfr" as const, winds: "140° at 8 knots", visibility: "10 statute miles", ceiling: "Few at 3,500", temp: "29°C / 21°C" },
];

const condStyles: Record<string, { bg: string; text: string; label: string }> = {
  vfr: { bg: "bg-success/10", text: "text-success", label: "VFR" },
  mvfr: { bg: "bg-info/10", text: "text-info", label: "MVFR" },
  ifr: { bg: "bg-destructive/10", text: "text-destructive", label: "IFR" },
  lifr: { bg: "bg-purple-500/10", text: "text-purple-400", label: "LIFR" },
};

export default function WeatherPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Weather</h1>
          <p className="text-sm text-muted-foreground mt-1">Pre-flight weather briefing</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground hover:bg-secondary/80 transition-colors">
          <RefreshCw className="w-3.5 h-3.5" /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {mockWeather.map((wx) => {
          const cond = condStyles[wx.conditions];
          return (
            <div key={wx.station} className="glass-card overflow-hidden">
              {/* Header */}
              <div className="p-5 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold font-mono">{wx.station}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{wx.name}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${cond.bg} ${cond.text}`}>
                    {cond.label}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Wind className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Winds</p>
                    <p className="font-medium">{wx.winds}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Eye className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Visibility</p>
                    <p className="font-medium">{wx.visibility}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <svg className="w-4 h-4 text-muted-foreground shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" d="M3 17h18M3 12h18" />
                  </svg>
                  <div>
                    <p className="text-xs text-muted-foreground">Ceiling</p>
                    <p className="font-medium">{wx.ceiling}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Thermometer className="w-4 h-4 text-muted-foreground shrink-0" />
                  <div>
                    <p className="text-xs text-muted-foreground">Temp / Dewpoint</p>
                    <p className="font-medium">{wx.temp}</p>
                  </div>
                </div>
              </div>

              {/* METAR */}
              <div className="px-5 pb-5">
                <div className="p-3 rounded-lg bg-muted/50 font-mono text-xs text-muted-foreground leading-relaxed break-all">
                  {wx.metar}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
