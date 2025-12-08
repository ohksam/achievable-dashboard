"use client";

import { Skill } from "../types/Skill";
import { masteryBySkill } from "../data/mastery";

const readingWriting: Skill[] = [
  "Information & Ideas",
  "Craft & Structure",
  "Expression of Ideas",
  "Standard English Conventions",
];

const math: Skill[] = [
  "Heart of Algebra",
  "Problem Solving & Data Analysis",
  "Passport to Advanced Math",
  "Geometry & Trigonometry",
];

interface SkillSidebarProps {
  selectedSkill: Skill | null;
  setSelectedSkill: (skill: Skill) => void;
}

export default function SkillSidebar({
  selectedSkill,
  setSelectedSkill,
}: SkillSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow p-4">
      <h2 className="text-sm font-semibold text-slate-700 mb-2">
        Reading & Writing
      </h2>
      <ul className="space-y-1 mb-4">
        {readingWriting.map((item) => {
          const isActive = selectedSkill === item;
          return (
            <li
              key={item}
              className={[
                "text-sm p-2 rounded cursor-pointer flex items-center justify-between transition-colors",
                isActive
                  ? "bg-blue-100 text-blue-900"
                  : "hover:bg-blue-50 text-slate-700",
              ].join(" ")}
              onMouseEnter={() => setSelectedSkill(item)}
              onClick={() => setSelectedSkill(item)}
            >
              <span>{item}</span>
              <span className="text-xs text-slate-500">
                {masteryBySkill[item].mastery}%
              </span>
            </li>
          );
        })}
      </ul>

      <h2 className="text-sm font-semibold text-slate-700 mb-2">Math</h2>
      <ul className="space-y-1">
        {math.map((item) => {
          const isActive = selectedSkill === item;
          return (
            <li
              key={item}
              className={[
                "text-sm p-2 rounded cursor-pointer flex items-center justify-between transition-colors",
                isActive
                  ? "bg-blue-100 text-blue-900"
                  : "hover:bg-blue-50 text-slate-700",
              ].join(" ")}
              onMouseEnter={() => setSelectedSkill(item)}
              onClick={() => setSelectedSkill(item)}
            >
              <span>{item}</span>
              <span className="text-xs text-slate-500">
                {masteryBySkill[item].mastery}%
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
