"use client";

import { useEffect, useState } from "react";

const TARGET_PROGRESS = 52; // pretend they’re 52% through

export default function Header() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // simple one-shot animation
    const timer = setTimeout(() => setProgress(TARGET_PROGRESS), 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="px-6 py-8 bg-white border-b border-slate-200">
      <h1 className="text-2xl font-semibold text-blue-900 mb-2">
        Welcome back, scholar!
      </h1>

      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex items-baseline justify-between mb-1">
          <p className="text-sm text-slate-600">Overall Progress</p>
          <p className="text-xs text-slate-500">{TARGET_PROGRESS}% complete</p>
        </div>

        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Test Date + Motivation */}
      <div className="mt-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-slate-700 flex items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800 border border-blue-100">
            Target Test Date: May 3, 2026
          </span>
          <span className="hidden md:inline text-xs text-slate-500">
            ~8 weeks to go
          </span>
        </div>
        <div className="text-sm italic text-slate-500 text-right">
          “Small steps add up — you’re getting closer every day.”
        </div>
      </div>
    </section>
  );
}
