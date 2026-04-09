import { Briefcase, Calendar, TrendingUp, ListChecks } from "lucide-react";

const todayBriefing = {
  date: "April 9, 2026",
  newJobs: [
    { title: "CFI — Lynn University", score: 10 },
    { title: "CFI — American Flyers", score: 9 },
  ],
  deadlines: [
    { title: "Sun 'n Fun Expo", date: "April 14-19", urgent: true },
    { title: "AOPA Scholarship", date: "June 30", urgent: false },
    { title: "Envoy Cadet Window", date: "Rolling", urgent: false },
  ],
  marketPulse: "~8,000 airline pilot hires projected 2026. 24,000-pilot structural shortfall continues. 42+ open CFI positions statewide in FL. CFII rating dramatically expands opportunity pool.",
  actionItems: [
    "Apply to Lynn University CFI position",
    "Register for Sun 'n Fun career fair (April 14-19)",
    "Start Envoy Air Cadet application",
    "Research CFII add-on timeline and cost",
  ],
};

export default function BriefingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Daily Briefing</h1>
        <p className="text-sm text-muted-foreground mt-1">{todayBriefing.date}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* New Jobs */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <Briefcase className="w-4 h-4 text-primary" /> New Job Matches
          </h2>
          <div className="space-y-3">
            {todayBriefing.newJobs.map((j) => (
              <div key={j.title} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border">
                <span className="text-sm font-medium">{j.title}</span>
                <span className="text-sm font-bold font-mono text-success">{j.score}/10</span>
              </div>
            ))}
          </div>
        </div>

        {/* Deadlines */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-warning" /> Upcoming Deadlines
          </h2>
          <div className="space-y-3">
            {todayBriefing.deadlines.map((d) => (
              <div key={d.title} className={`flex items-center justify-between p-3 rounded-lg border ${d.urgent ? "bg-warning/5 border-warning/20" : "bg-secondary/30 border-border"}`}>
                <span className={`text-sm font-medium ${d.urgent ? "text-warning" : ""}`}>{d.title}</span>
                <span className="text-xs text-muted-foreground font-mono">{d.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Market Pulse */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-info" /> Market Pulse
          </h2>
          <p className="text-sm text-secondary-foreground leading-relaxed">{todayBriefing.marketPulse}</p>
        </div>

        {/* Action Items */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <ListChecks className="w-4 h-4 text-success" /> Action Items
          </h2>
          <div className="space-y-2">
            {todayBriefing.actionItems.map((item, i) => (
              <label key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer">
                <input type="checkbox" className="mt-0.5 w-4 h-4 rounded border-border bg-secondary accent-primary" />
                <span className="text-sm">{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
