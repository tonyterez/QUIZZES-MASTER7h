import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Trophy, RotateCcw, Home, Share2, BookOpen, Star } from "lucide-react";
import type { QuizResult } from "@/data/progress";
import { getBadges } from "@/data/progress";

function getGrade(pct: number): { label: string; color: string; message: string } {
  if (pct === 100) return { label: "Perfect!", color: "text-amber-500", message: "MashaAllah! Absolutely perfect. You are a true scholar!" };
  if (pct >= 80) return { label: "Excellent", color: "text-emerald-600", message: "Alhamdulillah! Outstanding performance. Keep it up!" };
  if (pct >= 60) return { label: "Good", color: "text-teal-600", message: "Good effort! Review the ones you missed and try again." };
  if (pct >= 40) return { label: "Keep Going", color: "text-amber-600", message: "Don't give up! Every question you miss is a lesson learned." };
  return { label: "Keep Learning", color: "text-orange-600", message: "Allah loves those who seek knowledge. Keep practising!" };
}

function ScoreRing({ percentage }: { percentage: number }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const offset = c - (percentage / 100) * c;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="140" height="140" className="-rotate-90">
        <circle cx="70" cy="70" r={r} fill="none" strokeWidth="10" className="stroke-muted" />
        <motion.circle
          cx="70" cy="70" r={r} fill="none" strokeWidth="10"
          className="stroke-primary"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-3xl font-serif font-bold text-foreground">{percentage}%</span>
        <span className="text-xs text-muted-foreground font-semibold">Score</span>
      </div>
    </div>
  );
}

export default function QuizResults() {
  const [, setLocation] = useLocation();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [newBadges, setNewBadges] = useState<string[]>([]);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    const str = localStorage.getItem("iqa_last_result");
    if (!str) { setLocation("/"); return; }
    const r: QuizResult = JSON.parse(str);
    setResult(r);
    const allBadges = getBadges();
    const sessionBadges = JSON.parse(localStorage.getItem("iqa_session_badges") || "[]");
    const fresh = allBadges.filter((b: string) => !sessionBadges.includes(b));
    setNewBadges(fresh);
    localStorage.setItem("iqa_session_badges", JSON.stringify(allBadges));
  }, [setLocation]);

  async function handleShare() {
    if (!result) return;
    const text = `I scored ${result.score}/${result.total} (${result.percentage}%) on Islamic Quiz Academy — ${result.category} (${result.difficulty})! Test your Islamic knowledge too!`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Islamic Quiz Academy", text });
      } else {
        await navigator.clipboard.writeText(text);
        setShared(true);
        setTimeout(() => setShared(false), 2500);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        setShared(true);
        setTimeout(() => setShared(false), 2500);
      } catch {}
    }
  }

  if (!result) return null;
  const grade = getGrade(result.percentage);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-lg mx-auto px-4 py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
            <Trophy size={28} className="text-primary" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-foreground mb-1">Quiz Complete!</h1>
          <p className="text-muted-foreground">{result.category} · {result.difficulty}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card border border-card-border rounded-2xl p-6 shadow-sm text-center mb-5"
        >
          <div className="flex justify-center mb-4">
            <ScoreRing percentage={result.percentage} />
          </div>
          <div className={`text-2xl font-serif font-bold mb-1 ${grade.color}`}>{grade.label}</div>
          <p className="text-muted-foreground text-sm mb-4">{grade.message}</p>
          <div className="flex justify-center gap-8">
            <div data-testid="text-score-correct">
              <div className="text-2xl font-bold font-serif text-emerald-600">{result.score}</div>
              <div className="text-xs text-muted-foreground">Correct</div>
            </div>
            <div data-testid="text-score-incorrect">
              <div className="text-2xl font-bold font-serif text-red-500">{result.total - result.score}</div>
              <div className="text-xs text-muted-foreground">Incorrect</div>
            </div>
            <div data-testid="text-score-total">
              <div className="text-2xl font-bold font-serif text-foreground">{result.total}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
          </div>
        </motion.div>

        {newBadges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-5"
          >
            <p className="text-amber-800 font-serif font-bold text-base mb-2 flex items-center gap-2">
              <Star size={18} className="text-amber-500" />
              New Badge{newBadges.length > 1 ? "s" : ""} Earned!
            </p>
            {newBadges.map((b) => (
              <div key={b} className="text-sm text-amber-700 font-semibold">• {b}</div>
            ))}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="grid grid-cols-2 gap-3 mb-5"
        >
          <Link href="/quiz">
            <button
              data-testid="button-play-again"
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3.5 rounded-xl font-bold hover:opacity-90 active:scale-[0.98] transition-all shadow-md"
            >
              <RotateCcw size={18} />
              Play Again
            </button>
          </Link>
          <button
            data-testid="button-share"
            onClick={handleShare}
            className="flex items-center justify-center gap-2 border-2 border-primary text-primary py-3.5 rounded-xl font-bold hover:bg-primary/5 active:scale-[0.98] transition-all"
          >
            <Share2 size={18} />
            {shared ? "Copied!" : "Share"}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="grid grid-cols-2 gap-3"
        >
          <Link href="/dashboard">
            <button
              data-testid="link-dashboard"
              className="w-full flex items-center justify-center gap-2 border border-border text-foreground py-3 rounded-xl font-semibold hover:bg-muted/30 transition-colors"
            >
              <Trophy size={16} />
              Dashboard
            </button>
          </Link>
          <Link href="/">
            <button
              data-testid="link-home"
              className="w-full flex items-center justify-center gap-2 border border-border text-foreground py-3 rounded-xl font-semibold hover:bg-muted/30 transition-colors"
            >
              <Home size={16} />
              Home
            </button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-5"
        >
          <Link href="/questions">
            <button data-testid="link-browse" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-semibold">
              <BookOpen size={14} />
              Browse all questions to study
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
