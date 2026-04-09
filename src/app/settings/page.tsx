"use client";

import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Settings size={16} strokeWidth={1.5} className="text-teal-400" />
        <h1 className="text-lg font-semibold text-zinc-100">Settings</h1>
      </div>

      <div className="max-w-lg space-y-6">
        {/* Profile */}
        <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 text-sm font-medium text-zinc-300">Profile</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-zinc-500">Home Airport</label>
              <input
                defaultValue="KBCT"
                className="mt-1 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-700 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Certificates Held</label>
              <input
                defaultValue="PPL, CPL, CFI"
                className="mt-1 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-700 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-zinc-500">Total Hours Goal</label>
              <input
                type="number"
                defaultValue={1500}
                className="mt-1 w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 focus:border-zinc-700 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Weather Stations */}
        <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 text-sm font-medium text-zinc-300">
            Weather Stations
          </h2>
          <div className="space-y-2">
            {["KBCT", "KFLL", "KPBI"].map((s) => (
              <div
                key={s}
                className="flex items-center justify-between rounded-md bg-zinc-800/50 px-3 py-2"
              >
                <span className="text-xs text-zinc-300">{s}</span>
                <button className="text-xs text-zinc-600 hover:text-red-400">
                  Remove
                </button>
              </div>
            ))}
            <input
              placeholder="Add station (e.g. KMIA)"
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-700 focus:outline-none"
            />
          </div>
        </section>

        {/* Notifications */}
        <section className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-3 text-sm font-medium text-zinc-300">
            Notifications
          </h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">Daily briefing</span>
              <span className="text-xs text-teal-400">
                Enabled — 8:00 AM ET
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">New job alerts</span>
              <span className="text-xs text-teal-400">Enabled</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">Deadline reminders</span>
              <span className="text-xs text-teal-400">
                Enabled — 3 days before
              </span>
            </div>
          </div>
        </section>

        <button className="rounded-md bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-500">
          Save Settings
        </button>
      </div>
    </div>
  );
}
