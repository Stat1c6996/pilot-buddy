import {
  Plane,
  Clock,
  TrendingUp,
  Calendar,
  AlertTriangle,
  ArrowUpRight,
  Target,
} from "lucide-react";

const stats = [
  { label: "Total Hours", value: "247.3", icon: Clock, change: "+32.1 this month" },
  { label: "PIC Hours", value: "180.2", icon: Plane, change: "+18.5 this month" },
  { label: "Open Applications", value: "4", icon: Target, change: "2 interviewing" },
  { label: "Upcoming Deadlines", value: "3", icon: Calendar, change: "1 urgent" },
];

const milestones = [
  { name: "Total Time", current: 247, required: 1500 },
  { name: "PIC", current: 180, required: 250 },
  { name: "Cross Country", current: 89, required: 500 },
  { name: "Night", current: 34, required: 100 },
  { name: "Instrument", current: 22, required: 75 },
];

const recentJobs = [
  { title: "CFI — Lynn University", score: 10, location: "Boca Raton, FL" },
  { title: "CFI — American Flyers", score: 9, location: "Pompano Beach, FL" },
  { title: "CFI — Sun City Aviation", score: 8, location: "Pompano Beach, FL" },
];

const alerts = [
  { text: "Sun 'n Fun Expo starts April 14 — 5 days away", urgent: true },
  { text: "AOPA Scholarship deadline June 30", urgent: false },
  { text: "Envoy Cadet application window open", urgent: false },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back, Captain. Here's your flight plan for today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, change }) => (
          <div key={label} className="glass-card p-5 group hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
            <div className="flex items-start justify-between">
              <div className="p-2 rounded-lg bg-primary/10">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="mt-4 text-2xl font-bold tracking-tight">{value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            <p className="text-[11px] text-primary/80 mt-2">{change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ATP Milestones */}
        <div className="lg:col-span-2 glass-card p-6">
          <h2 className="text-lg font-semibold mb-5">ATP Milestones</h2>
          <div className="space-y-4">
            {milestones.map((m) => {
              const pct = Math.round((m.current / m.required) * 100);
              return (
                <div key={m.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium">{m.name}</span>
                    <span className="text-xs text-muted-foreground font-mono">
                      {m.current.toLocaleString()} / {m.required.toLocaleString()} hrs
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-info transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-muted-foreground mt-1 text-right">{pct}%</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Alerts */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            Action Items
          </h2>
          <div className="space-y-3">
            {alerts.map((a, i) => (
              <div
                key={i}
                className={`p-3 rounded-lg text-sm border transition-colors ${
                  a.urgent
                    ? "bg-warning/5 border-warning/20 text-warning"
                    : "bg-secondary/50 border-border text-secondary-foreground"
                }`}
              >
                {a.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Jobs */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold mb-4">Top Job Matches</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentJobs.map((j) => (
            <div
              key={j.title}
              className="p-4 rounded-lg bg-secondary/30 border border-border hover:border-primary/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium text-sm">{j.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{j.location}</p>
                </div>
                <span className={`text-sm font-bold font-mono ${j.score >= 9 ? "text-success" : j.score >= 7 ? "text-primary" : "text-warning"}`}>
                  {j.score}/10
                </span>
              </div>
              <div className="mt-3 flex items-center text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                View details <ArrowUpRight className="w-3 h-3 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
