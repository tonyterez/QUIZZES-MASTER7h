import { Link } from "wouter";
import { motion } from "framer-motion";
import { ChevronLeft, Trophy, Target, Calendar, Star, BookOpen, Trash2 } from "lucide-react";
import { getStats, getResults, getBadges } from "@/data/progress";
import type { QuizResult } from "@/data/progress";
import { useState } from "react";

const badgeDetails: Record<string, { icon: string; desc: string }> = {
  "First Quiz": { icon: "🎯", desc: "Completed your first quiz" },
  "Perfect Score": { icon: "⭐", desc: "Scored 100% on a quiz" },
  "Quran Scholar": { icon: "📖", desc: "Completed 3 Quran quizzes" },
  "Streak": { icon: "🔥", desc: "Completed 5 quizzes" },
};

const allBadgeIds = ["First Quiz", "Perfect Score", "Quran Scholar", "Streak"];

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return iso;
  }
}

function PercentBar({ value, max = 100 }: { value: number; max?: number }) {
  return (
    <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
      <motion.div
        className="h-2 rounded-full bg-primary"
        initial={{ width: 0 }}
        animate={{ width: `${(value / max) * 100}%` }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Dashboard() {
  const [results, setResults] = useState<QuizResult[]>(getResults());
  const stats = getStats();
  const badges = getBadges();

  function handleClear() {
    if (window.confirm("Clear all progress? This cannot be undone.")) {
      localStorage.removeItem("iqa_progress");
      localStorage.removeItem("iqa_badges");
      localStorage.removeItem("iqa_session_badges");
      setResults([]);
    }
  }

  const isEmpty = results.length === 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-3">
            <Link href="/">
              <button data-testid="button-back-home" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm font-semibold">
                <ChevronLeft size={16} />
                Home
              </button>
            </Link>
            <div className="h-4 w-px bg-border" />
            <h1 className="text-2xl font-serif font-bold text-foreground">My Dashboard</h1>
          </div>
          {!isEmpty && (
            <button
              data-testid="button-clear-progress"
              onClick={handleClear}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 size={13} />
              Clear
            </button>
          )}
        </motion.div>

        {isEmpty ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Trophy size={28} className="text-muted-foreground" />
            </div>
            <h2 className="text-xl font-serif font-bold text-foreground mb-2">No quizzes yet</h2>
            <p className="text-muted-foreground mb-6">Complete your first quiz to see your progress here.</p>
            <Link href="/quiz">
              <button data-testid="button-start-first-quiz" className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity">
                Start a Quiz
              </button>
            </Link>
          </motion.div>
        ) : (
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-5">
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3">
              {[
                { icon: <Trophy size={20} />, label: "Quizzes", value: stats.totalQuizzes, color: "text-amber-500" },
                { icon: <Target size={20} />, label: "Avg Score", value: `${stats.avgScore}%`, color: "text-primary" },
                { icon: <Star size={20} />, label: "Badges", value: badges.length, color: "text-yellow-500" },
              ].map((s) => (
                <div
                  key={s.label}
                  data-testid={`stat-${s.label.toLowerCase().replace(/\s/g, "-")}`}
                  className="bg-card border border-card-border rounded-xl p-3 text-center shadow-sm"
                >
                  <div className={`${s.color} flex justify-center mb-1`}>{s.icon}</div>
                  <div className="text-xl font-bold font-serif text-foreground">{s.value}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {Object.keys(stats.categoryStats).length > 0 && (
              <motion.div variants={itemVariants} className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
                <h2 className="font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                  <BookOpen size={16} className="text-primary" />
                  By Category
                </h2>
                <div className="space-y-3">
                  {Object.entries(stats.categoryStats).map(([cat, data]) => (
                    <div key={cat} data-testid={`category-stat-${cat.toLowerCase().replace(/\s/g, "-")}`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-foreground">{cat}</span>
                        <span className="text-xs text-muted-foreground">{data.avgScore}% avg · {data.count} quiz{data.count !== 1 ? "zes" : ""}</span>
                      </div>
                      <PercentBar value={data.avgScore} />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div variants={itemVariants} className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
              <h2 className="font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <Star size={16} className="text-primary" />
                Badges
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {allBadgeIds.map((id) => {
                  const earned = badges.includes(id);
                  const detail = badgeDetails[id];
                  return (
                    <div
                      key={id}
                      data-testid={`badge-${id.toLowerCase().replace(/\s/g, "-")}`}
                      className={`rounded-xl border p-3 transition-all ${
                        earned
                          ? "border-amber-300 bg-amber-50"
                          : "border-border bg-muted/20 opacity-50"
                      }`}
                    >
                      <div className="text-2xl mb-1">{detail.icon}</div>
                      <div className={`text-sm font-bold ${earned ? "text-amber-800" : "text-muted-foreground"}`}>{id}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{detail.desc}</div>
                      {!earned && <div className="text-xs text-muted-foreground mt-1 italic">Not yet earned</div>}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-card border border-card-border rounded-xl p-5 shadow-sm">
              <h2 className="font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <Calendar size={16} className="text-primary" />
                Recent Quizzes
              </h2>
              <div className="space-y-2.5">
                {results.slice(0, 10).map((r, i) => (
                  <div
                    key={r.id}
                    data-testid={`result-row-${i}`}
                    className="flex items-center justify-between py-2.5 border-b border-border last:border-0"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-foreground truncate">{r.category}</div>
                      <div className="text-xs text-muted-foreground">{r.difficulty} · {formatDate(r.date)}</div>
                    </div>
                    <div className="ml-3 text-right flex-shrink-0">
                      <span className={`text-base font-bold font-serif ${r.percentage >= 80 ? "text-emerald-600" : r.percentage >= 60 ? "text-amber-600" : "text-red-500"}`}>
                        {r.score}/{r.total}
                      </span>
                      <div className="text-xs text-muted-foreground">{r.percentage}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
