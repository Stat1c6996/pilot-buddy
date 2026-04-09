import { useState } from "react";
import { Search, ExternalLink, MapPin, DollarSign, Zap } from "lucide-react";

const mockJobs = [
  { id: "1", title: "Certified Flight Instructor", company: "Lynn University", location: "Boca Raton, FL", pay: "$50-60/hr", type: "cfi", fitScore: 10, source: "direct", hourBuilding: "high", applied: false, status: "not_applied" },
  { id: "2", title: "CFI / CFII", company: "American Flyers", location: "Pompano Beach, FL", pay: "W-2 Employee", type: "cfi", fitScore: 9, source: "direct", hourBuilding: "high", applied: false, status: "not_applied" },
  { id: "3", title: "Flight Instructor", company: "Sun City Aviation", location: "Pompano Beach, FL", pay: "Contact", type: "cfi", fitScore: 8, source: "direct", hourBuilding: "high", applied: false, status: "not_applied" },
  { id: "4", title: "Flight Instructor", company: "Florida Aviation Academy", location: "Pompano Beach, FL", pay: "Contact", type: "cfi", fitScore: 8, source: "direct", hourBuilding: "high", applied: false, status: "not_applied" },
  { id: "5", title: "ATP Flight Instructor", company: "ATP Flight School", location: "Fort Lauderdale, FL", pay: "Competitive", type: "cfi", fitScore: 7, source: "jsfirm", hourBuilding: "high", applied: false, status: "not_applied" },
  { id: "6", title: "CFI / CFII", company: "Kingsky Flight Academy", location: "Lakeland, FL", pay: "Contact", type: "cfii", fitScore: 6, source: "jsfirm", hourBuilding: "medium", applied: false, status: "not_applied" },
];

const typeStyles: Record<string, string> = {
  cfi: "bg-primary/10 text-primary",
  cfii: "bg-info/10 text-info",
  charter: "bg-purple-500/10 text-purple-400",
  airline: "bg-warning/10 text-warning",
};

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = mockJobs.filter((j) => {
    if (filter !== "all" && j.type !== filter) return false;
    if (search && !j.title.toLowerCase().includes(search.toLowerCase()) && !j.company.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Jobs</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} listings matched</p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-secondary/50 py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-all"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-border bg-secondary/50 px-4 py-2.5 text-sm text-foreground focus:border-primary/50 focus:outline-none transition-all"
        >
          <option value="all">All Types</option>
          <option value="cfi">CFI</option>
          <option value="cfii">CFII</option>
          <option value="charter">Charter</option>
          <option value="airline">Airline</option>
        </select>
      </div>

      {/* Job Cards */}
      <div className="space-y-3">
        {filtered.map((job) => (
          <div key={job.id} className="glass-card-hover p-5">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold">{job.title}</h3>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider ${typeStyles[job.type] || "bg-muted text-muted-foreground"}`}>
                    {job.type}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{job.company}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                  <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" /> {job.pay}</span>
                  <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> Hour building: {job.hourBuilding}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-center">
                  <p className={`text-xl font-bold font-mono ${job.fitScore >= 8 ? "text-success" : job.fitScore >= 6 ? "text-warning" : "text-destructive"}`}>
                    {job.fitScore}
                  </p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Fit</p>
                </div>
                <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors flex items-center gap-1.5">
                  Apply <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
