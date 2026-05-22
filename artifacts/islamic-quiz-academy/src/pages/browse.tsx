import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Search, BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { questions, type Category, type Difficulty } from "@/data/questions";

const allCategories: Category[] = ["Quran", "Hadith", "Seerah", "Fiqh", "Islamic Manners", "Stories of Prophets"];
const allDifficulties: Difficulty[] = ["Beginner", "Intermediate", "Advanced"];

const difficultyColors: Record<Difficulty, string> = {
  Beginner: "bg-emerald-100 text-emerald-700",
  Intermediate: "bg-amber-100 text-amber-700",
  Advanced: "bg-purple-100 text-purple-700",
};

export default function Browse() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<Category | "All">("All");
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | "All">("All");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = questions.filter((q) => {
    const matchesCat = filterCategory === "All" || q.category === filterCategory;
    const matchesDiff = filterDifficulty === "All" || q.difficulty === filterDifficulty;
    const matchesSearch = !searchQuery || q.question.toLowerCase().includes(searchQuery.toLowerCase()) || q.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesDiff && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <Link href="/">
            <button data-testid="button-back-home" className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors text-sm font-semibold">
              <ChevronLeft size={16} />
              Home
            </button>
          </Link>
          <div className="h-4 w-px bg-border" />
          <h1 className="text-2xl font-serif font-bold text-foreground">Browse Questions</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="space-y-3 mb-6"
        >
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              data-testid="input-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions or answers..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-input bg-card text-foreground text-sm placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              data-testid="filter-category-all"
              onClick={() => setFilterCategory("All")}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${filterCategory === "All" ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground hover:border-primary/50"}`}
            >
              All
            </button>
            {allCategories.map((cat) => (
              <button
                key={cat}
                data-testid={`filter-category-${cat.toLowerCase().replace(/\s/g, "-")}`}
                onClick={() => setFilterCategory(cat)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${filterCategory === cat ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground hover:border-primary/50"}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              data-testid="filter-difficulty-all"
              onClick={() => setFilterDifficulty("All")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${filterDifficulty === "All" ? "bg-secondary text-secondary-foreground border-secondary" : "bg-card border-border text-foreground hover:border-secondary/50"}`}
            >
              All Levels
            </button>
            {allDifficulties.map((d) => (
              <button
                key={d}
                data-testid={`filter-difficulty-${d.toLowerCase()}`}
                onClick={() => setFilterDifficulty(d)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${filterDifficulty === d ? "bg-secondary text-secondary-foreground border-secondary" : "bg-card border-border text-foreground hover:border-secondary/50"}`}
              >
                {d}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="text-xs text-muted-foreground mb-3 font-semibold flex items-center gap-1.5">
          <BookOpen size={13} />
          {filtered.length} question{filtered.length !== 1 ? "s" : ""} found
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="space-y-2.5"
        >
          {filtered.map((q, idx) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.02, 0.3) }}
              data-testid={`question-card-${q.id}`}
              className="bg-card border border-card-border rounded-xl overflow-hidden shadow-sm"
            >
              <button
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/20 transition-colors"
                onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                data-testid={`button-expand-${q.id}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm leading-snug">{q.question}</p>
                  <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                    <span className="text-xs text-muted-foreground font-semibold">{q.category}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${difficultyColors[q.difficulty]}`}>{q.difficulty}</span>
                  </div>
                </div>
                {expandedId === q.id ? (
                  <ChevronUp size={16} className="text-muted-foreground flex-shrink-0" />
                ) : (
                  <ChevronDown size={16} className="text-muted-foreground flex-shrink-0" />
                )}
              </button>

              <AnimatePresence>
                {expandedId === q.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-0 border-t border-border">
                      <div className="space-y-1.5 mt-3">
                        {q.options.map((opt, i) => {
                          const letters = ["A", "B", "C", "D"];
                          const isAnswer = opt === q.answer;
                          return (
                            <div
                              key={i}
                              className={`flex items-center gap-2.5 text-sm p-2 rounded-lg ${isAnswer ? "bg-emerald-50 text-emerald-800 font-semibold" : "text-muted-foreground"}`}
                            >
                              <span className={`w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 ${isAnswer ? "bg-emerald-500 text-white" : "bg-muted"}`}>
                                {letters[i]}
                              </span>
                              {opt}
                              {isAnswer && <span className="ml-auto text-xs font-bold text-emerald-600">Correct</span>}
                            </div>
                          );
                        })}
                      </div>
                      {q.explanation && (
                        <p className="text-xs text-muted-foreground mt-3 italic border-t border-border pt-2">
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <BookOpen size={32} className="text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground font-semibold">No questions match your filters.</p>
              <button
                onClick={() => { setFilterCategory("All"); setFilterDifficulty("All"); setSearchQuery(""); }}
                className="mt-3 text-primary text-sm font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
