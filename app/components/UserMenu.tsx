"use client";

import { useEffect, useRef, useState } from "react";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
    {/* button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-slate-100 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-blue-200" />
        <span className="text-sm text-slate-700">User Profile</span>
      </button>

    {/* menu */}
      <div
        className={[
          "absolute right-0 mt-2 w-44 rounded-md border border-slate-200 bg-white shadow-lg text-sm text-slate-700 py-1",
          "transform origin-top-right transition-all duration-150",
          open
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-95 pointer-events-none",
        ].join(" ")}
      >
        <button className="w-full text-left px-3 py-2 hover:bg-slate-50">
          View profile
        </button>
        <button className="w-full text-left px-3 py-2 hover:bg-slate-50">
          Settings
        </button>
        <button className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50">
          Sign out
        </button>
      </div>
    </div>
  );
}
