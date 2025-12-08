"use client";

import { useState } from "react";
import { Skill } from "./types/Skill";
import { weakestSkill } from "./data/mastery";
import Header from "./components/Header";
import SkillSidebar from "./components/SkillSidebar";
import SkillDetail from "./components/SkillDetail";
import RecentActivity from "./components/RecentActivity";
import ComingSoon from "./components/ComingSoon";
import UserMenu from "./components/UserMenu";

export default function Page() {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(weakestSkill);


  return (
    <main className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="h-14 border-b border-slate-200 bg-white flex items-center px-6 justify-between">
        <div className="font-semibold text-blue-900 text-lg">
          Achievable SAT Dashboard
        </div>
        <UserMenu />
      </nav>

      {/* Header Section */}
      <Header />

      {/* Main Content */}
      <div className="flex flex-1 px-6 py-6 gap-6">
        {/* Left Sidebar */}
        <div className="w-64">
          <SkillSidebar
            selectedSkill={selectedSkill}
            setSelectedSkill={setSelectedSkill}
          />
        </div>

        {/* Right Detail Panel */}
        <div className="flex-1">
          <SkillDetail selectedSkill={selectedSkill} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-6 mb-6">
        <RecentActivity />
      </div>

      {/* Footer / Coming Soon */}
      <footer className="mt-auto border-t border-slate-200 bg-slate-50 py-6 px-6">
        <ComingSoon />
      </footer>
    </main>
  );
}
