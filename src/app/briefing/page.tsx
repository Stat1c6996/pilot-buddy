"use client";

import { Radio, Briefcase, Calendar, TrendingUp } from "lucide-react";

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
  marketPulse:
    "~8,000 airline pilot hires projected 2026. 24,000-pilot structural shortfall continues. 42+ open CFI positions statewide in FL. CFII rating dramatically expands opportunity pool.",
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
      <div className="flex items-center gap-2">
        <Radio size={16} strokeWidth={1.5} className="text-teal-400" />
        <h1 className="text-lg font-semibold text-zinc-100">Daily Briefing</h1>
        <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400">
          {todayBriefing.date}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* New Jobs */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-300">
            <Briefcase size={14} />
            New Job Matches
          </h2>
          <ul className="space-y-2">
            {todayBriefing.newJobs.map((j) => (
              <li
                key={j.title}
                className="flex items-center justify-between rounded-md bg-zinc-800/50 px-3 py-2"
              >
                <span className="text-xs text-zinc-200">{j.title}</span>
                <span className="text-xs font-semibold text-green-400">
                  {j.score}/10
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Deadlines */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-300">
            <Calendar size={14} />
            Upcoming Deadlines
          </h2>
          <ul className="space-y-2">
            {todayBriefing.deadlines.map((d) => (
              <li
                key={d.title}
                className="flex items-center justify-between rounded-md bg-zinc-800/50 px-3 py-2"
              >
                <span className="text-xs text-zinc-200">{d.title}</span>
                <span
                  className={`text-xs ${d.urgent ? "font-semibold text-orange-400" : "text-zinc-500"}`}
                >
                  {d.date}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Market Pulse */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-medium text-zinc-300">
            <TrendingUp size={14} />
            Market Pulse
          </h2>
          <p className="text-xs leading-relaxed text-zinc-400">
            {todayBriefing.marketPulse}
          </p>
        </div>

        {/* Action Items */}
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 text-sm font-medium text-zinc-300">
            Action Items
          </h2>
          <ul className="space-y-2">
            {todayBriefing.actionItems.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-0.5 rounded border-zinc-700 bg-zinc-800"
                />
                <span className="text-xs text-zinc-300">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
