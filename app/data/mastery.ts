import { Skill } from "../types/Skill";

export type MasteryInfo = {
  mastery: number;
  questions: number;
};

export const masteryBySkill: Record<Skill, MasteryInfo> = {
  "Information & Ideas": { mastery: 54, questions: 96 },
  "Craft & Structure": { mastery: 47, questions: 72 },
  "Expression of Ideas": { mastery: 61, questions: 88 },
  "Standard English Conventions": { mastery: 73, questions: 110 },
  "Heart of Algebra": { mastery: 58, questions: 103 },
  "Problem Solving & Data Analysis": { mastery: 42, questions: 91 },
  "Passport to Advanced Math": { mastery: 65, questions: 80 },
  "Geometry & Trigonometry": { mastery: 39, questions: 54 },
};

// helper for weakest skill default
const allSkills = Object.keys(masteryBySkill) as Skill[];

export const weakestSkill: Skill = allSkills.reduce(
  (minSkill, skill) =>
    masteryBySkill[skill].mastery < masteryBySkill[minSkill].mastery
      ? skill
      : minSkill,
  allSkills[0]
);