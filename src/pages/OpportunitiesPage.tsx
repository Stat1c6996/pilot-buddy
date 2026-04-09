import { Target, Clock, ArrowUpRight } from "lucide-react";

const mockOpportunities = [
  { id: "1", title: "Sun 'n Fun Aerospace Expo — Career Fair", type: "event", org: "Sun 'n Fun", deadline: "April 14-19, 2026", fitScore: 9, status: "upcoming", description: "Career fair with 13+ regional airlines recruiting. KLAL Lakeland." },
  { id: "2", title: "Envoy Air Cadet Program", type: "pipeline", org: "Envoy Air / American Airlines", deadline: "Rolling", fitScore: 8, status: "upcoming", description: "Level 2 entry with CFI+CFII. $15K bonus. Guaranteed hire at minimums." },
  { id: "3", title: "SkyWest Pathway Program", type: "pipeline", org: "SkyWest Airlines", deadline: "Rolling", fitScore: 7, status: "upcoming", description: "$25K tuition reimbursement. 2-3 years to captain upgrade." },
  { id: "4", title: "Piedmont Airlines Cadet Program", type: "pipeline", org: "Piedmont Airlines", deadline: "Rolling", fitScore: 7, status: "upcoming", description: "$15K signing bonus. Recruiting at MRO Americas April 21-23." },
  { id: "5", title: "AOPA Foundation Flight Training Scholarship", type: "scholarship", org: "AOPA Foundation", deadline: "June 30, 2026", fitScore: 9, status: "upcoming", description: "$250 — $14,000 scholarships for flight training." },
  { id: "6", title: "AOPA Aviation Career Expo", type: "event", org: "AOPA", deadline: "Nov 13-14, 2026", fitScore: 6, status: "upcoming", description: "Career expo in Phoenix. Major airline recruiters." },
];

const typeStyles: Record<string, string> = {
  pipeline: "bg-info/10 text-info",
  event: "bg-warning/10 text-warning",
  scholarship: "bg-success/10 text-success",
  networking: "bg-purple-500/10 text-purple-400",
  training: "bg-primary/10 text-primary",
};

export default function OpportunitiesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Opportunities</h1>
        <p className="text-sm text-muted-foreground mt-1">Pipelines, events, and scholarships to accelerate your career</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockOpportunities.map((opp) => (
          <div key={opp.id} className="glass-card-hover p-5 group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider ${typeStyles[opp.type] || "bg-muted text-muted-foreground"}`}>
                    {opp.type}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Clock className="w-3 h-3" /> {opp.deadline}
                  </span>
                </div>
                <h3 className="font-semibold text-sm mt-2">{opp.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{opp.org}</p>
                <p className="text-xs text-secondary-foreground mt-2 leading-relaxed">{opp.description}</p>
              </div>
              <span className={`text-lg font-bold font-mono ml-4 ${opp.fitScore >= 8 ? "text-success" : "text-warning"}`}>
                {opp.fitScore}
              </span>
            </div>
            <div className="mt-3 pt-3 border-t border-border flex items-center text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              Learn more <ArrowUpRight className="w-3 h-3 ml-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
