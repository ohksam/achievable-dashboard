"use client";

export default function Header() {
  return (
    <section className="px-6 py-8 bg-white border-b border-slate-200">
      <h1 className="text-2xl font-semibold text-blue-900 mb-2">
        Welcome back, scholar!
      </h1>

      {/* Progress Bar */}
      <div className="mt-4">
        <p className="text-sm text-slate-600 mb-1">Overall Progress</p>
        <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-700"
            style={{ width: "52%" }}
          />
        </div>
      </div>

      {/* Test Date + Motivation */}
      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-slate-700">
          Target Test Date: <span className="font-semibold">May 3, 2026</span>
        </div>
        <div className="text-sm italic text-slate-500">
          “Small steps add up — you're getting closer every day.”
        </div>
      </div>
    </section>
  );
}
