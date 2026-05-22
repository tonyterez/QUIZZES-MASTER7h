import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, BookText, User, Scale, Heart, Star, ChevronLeft, Play } from "lucide-react";
import type { Category, Difficulty } from "@/data/questions";
import { questions } from "@/data/questions";

const categories: { name: Category; icon: React.ReactNode; color: string }[] = [
  { name: "Quran", icon: <BookOpen size={20} />, color: "text-emerald-700" },
  { name: "Hadith", icon: <BookText size={20} />, color: "text-amber-700" },
  { name: "Seerah", icon: <User size={20} />, color: "text-teal-700" },
  { name: "Fiqh", icon: <Scale size={20} />, color: "text-green-700" },
  { name: "Islamic Manners", icon: <Heart size={20} />, color: "text-rose-700" },
  { name: "Stories of Prophets", icon: <Star size={20} />, color: "text-yellow-700" },
];

const difficulties: { name: Difficulty; label: string; desc: string; ages: string }[] = [
  { name: "Beginner", label: "Beginner", desc: "Foundational knowledge", ages: "Ages 5–8" },
  { name: "Intermediate", label: "Intermediate", desc: "Growing understanding", ages: "Ages 9–12" },
  { name: "Advanced", label: "Advanced", desc: "Deep Islamic knowledge", ages: "Ages 13+" },
];

const counts = [5, 10, 15];

export default function QuizConfig() {
  const [, setLocation] = useLocation();
  const [category, setCategory] = useState<Category | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [count, setCount] = useState<number>(10);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category") as Category | null;
    if (cat && categories.some((c) => c.name === cat)) setCategory(cat);
  }, []);

  const available = category && difficulty
    ? questions.filter((q) => q.category === category && q.difficulty === difficulty).length
    : null;

  function handleStart() {
    if (!category || !difficulty) return;
    const config = { category, difficulty, count };
    localStorage.setItem("iqa_current_config", JSON.stringify(config));
    setLocation("/quiz/play");
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-8"
        >
          <Link href="/">
            <button data-testid="button-back-home" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm font-semibold">
              <ChevronLeft size={16} />
              Home
            </button>
          </Link>
          <div className="h-4 w-px bg-border" />
          <h1 className="text-2xl font-serif font-bold text-foreground">Configure Your Quiz</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-8"
        >
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {categories.map((cat) => (
              <button
                key={cat.name}
                data-testid={`button-category-${cat.name.toLowerCase().replace(/\s/g, "-")}`}
                onClick={() => setCategory(cat.name)}
                className={`flex items-center gap-2.5 p-3.5 rounded-xl border-2 text-left font-semibold transition-all ${
                  category === cat.name
                    ? "border-primary bg-primary/10 text-primary shadow-sm"
                    : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-card"
                }`}
              >
                <span className={category === cat.name ? "text-primary" : cat.color}>{cat.icon}</span>
                <span className="text-sm">{cat.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">Difficulty Level</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {difficulties.map((d) => (
              <button
                key={d.name}
                data-testid={`button-difficulty-${d.name.toLowerCase()}`}
                onClick={() => setDifficulty(d.name)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  difficulty === d.name
                    ? "border-primary bg-primary/10 shadow-sm"
                    : "border-border bg-card hover:border-primary/40"
                }`}
              >
                <div className={`font-serif font-bold text-base ${difficulty === d.name ? "text-primary" : "text-foreground"}`}>
                  {d.label}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{d.desc}</div>
                <div className="text-xs font-semibold text-muted-foreground mt-1">{d.ages}</div>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-8"
        >
          <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3">Number of Questions</h2>
          <div className="flex gap-3">
            {counts.map((n) => {
              const maxAvail = available ?? Infinity;
              const disabled = maxAvail < n;
              return (
                <button
                  key={n}
                  data-testid={`button-count-${n}`}
                  onClick={() => !disabled && setCount(n)}
                  disabled={disabled}
                  className={`flex-1 py-3 rounded-xl border-2 font-bold text-lg transition-all ${
                    count === n && !disabled
                      ? "border-primary bg-primary/10 text-primary shadow-sm"
                      : disabled
                      ? "border-border bg-muted/30 text-muted-foreground opacity-40 cursor-not-allowed"
                      : "border-border bg-card text-foreground hover:border-primary/40"
                  }`}
                >
                  {n}
                </button>
              );
            })}
          </div>
          {available !== null && (
            <p className="text-xs text-muted-foreground mt-2">
              {available} question{available !== 1 ? "s" : ""} available for this selection
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <button
            data-testid="button-start-quiz"
            onClick={handleStart}
            disabled={!category || !difficulty || (available !== null && available < count)}
            className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.98] transition-all shadow-md"
          >
            <Play size={20} />
            {!category ? "Select a Category" : !difficulty ? "Select a Difficulty" : "Start Quiz"}
          </button>
          {available !== null && available < count && available > 0 && (
            <p className="text-center text-sm text-destructive mt-2">
              Only {available} questions available — choose fewer questions or a different selection.
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
