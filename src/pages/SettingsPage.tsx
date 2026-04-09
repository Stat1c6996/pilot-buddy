import { Settings, MapPin, Award, Bell, Clock } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure your Pilot Buddy experience</p>
      </div>

      {/* Profile */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-5">
          <MapPin className="w-4 h-4 text-primary" /> Profile
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-muted-foreground mb-1.5">Home Airport</label>
            <input defaultValue="KBCT" className="w-full rounded-lg border border-border bg-secondary/50 px-3 py-2.5 text-sm text-foreground font-mono focus:border-primary/50 focus:outline-none transition-all" />
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1.5">Certificates Held</label>
            <input defaultValue="PPL, IR, CPL, CFI" className="w-full rounded-lg border border-border bg-secondary/50 px-3 py-2.5 text-sm text-foreground focus:border-primary/50 focus:outline-none transition-all" />
          </div>
          <div>
            <label className="block text-xs text-muted-foreground mb-1.5">Total Hours Goal</label>
            <input defaultValue="1500" type="number" className="w-full rounded-lg border border-border bg-secondary/50 px-3 py-2.5 text-sm text-foreground font-mono focus:border-primary/50 focus:outline-none transition-all" />
          </div>
        </div>
      </div>

      {/* Weather Stations */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-5">
          <Award className="w-4 h-4 text-primary" /> Weather Stations
        </h2>
        <div className="space-y-2">
          {["KBCT", "KFLL", "KPBI"].map((s) => (
            <div key={s} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border">
              <span className="font-mono text-sm font-medium">{s}</span>
              <button className="text-xs text-destructive hover:underline">Remove</button>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold flex items-center gap-2 mb-5">
          <Bell className="w-4 h-4 text-primary" /> Notifications
        </h2>
        <div className="space-y-4">
          {[
            { label: "Daily briefing", detail: "8:00 AM ET", enabled: true },
            { label: "New job alerts", detail: "Enabled", enabled: true },
            { label: "Deadline reminders", detail: "3 days before", enabled: true },
          ].map((n) => (
            <div key={n.label} className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border">
              <div>
                <p className="text-sm font-medium">{n.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{n.detail}</p>
              </div>
              <div className={`w-10 h-6 rounded-full p-0.5 cursor-pointer transition-colors ${n.enabled ? "bg-primary" : "bg-muted"}`}>
                <div className={`w-5 h-5 rounded-full bg-foreground transition-transform ${n.enabled ? "translate-x-4" : ""}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
        Save Settings
      </button>
    </div>
  );
}
