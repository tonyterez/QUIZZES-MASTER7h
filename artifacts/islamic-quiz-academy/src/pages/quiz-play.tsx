import { useState, useEffect, useCallback } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, ChevronRight, Home } from "lucide-react";
import { questions, type Question } from "@/data/questions";
import { saveResult } from "@/data/progress";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const encouragements = {
  correct: ["MashaAllah!", "Excellent!", "Well done!", "Alhamdulillah!", "Perfect!"],
  incorrect: ["Keep learning!", "Try again next time", "Every mistake is a lesson", "You'll get it!"],
};

export default function QuizPlay() {
  const [, setLocation] = useLocation();
  const [quiz, setQuiz] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [encouragement, setEncouragement] = useState("");

  useEffect(() => {
    try {
      const configStr = localStorage.getItem("iqa_current_config");
      if (!configStr) { setLocation("/quiz"); return; }
      const config = JSON.parse(configStr);
      const pool = questions.filter(
        (q) => q.category === config.category && q.difficulty === config.difficulty
      );
      if (pool.length === 0) { setLocation("/quiz"); return; }
      const selected = shuffle(pool).slice(0, Math.min(config.count, pool.length));
      setQuiz(selected);
      setLoading(false);
    } catch {
      setLocation("/quiz");
    }
  }, [setLocation]);

  const handleAnswer = useCallback((option: string) => {
    if (answered) return;
    setSelectedAnswer(option);
    setAnswered(true);
    const isCorrect = option === quiz[currentIndex].answer;
    if (isCorrect) {
      setScore((s) => s + 1);
      const list = encouragements.correct;
      setEncouragement(list[Math.floor(Math.random() * list.length)]);
    } else {
      const list = encouragements.incorrect;
      setEncouragement(list[Math.floor(Math.random() * list.length)]);
    }
  }, [answered, quiz, currentIndex]);

  function handleNext() {
    if (currentIndex + 1 >= quiz.length) {
      const configStr = localStorage.getItem("iqa_current_config");
      const config = configStr ? JSON.parse(configStr) : {};
      const finalScore = answered && selectedAnswer === quiz[currentIndex].answer ? score : score;
      const pct = Math.round((finalScore / quiz.length) * 100);
      const result = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        category: config.category,
        difficulty: config.difficulty,
        score: finalScore,
        total: quiz.length,
        percentage: pct,
      };
      saveResult(result);
      localStorage.setItem("iqa_last_result", JSON.stringify(result));
      setLocation("/quiz/results");
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedAnswer(null);
    setAnswered(false);
    setEncouragement("");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground font-semibold">Loading your quiz...</p>
        </div>
      </div>
    );
  }

  const question = quiz[currentIndex];
  const progress = ((currentIndex + (answered ? 1 : 0)) / quiz.length) * 100;
  const isCorrect = selectedAnswer === question.answer;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-6 pb-16">
        <div className="flex items-center justify-between mb-4">
          <button
            data-testid="button-quit-quiz"
            onClick={() => {
              if (window.confirm("Quit quiz? Your progress will be lost.")) setLocation("/");
            }}
            className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground text-sm font-semibold"
          >
            <Home size={16} />
            Quit
          </button>
          <span data-testid="text-quiz-progress" className="text-sm font-bold text-muted-foreground">
            {currentIndex + 1} / {quiz.length}
          </span>
          <span data-testid="text-quiz-score" className="text-sm font-bold text-primary">
            Score: {score}
          </span>
        </div>

        <div className="w-full bg-muted rounded-full h-2 mb-6">
          <motion.div
            className="bg-primary h-2 rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-card border border-card-border rounded-2xl p-6 mb-5 shadow-sm">
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">
                Question {currentIndex + 1}
              </div>
              <p data-testid="text-question" className="text-lg md:text-xl font-serif font-bold text-foreground leading-relaxed">
                {question.question}
              </p>
            </div>

            <div className="space-y-3 mb-5">
              {question.options.map((option, idx) => {
                const letters = ["A", "B", "C", "D"];
                const isSelected = selectedAnswer === option;
                const isRight = option === question.answer;
                let style = "border-border bg-card text-foreground hover:border-primary/50 hover:bg-primary/5";
                if (answered) {
                  if (isRight) style = "border-emerald-500 bg-emerald-50 text-emerald-800";
                  else if (isSelected && !isRight) style = "border-destructive bg-red-50 text-red-800";
                  else style = "border-border bg-card text-muted-foreground opacity-60";
                }
                return (
                  <motion.button
                    key={option}
                    data-testid={`button-option-${idx}`}
                    onClick={() => handleAnswer(option)}
                    disabled={answered}
                    whileHover={!answered ? { scale: 1.01 } : {}}
                    whileTap={!answered ? { scale: 0.98 } : {}}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left font-semibold transition-all ${style} disabled:cursor-default`}
                  >
                    <span className="w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {letters[idx]}
                    </span>
                    <span className="flex-1 text-sm md:text-base">{option}</span>
                    {answered && isRight && <CheckCircle size={20} className="text-emerald-600 flex-shrink-0" />}
                    {answered && isSelected && !isRight && <XCircle size={20} className="text-red-500 flex-shrink-0" />}
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-xl p-4 mb-5 border ${
                    isCorrect
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-amber-50 border-amber-200"
                  }`}
                >
                  <p className={`font-serif font-bold text-base mb-1 ${isCorrect ? "text-emerald-800" : "text-amber-800"}`}>
                    {encouragement} {isCorrect ? "" : `— Correct answer: ${question.answer}`}
                  </p>
                  {question.explanation && (
                    <p className="text-sm text-muted-foreground">{question.explanation}</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {answered && (
              <motion.button
                data-testid="button-next-question"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={handleNext}
                className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl font-bold text-base hover:opacity-90 active:scale-[0.98] transition-all shadow-md"
              >
                {currentIndex + 1 >= quiz.length ? "See Results" : "Next Question"}
                <ChevronRight size={20} />
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
