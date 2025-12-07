"use client";
import { Skill } from "../types/Skill";

const masteryBySkill: Record<Skill, { mastery: number; questions: number }> = {
  "Information & Ideas": { mastery: 54, questions: 96 },
  "Craft & Structure": { mastery: 47, questions: 72 },
  "Expression of Ideas": { mastery: 61, questions: 88 },
  "Standard English Conventions": { mastery: 73, questions: 110 },
  "Heart of Algebra": { mastery: 58, questions: 103 },
  "Problem Solving & Data Analysis": { mastery: 42, questions: 91 },
  "Passport to Advanced Math": { mastery: 65, questions: 80 },
  "Geometry & Trigonometry": { mastery: 39, questions: 54 },
};


const descriptions = {
  "Information & Ideas":
    "Analyze central ideas, supporting evidence, and key details in texts.",
  "Craft & Structure":
    "Interpret vocabulary, analyze text structure, and evaluate author choices.",
  "Expression of Ideas":
    "Revise text to improve clarity, organization, and effectiveness.",
  "Standard English Conventions":
    "Apply grammar, usage, and punctuation rules accurately.",
  "Heart of Algebra":
    "Solve linear equations, inequalities, and systems of equations.",
  "Problem Solving & Data Analysis":
    "Interpret ratios, percentages, and graphs to solve real-world problems.",
  "Passport to Advanced Math":
    "Manipulate complex equations and functions required for advanced math.",
  "Geometry & Trigonometry":
    "Work with angles, triangles, circles, and basic trigonometric concepts.",
};

interface SkillDetailProps {
    selectedSkill: Skill | null;
}

export default function SkillDetail({ selectedSkill }: SkillDetailProps) {
  if (!selectedSkill) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md p-6 min-h-[300px] flex items-center justify-center">
        <p className="text-slate-500 italic text-sm">
          Hover or click a topic on the left to see where you stand and what to
          do next.
        </p>
      </div>
    );
  }

  const { mastery, questions } = masteryBySkill[selectedSkill];

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md p-6 min-h-[300px] flex flex-col gap-4">
      <div>
        <h2 className="text-xl font-semibold text-blue-900 mb-1">
          {selectedSkill}
        </h2>
        <p className="text-sm text-slate-700">
          {descriptions[selectedSkill]}
        </p>
      </div>

      {/* Mastery summary */}
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Mastery
          </span>
          <span className="text-sm font-semibold text-slate-700">
            {mastery}% · {questions} questions answered
          </span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${mastery}%` }}
          />
        </div>
      </div>

      {/* Recommended next action */}
      <div className="rounded-lg bg-blue-50 border border-blue-100 p-3 text-sm text-blue-900">
        <p className="font-semibold mb-1">Next focused session</p>
        <p className="text-xs text-blue-900/80">
          Spend ~20 minutes on a short, targeted practice set for this skill.
          We’ll mix missed questions with a few new ones to reinforce learning.
        </p>
      </div>

      <div className="mt-auto flex gap-3">
        <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors">
          Start 20-minute practice
        </button>
        <button className="px-4 py-2 border border-slate-300 text-sm rounded-md text-slate-700 hover:bg-slate-50 transition-colors">
          Review past mistakes
        </button>
      </div>
    </div>
  );
}

