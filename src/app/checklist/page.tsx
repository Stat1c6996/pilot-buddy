"use client";

import { useState } from "react";
import { CheckSquare } from "lucide-react";

const mockChecklists = [
  {
    category: "Pre-Employment",
    items: [
      {
        id: "1",
        label: "Update resume with current flight hours",
        completed: true,
      },
      {
        id: "2",
        label: "Get fresh headshot for applications",
        completed: false,
      },
      {
        id: "3",
        label: "Prepare list of references (3 aviation professionals)",
        completed: false,
      },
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
      {
        id: "10",
        label: "Apply to 3+ CFI positions this week",
        completed: false,
      },
      {
        id: "11",
        label: "Register for Sun 'n Fun career fair",
        completed: false,
      },
      { id: "12", label: "Start Envoy Cadet application", completed: false },
      {
        id: "13",
        label: "Apply for AOPA scholarship (deadline June 30)",
        completed: false,
      },
      {
        id: "14",
        label: "Network with 2+ working CFIs for referrals",
        completed: false,
      },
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
  const [checklists, setChecklists] = useState(mockChecklists);

  function toggleItem(catIdx: number, itemIdx: number) {
    const next = [...checklists];
    next[catIdx].items[itemIdx].completed =
      !next[catIdx].items[itemIdx].completed;
    setChecklists(next);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <CheckSquare size={16} strokeWidth={1.5} className="text-teal-400" />
        <h1 className="text-lg font-semibold text-zinc-100">Checklist</h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {checklists.map((cat, catIdx) => {
          const done = cat.items.filter((i) => i.completed).length;
          return (
            <div
              key={cat.category}
              className="rounded-lg border border-zinc-800 bg-zinc-900 p-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-zinc-300">
                  {cat.category}
                </h2>
                <span className="text-xs text-zinc-500">
                  {done}/{cat.items.length}
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {cat.items.map((item, itemIdx) => (
                  <li key={item.id} className="flex items-center gap-2">
                    <button
                      onClick={() => toggleItem(catIdx, itemIdx)}
                      className={`h-4 w-4 shrink-0 rounded border transition-colors ${
                        item.completed
                          ? "border-teal-500 bg-teal-500"
                          : "border-zinc-600 bg-zinc-800 hover:border-zinc-500"
                      }`}
                    />
                    <span
                      className={`text-xs ${item.completed ? "text-zinc-600 line-through" : "text-zinc-300"}`}
                    >
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
