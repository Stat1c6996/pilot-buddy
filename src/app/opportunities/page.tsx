"use client";

import { Target } from "lucide-react";

const mockOpportunities = [
  {
    id: "1",
    title: "Sun 'n Fun Aerospace Expo — Career Fair",
    type: "event",
    org: "Sun 'n Fun",
    deadline: "April 14-19, 2026",
    fitScore: 9,
    status: "upcoming",
    description:
      "Career fair with 13+ regional airlines recruiting. KLAL Lakeland.",
  },
  {
    id: "2",
    title: "Envoy Air Cadet Program",
    type: "pipeline",
    org: "Envoy Air / American Airlines",
    deadline: "Rolling",
    fitScore: 8,
    status: "upcoming",
    description:
      "Level 2 entry with CFI+CFII. $15K bonus. Guaranteed hire at minimums.",
  },
  {
    id: "3",
    title: "SkyWest Pathway Program",
    type: "pipeline",
    org: "SkyWest Airlines",
    deadline: "Rolling",
    fitScore: 7,
    status: "upcoming",
    description: "$25K tuition reimbursement. 2-3 years to captain upgrade.",
  },
  {
    id: "4",
    title: "Piedmont Airlines Cadet Program",
    type: "pipeline",
    org: "Piedmont Airlines",
    deadline: "Rolling",
    fitScore: 7,
    status: "upcoming",
    description: "$15K signing bonus. Recruiting at MRO Americas April 21-23.",
  },
  {
    id: "5",
    title: "AOPA Foundation Flight Training Scholarship",
    type: "scholarship",
    org: "AOPA Foundation",
    deadline: "June 30, 2026",
    fitScore: 9,
    status: "upcoming",
    description: "$250 — $14,000 scholarships for flight training.",
  },
  {
    id: "6",
    title: "AOPA Aviation Career Expo",
    type: "event",
    org: "AOPA",
    deadline: "Nov 13-14, 2026",
    fitScore: 6,
    status: "upcoming",
    description: "Career expo in Phoenix. Major airline recruiters.",
  },
];

const typeBadge: Record<string, string> = {
  pipeline: "bg-blue-500/10 text-blue-400",
  event: "bg-orange-500/10 text-orange-400",
  scholarship: "bg-green-500/10 text-green-400",
  networking: "bg-purple-500/10 text-purple-400",
};

export default function OpportunitiesPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Target size={16} strokeWidth={1.5} className="text-teal-400" />
        <h1 className="text-lg font-semibold text-zinc-100">Opportunities</h1>
      </div>

      <div className="space-y-2">
        {mockOpportunities.map((opp) => (
          <div
            key={opp.id}
            className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-700"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium text-zinc-100">
                    {opp.title}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${typeBadge[opp.type] || "bg-zinc-800 text-zinc-400"}`}
                  >
                    {opp.type}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-zinc-500">{opp.org}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {opp.description}
                </p>
              </div>
              <div className="text-right">
                <span
                  className={`text-sm font-semibold ${opp.fitScore >= 8 ? "text-green-400" : "text-yellow-400"}`}
                >
                  {opp.fitScore}/10
                </span>
                <p className="mt-1 text-xs text-zinc-500">{opp.deadline}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
