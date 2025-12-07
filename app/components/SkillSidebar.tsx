"use client";
import { Skill } from "../types/Skill";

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
  setSelectedSkill: (skill: Skill) => void;
}


export default function SkillSidebar({ setSelectedSkill }: SkillSidebarProps) {
  return (
    <aside className="bg-white border border-slate-200 rounded-lg p-4">
      <h2 className="text-sm font-semibold text-slate-700 mb-2">
        Reading & Writing
      </h2>
      <ul className="space-y-1 mb-4">
        {readingWriting.map((item) => (
          <li
            key={item}
            className="text-sm p-2 rounded hover:bg-blue-50 cursor-pointer"
            onMouseEnter={() => setSelectedSkill(item)}
            onClick={() => setSelectedSkill(item)}
          >
            {item}
          </li>
        ))}
      </ul>

      <h2 className="text-sm font-semibold text-slate-700 mb-2">Math</h2>
      <ul className="space-y-1">
        {math.map((item) => (
          <li
            key={item}
            className="text-sm p-2 rounded hover:bg-blue-50 cursor-pointer"
            onMouseEnter={() => setSelectedSkill(item)}
            onClick={() => setSelectedSkill(item)}
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}
