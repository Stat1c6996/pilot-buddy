import { useState } from "react";
import { CheckSquare } from "lucide-react";

const initialChecklists = [
  {
    category: "Pre-Employment",
    items: [
      { id: "1", label: "Update resume with current flight hours", completed: true },
      { id: "2", label: "Get fresh headshot for applications", completed: false },
      { id: "3", label: "Prepare list of references (3 aviation professionals)", completed: false },
      { id: "4", label: "Update IACRA profile", completed: true },
    ],
  },
  {
    category: "Certificates & Documents",
    items: [
      { id: "5", label: "CFI certificate — current", completed: true },
      { id: "6", label: "Medical certificate — current", completed: true },
      { id: "7", label: "Flight review — current", completed: true },
      { id: "8", label: "CFII add-on — in progress", completed: false },
      { id: "9", label: "TSA background check", completed: false },
    ],
  },
  {
    category: "Career Development",
    items: [
      { id: "10", label: "Apply to 3+ CFI positions this week", completed: false },
      { id: "11", label: "Register for Sun 'n Fun career fair", completed: false },
      { id: "12", label: "Start Envoy Cadet application", completed: false },
      { id: "13", label: "Apply for AOPA scholarship (deadline June 30)", completed: false },
      { id: "14", label: "Network with 2+ working CFIs for referrals", completed: false },
    ],
  },
  {
    category: "Hour Building Goals",
    items: [
      { id: "15", label: "Log 30+ hours this month", completed: false },
      { id: "16", label: "Complete 5+ night hours", completed: false },
      { id: "17", label: "Complete 3+ XC flights", completed: false },
      { id: "18", label: "Log 5+ actual instrument hours", completed: false },
    ],
  },
];

export default function ChecklistPage() {
  const [checklists, setChecklists] = useState(initialChecklists);

  function toggleItem(catIdx: number, itemIdx: number) {
    const next = [...checklists];
    next[catIdx] = {
      ...next[catIdx],
      items: next[catIdx].items.map((item, i) =>
        i === itemIdx ? { ...item, completed: !item.completed } : item
      ),
    };
    setChecklists(next);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Checklist</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your career milestones and tasks</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {checklists.map((cat, catIdx) => {
          const done = cat.items.filter((i) => i.completed).length;
          const pct = Math.round((done / cat.items.length) * 100);
          return (
            <div key={cat.category} className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-primary" />
                  {cat.category}
                </h2>
                <span className="text-xs text-muted-foreground font-mono">{done}/{cat.items.length}</span>
              </div>
              
              {/* Progress bar */}
              <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-4">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-info transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="space-y-1">
                {cat.items.map((item, itemIdx) => (
                  <label
                    key={item.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/30 transition-colors cursor-pointer group"
                  >
                    <button
                      onClick={() => toggleItem(catIdx, itemIdx)}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                        item.completed
                          ? "border-primary bg-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      {item.completed && (
                        <svg className="w-3 h-3 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                    <span className={`text-sm transition-all ${item.completed ? "line-through text-muted-foreground" : ""}`}>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
