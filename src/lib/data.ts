export interface ModelResult {
  rank: number;
  model: string;
  subProblem: number;
  mainProblem: number;
}

export const proprietaryModels: ModelResult[] = [
  { rank: 1, model: "Claude 4.7 Opus", subProblem: 71.9, mainProblem: 48.9 },
  { rank: 2, model: "Claude 4.6 Sonnet", subProblem: 68.5, mainProblem: 48.8 },
  { rank: 3, model: "GPT-5.5", subProblem: 67.1, mainProblem: 48.7 },
  { rank: 4, model: "Claude 4.5 Sonnet", subProblem: 64.4, mainProblem: 33.8 },
  { rank: 5, model: "Gemini-3.1-pro", subProblem: 63.5, mainProblem: 43.5 },
  { rank: 6, model: "Claude 4.5 Haiku", subProblem: 57.4, mainProblem: 31.8 },
  { rank: 7, model: "Grok-4.1", subProblem: 53.6, mainProblem: 31.3 },
  { rank: 8, model: "GPT-5.2", subProblem: 53.4, mainProblem: 32.4 },
  { rank: 9, model: "Gemini-2.5-pro", subProblem: 51.6, mainProblem: 23.0 },
  { rank: 10, model: "Doubao-seed-1.8-thinking", subProblem: 50.1, mainProblem: 22.3 },
  { rank: 11, model: "Doubao-seed-1.8", subProblem: 49.3, mainProblem: 17.1 },
  { rank: 12, model: "GLM-4.7-thinking", subProblem: 47.0, mainProblem: 28.6 },
  { rank: 13, model: "Grok-4.1-nonthinking", subProblem: 45.1, mainProblem: 19.6 },
  { rank: 14, model: "GLM-4.7", subProblem: 40.8, mainProblem: 14.9 },
  { rank: 15, model: "Doubao-seed-1.6-thinking", subProblem: 27.7, mainProblem: 5.4 },
  { rank: 16, model: "Doubao-seed-1.6", subProblem: 24.4, mainProblem: 7.5 },
];

export const openWeightsModels: ModelResult[] = [
  { rank: 1, model: "Qwen3-Max", subProblem: 55.9, mainProblem: 32.5 },
  { rank: 2, model: "Qwen3-Max-thinking", subProblem: 49.3, mainProblem: 28.4 },
  { rank: 3, model: "GLM-4.7-thinking", subProblem: 47.0, mainProblem: 28.6 },
  { rank: 4, model: "Kimi-k2", subProblem: 46.8, mainProblem: 20.8 },
  { rank: 5, model: "GLM-4.7", subProblem: 40.8, mainProblem: 14.9 },
  { rank: 6, model: "Kimi-k2-thinking", subProblem: 37.6, mainProblem: 13.7 },
  { rank: 7, model: "Qwen3-Coder-Plus", subProblem: 36.1, mainProblem: 21.6 },
  { rank: 8, model: "DeepSeek-V3.2-Exp", subProblem: 35.3, mainProblem: 22.4 },
];

export interface LanguageData {
  language: string;
  color: string;
  subfields: { name: string; count: number }[];
  totalProblems: number;
}

export const datasetByLanguage: LanguageData[] = [
  {
    language: "Python",
    color: "#3b82f6",
    totalProblems: 71,
    subfields: [
      { name: "Chemical Mfg", count: 14 },
      { name: "General Mfg", count: 12 },
      { name: "Finance & Insurance", count: 11 },
      { name: "Machinery Mfg", count: 9 },
      { name: "Software Publishers", count: 9 },
      { name: "Electronic Product Mfg", count: 5 },
      { name: "Medical Equipment Mfg", count: 4 },
      { name: "Information", count: 4 },
      { name: "Transportation & Warehousing", count: 3 },
    ],
  },
  {
    language: "C++",
    color: "#8b5cf6",
    totalProblems: 36,
    subfields: [
      { name: "Construction", count: 10 },
      { name: "Information", count: 7 },
      { name: "Mining", count: 6 },
      { name: "Machinery Mfg", count: 5 },
      { name: "Electronic Product Mfg", count: 4 },
      { name: "Transportation & Warehousing", count: 4 },
    ],
  },
  {
    language: "MATLAB",
    color: "#6366f1",
    totalProblems: 17,
    subfields: [
      { name: "General Mfg", count: 4 },
      { name: "Transportation & Warehousing", count: 4 },
      { name: "Utilities", count: 3 },
      { name: "Finance & Insurance", count: 3 },
      { name: "Aerospace Product Mfg", count: 2 },
      { name: "Ship & Boat Building", count: 1 },
    ],
  },
  {
    language: "Stata",
    color: "#a78bfa",
    totalProblems: 3,
    subfields: [{ name: "Finance & Insurance", count: 3 }],
  },
];

export const stats = {
  mainProblems: 125,
  subProblems: 579,
  languages: 4,
  subdomains: 20,
  sectors: 4,
  sectorNames: ["Finance", "Automation", "Aerospace", "Remote Sensing"],
};
