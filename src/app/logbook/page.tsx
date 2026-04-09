"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const mockEntries = [
  {
    id: "1",
    date: "2026-04-08",
    aircraft: "C172",
    ident: "N12345",
    from: "KBCT",
    to: "KFLL",
    total: 1.5,
    pic: 1.5,
    dualGiven: 1.5,
    xc: 0,
    night: 0,
    inst: 0,
    ldgDay: 2,
    ldgNight: 0,
    remarks: "Student progress check — slow flight, power off stalls",
  },
  {
    id: "2",
    date: "2026-04-07",
    aircraft: "C172",
    ident: "N12345",
    from: "KBCT",
    to: "KBCT",
    total: 1.2,
    pic: 1.2,
    dualGiven: 1.2,
    xc: 0,
    night: 0,
    inst: 0,
    ldgDay: 3,
    ldgNight: 0,
    remarks: "Pattern work — touch and goes",
  },
  {
    id: "3",
    date: "2026-04-05",
    aircraft: "PA28",
    ident: "N67890",
    from: "KBCT",
    to: "KPBI",
    total: 2.1,
    pic: 2.1,
    dualGiven: 0,
    xc: 2.1,
    night: 0.8,
    inst: 0.3,
    ldgDay: 1,
    ldgNight: 1,
    remarks: "Night XC to Palm Beach",
  },
];

const totals = {
  total: 247.3,
  pic: 180.2,
  dualGiven: 142.8,
  xc: 89.4,
  night: 34.1,
  instrument: 22.6,
  landings: 892,
};

export default function LogbookPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-zinc-100">Logbook</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-1.5 rounded-md bg-teal-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-teal-500"
        >
          <Plus size={14} /> Log Flight
        </button>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-7">
        {Object.entries(totals).map(([key, val]) => (
          <div
            key={key}
            className="rounded-md border border-zinc-800 bg-zinc-900 p-3 text-center"
          >
            <p className="text-xs text-zinc-500 capitalize">
              {key === "xc" ? "XC" : key}
            </p>
            <p className="text-sm font-semibold text-zinc-100">{val}</p>
          </div>
        ))}
      </div>

      {/* Log form placeholder */}
      {showForm && (
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 text-sm font-medium text-zinc-300">
            New Flight Entry
          </h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              "Date",
              "Aircraft Type",
              "Aircraft Ident",
              "From",
              "To",
              "Total Time",
              "PIC",
              "Dual Given",
              "XC",
              "Night",
              "Instrument",
              "Approaches",
              "Landings (Day)",
              "Landings (Night)",
            ].map((field) => (
              <div key={field}>
                <label className="text-xs text-zinc-500">{field}</label>
                <input className="mt-1 w-full rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-sm text-zinc-100 focus:border-zinc-700 focus:outline-none" />
              </div>
            ))}
          </div>
          <div className="mt-3">
            <label className="text-xs text-zinc-500">Remarks</label>
            <textarea
              className="mt-1 w-full rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1.5 text-sm text-zinc-100 focus:border-zinc-700 focus:outline-none"
              rows={2}
            />
          </div>
          <div className="mt-3 flex gap-2">
            <button className="rounded-md bg-teal-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-500">
              Save Entry
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="rounded-md border border-zinc-700 px-3 py-1.5 text-xs text-zinc-400 hover:bg-zinc-800"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Entries table */}
      <div className="overflow-x-auto rounded-lg border border-zinc-800">
        <table className="w-full text-xs">
          <thead className="bg-zinc-900 text-zinc-500">
            <tr>
              {[
                "Date",
                "A/C",
                "Ident",
                "From",
                "To",
                "Total",
                "PIC",
                "Dual Given",
                "XC",
                "Night",
                "Inst",
                "Ldg",
                "Remarks",
              ].map((h) => (
                <th key={h} className="px-3 py-2 text-left font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {mockEntries.map((e) => (
              <tr key={e.id} className="text-zinc-300 hover:bg-zinc-900/50">
                <td className="px-3 py-2">{e.date}</td>
                <td className="px-3 py-2">{e.aircraft}</td>
                <td className="px-3 py-2">{e.ident}</td>
                <td className="px-3 py-2">{e.from}</td>
                <td className="px-3 py-2">{e.to}</td>
                <td className="px-3 py-2">{e.total}</td>
                <td className="px-3 py-2">{e.pic}</td>
                <td className="px-3 py-2">{e.dualGiven}</td>
                <td className="px-3 py-2">{e.xc}</td>
                <td className="px-3 py-2">{e.night}</td>
                <td className="px-3 py-2">{e.inst}</td>
                <td className="px-3 py-2">{e.ldgDay + e.ldgNight}</td>
                <td className="px-3 py-2 max-w-[200px] truncate">
                  {e.remarks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
