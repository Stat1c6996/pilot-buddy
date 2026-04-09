"use client";

import { useState } from "react";
import { Search, Filter, ExternalLink } from "lucide-react";

const mockJobs = [
  {
    id: "1",
    title: "Certified Flight Instructor",
    company: "Lynn University",
    location: "Boca Raton, FL",
    pay: "$50-60/hr",
    type: "cfi",
    fitScore: 10,
    source: "direct",
    hourBuilding: "high",
    applied: false,
    status: "not_applied",
  },
  {
    id: "2",
    title: "CFI / CFII",
    company: "American Flyers",
    location: "Pompano Beach, FL",
    pay: "W-2 Employee",
    type: "cfi",
    fitScore: 9,
    source: "direct",
    hourBuilding: "high",
    applied: false,
    status: "not_applied",
  },
  {
    id: "3",
    title: "Flight Instructor",
    company: "Sun City Aviation",
    location: "Pompano Beach, FL",
    pay: "Contact",
    type: "cfi",
    fitScore: 8,
    source: "direct",
    hourBuilding: "high",
    applied: false,
    status: "not_applied",
  },
  {
    id: "4",
    title: "Flight Instructor",
    company: "Florida Aviation Academy",
    location: "Pompano Beach, FL",
    pay: "Contact",
    type: "cfi",
    fitScore: 8,
    source: "direct",
    hourBuilding: "high",
    applied: false,
    status: "not_applied",
  },
  {
    id: "5",
    title: "ATP Flight Instructor",
    company: "ATP Flight School",
    location: "Fort Lauderdale, FL",
    pay: "Competitive",
    type: "cfi",
    fitScore: 7,
    source: "jsfirm",
    hourBuilding: "high",
    applied: false,
    status: "not_applied",
  },
  {
    id: "6",
    title: "CFI / CFII",
    company: "Kingsky Flight Academy",
    location: "Lakeland, FL",
    pay: "Contact",
    type: "cfii",
    fitScore: 6,
    source: "jsfirm",
    hourBuilding: "medium",
    applied: false,
    status: "not_applied",
  },
];

const typeColors: Record<string, string> = {
  cfi: "bg-teal-500/10 text-teal-400",
  cfii: "bg-blue-500/10 text-blue-400",
  charter: "bg-purple-500/10 text-purple-400",
  airline: "bg-orange-500/10 text-orange-400",
};

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = mockJobs.filter((j) => {
    if (filter !== "all" && j.type !== filter) return false;
    if (
      search &&
      !j.title.toLowerCase().includes(search.toLowerCase()) &&
      !j.company.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-zinc-100">Jobs</h1>
        <span className="text-xs text-zinc-500">
          {filtered.length} listings
        </span>
      </div>

      {/* Search + Filter */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-700 focus:outline-none"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-300 focus:border-zinc-700 focus:outline-none"
        >
          <option value="all">All Types</option>
          <option value="cfi">CFI</option>
          <option value="cfii">CFII</option>
          <option value="charter">Charter</option>
          <option value="airline">Airline</option>
        </select>
      </div>

      {/* Job List */}
      <div className="space-y-2">
        {filtered.map((job) => (
          <div
            key={job.id}
            className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-700"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-medium text-zinc-100">
                  {job.title}
                </h3>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${typeColors[job.type] || "bg-zinc-800 text-zinc-400"}`}
                >
                  {job.type.toUpperCase()}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-zinc-400">
                {job.company} — {job.location}
              </p>
              <div className="mt-1.5 flex items-center gap-3 text-xs text-zinc-500">
                <span>{job.pay}</span>
                <span>Hour Building: {job.hourBuilding}</span>
                <span>Source: {job.source}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-sm font-semibold ${job.fitScore >= 8 ? "text-green-400" : job.fitScore >= 6 ? "text-yellow-400" : "text-orange-400"}`}
              >
                {job.fitScore}/10
              </span>
              <button className="rounded-md border border-zinc-700 px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:bg-zinc-800">
                Apply
              </button>
              <ExternalLink size={14} className="text-zinc-600" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
