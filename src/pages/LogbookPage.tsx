import { useState } from "react";
import { Plus, X } from "lucide-react";

const mockEntries = [
  { id: "1", date: "2026-04-08", aircraft: "C172", ident: "N12345", from: "KBCT", to: "KFLL", total: 1.5, pic: 1.5, dualGiven: 1.5, xc: 0, night: 0, inst: 0, ldgDay: 2, ldgNight: 0, remarks: "Student progress check — slow flight, power off stalls" },
  { id: "2", date: "2026-04-07", aircraft: "C172", ident: "N12345", from: "KBCT", to: "KBCT", total: 1.2, pic: 1.2, dualGiven: 1.2, xc: 0, night: 0, inst: 0, ldgDay: 3, ldgNight: 0, remarks: "Pattern work — touch and goes" },
  { id: "3", date: "2026-04-05", aircraft: "PA28", ident: "N67890", from: "KBCT", to: "KPBI", total: 2.1, pic: 2.1, dualGiven: 0, xc: 2.1, night: 0.8, inst: 0.3, ldgDay: 1, ldgNight: 1, remarks: "Night XC to Palm Beach" },
];

const totals = { total: 247.3, pic: 180.2, dualGiven: 142.8, xc: 89.4, night: 34.1, instrument: 22.6, landings: 892 };
const totalLabels: Record<string, string> = { total: "Total", pic: "PIC", dualGiven: "Dual Given", xc: "Cross Country", night: "Night", instrument: "Instrument", landings: "Landings" };

export default function LogbookPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Logbook</h1>
          <p className="text-sm text-muted-foreground mt-1">Your digital flight log</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          {showForm ? "Cancel" : "Log Flight"}
        </button>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {Object.entries(totals).map(([key, val]) => (
          <div key={key} className="glass-card p-4 text-center">
            <p className="text-[11px] text-muted-foreground uppercase tracking-wider">{totalLabels[key]}</p>
            <p className="text-xl font-bold mt-1 font-mono">{val}</p>
          </div>
        ))}
      </div>

      {/* Form */}
      {showForm && (
        <div className="glass-card p-6 animate-fade-in">
          <h2 className="text-lg font-semibold mb-4">New Flight Entry</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {["Date", "Aircraft Type", "Aircraft Ident", "From", "To", "Total Time", "PIC", "Dual Given", "XC", "Night", "Instrument", "Approaches", "Landings (Day)", "Landings (Night)"].map((field) => (
              <div key={field}>
                <label className="block text-xs text-muted-foreground mb-1.5">{field}</label>
                <input className="w-full rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none transition-all" />
              </div>
            ))}
          </div>
          <div className="mt-4">
            <label className="block text-xs text-muted-foreground mb-1.5">Remarks</label>
            <textarea className="w-full rounded-lg border border-border bg-secondary/50 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none transition-all h-20 resize-none" />
          </div>
          <div className="mt-4 flex justify-end">
            <button className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              Save Entry
            </button>
          </div>
        </div>
      )}

      {/* Entries Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                {["Date", "Aircraft", "Route", "Total", "PIC", "XC", "Night", "Inst", "Ldg", "Remarks"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockEntries.map((e) => (
                <tr key={e.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs">{e.date}</td>
                  <td className="px-4 py-3">
                    <span className="font-medium">{e.aircraft}</span>
                    <span className="text-muted-foreground ml-1 text-xs">{e.ident}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{e.from} → {e.to}</td>
                  <td className="px-4 py-3 font-mono">{e.total}</td>
                  <td className="px-4 py-3 font-mono">{e.pic}</td>
                  <td className="px-4 py-3 font-mono">{e.xc || "—"}</td>
                  <td className="px-4 py-3 font-mono">{e.night || "—"}</td>
                  <td className="px-4 py-3 font-mono">{e.inst || "—"}</td>
                  <td className="px-4 py-3 font-mono text-xs">{e.ldgDay}D / {e.ldgNight}N</td>
                  <td className="px-4 py-3 text-xs text-muted-foreground max-w-[200px] truncate">{e.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
