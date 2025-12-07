"use client";
import { Skill } from "../types/Skill";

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
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-6 min-h-[300px]">
      {!selectedSkill ? (
        <p className="text-slate-500 italic">
          Hover a topic to learn more about it.
        </p>
      ) : (
        <>
          <h2 className="text-xl font-semibold text-blue-900 mb-2">
            {selectedSkill}
          </h2>

          <p className="text-sm text-slate-700 mb-4">
            {descriptions[selectedSkill]}
          </p>

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            onClick={() => {}}
          >
            Start Practice Set
          </button>
        </>
      )}
    </div>
  );
}
