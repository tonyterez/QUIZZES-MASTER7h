import { Category, Difficulty } from "./questions";

export interface QuizResult {
  id: string; // uuid or timestamp
  date: string;
  category: Category | "Mixed";
  difficulty: Difficulty | "Mixed";
  score: number;
  total: number;
  percentage: number;
}

const PROGRESS_KEY = "iqa_progress";
const BADGES_KEY = "iqa_badges";

export function saveResult(result: QuizResult): void {
  const existing = getResults();
  localStorage.setItem(PROGRESS_KEY, JSON.stringify([result, ...existing]));
  checkAndAwardBadges();
}

export function getResults(): QuizResult[] {
  try {
    const data = localStorage.getItem(PROGRESS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getBadges(): string[] {
  try {
    const data = localStorage.getItem(BADGES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function getStats(): {
  totalQuizzes: number;
  avgScore: number;
  categoryStats: Record<string, { count: number; avgScore: number }>;
} {
  const results = getResults();
  
  if (results.length === 0) {
    return {
      totalQuizzes: 0,
      avgScore: 0,
      categoryStats: {}
    };
  }

  const totalScore = results.reduce((acc, r) => acc + r.percentage, 0);
  const categoryStats: Record<string, { count: number; totalPercent: number; avgScore: number }> = {};

  results.forEach(r => {
    if (!categoryStats[r.category]) {
      categoryStats[r.category] = { count: 0, totalPercent: 0, avgScore: 0 };
    }
    categoryStats[r.category].count += 1;
    categoryStats[r.category].totalPercent += r.percentage;
  });

  Object.keys(categoryStats).forEach(cat => {
    categoryStats[cat].avgScore = Math.round(categoryStats[cat].totalPercent / categoryStats[cat].count);
  });

  return {
    totalQuizzes: results.length,
    avgScore: Math.round(totalScore / results.length),
    categoryStats
  };
}

function checkAndAwardBadges() {
  const results = getResults();
  const badges = new Set(getBadges());
  let newBadges = false;

  if (results.length >= 1 && !badges.has("First Quiz")) {
    badges.add("First Quiz");
    newBadges = true;
  }

  if (results.some(r => r.percentage === 100) && !badges.has("Perfect Score")) {
    badges.add("Perfect Score");
    newBadges = true;
  }

  const quranQuizzes = results.filter(r => r.category === "Quran").length;
  if (quranQuizzes >= 3 && !badges.has("Quran Scholar")) {
    badges.add("Quran Scholar");
    newBadges = true;
  }

  // Find a streak of 5
  if (results.length >= 5) {
    // A simplistic streak: just completing 5 total gives the badge (or we could do dates, but total is fine for kids)
    if (!badges.has("Streak")) {
      badges.add("Streak");
      newBadges = true;
    }
  }

  if (newBadges) {
    localStorage.setItem(BADGES_KEY, JSON.stringify(Array.from(badges)));
  }
}
