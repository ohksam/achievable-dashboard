"use client";

export default function RecentActivity() {
  return (
    <section className="bg-white border border-slate-200 rounded-xl shadow-sm p-4">
      <h3 className="text-md font-semibold text-slate-700 mb-3">
        Recent Activity
      </h3>

      <ul className="text-sm space-y-2 text-slate-600">
        <li>✓ Completed Practice Test #2 — Score: 1280</li>
        <li>✓ Reviewed 24 flashcards — 79% accuracy</li>
        <li>✓ Writing: Standard English Conventions — 12/15 correct</li>
      </ul>
    </section>
  );
}
