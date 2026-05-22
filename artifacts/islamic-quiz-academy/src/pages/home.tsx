import { Link } from "wouter";
import { motion } from "framer-motion";
import { BookOpen, BookText, User, Scale, Heart, Star, Trophy, Target, TrendingUp, Play } from "lucide-react";
import { getStats } from "@/data/progress";
import type { Category } from "@/data/questions";

const categories: { name: Category; icon: React.ReactNode; color: string; bg: string; description: string }[] = [
  { name: "Quran", icon: <BookOpen size={28} />, color: "text-emerald-700", bg: "bg-emerald-50 border-emerald-200", description: "Surahs, verses & revelation" },
  { name: "Hadith", icon: <BookText size={28} />, color: "text-amber-700", bg: "bg-amber-50 border-amber-200", description: "Sayings & actions of the Prophet" },
  { name: "Seerah", icon: <User size={28} />, color: "text-teal-700", bg: "bg-teal-50 border-teal-200", description: "Life of Prophet Muhammad (SAW)" },
  { name: "Fiqh", icon: <Scale size={28} />, color: "text-green-700", bg: "bg-green-50 border-green-200", description: "Islamic jurisprudence & rulings" },
  { name: "Islamic Manners", icon: <Heart size={28} />, color: "text-rose-700", bg: "bg-rose-50 border-rose-200", description: "Adab, etiquette & daily conduct" },
  { name: "Stories of Prophets", icon: <Star size={28} />, color: "text-yellow-700", bg: "bg-yellow-50 border-yellow-200", description: "Stories of all 25 Prophets" },
];

const quotes = [
  { text: "Seek knowledge from the cradle to the grave.", source: "Islamic Wisdom" },
  { text: "The best among you are those who learn the Quran and teach it.", source: "Sahih al-Bukhari" },
  { text: "Whoever follows a path in pursuit of knowledge, Allah will make his path to Paradise easy.", source: "Sahih Muslim" },
];

const quote = quotes[Math.floor(Date.now() / 86400000) % quotes.length];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Home() {
  const stats = getStats();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8 pb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary mb-4 shadow-lg">
            <span className="text-3xl font-serif text-primary-foreground font-bold">ق</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif text-primary font-bold mb-2">Islamic Quiz Academy</h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            Test and grow your Islamic knowledge — for students, teachers, and families
          </p>
          <Link href="/quiz">
            <motion.button
              data-testid="button-start-quiz"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-xl font-semibold text-lg shadow-md hover:opacity-90 transition-opacity"
            >
              <Play size={20} />
              Start a Quiz
            </motion.button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="bg-card border border-card-border rounded-2xl p-5 mb-8 text-center shadow-sm"
        >
          <p className="text-foreground/80 italic font-serif text-lg leading-relaxed">"{quote.text}"</p>
          <p className="text-muted-foreground text-sm mt-2 font-semibold">— {quote.source}</p>
        </motion.div>

        {stats.totalQuizzes > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-3 gap-3 mb-8"
          >
            {[
              { icon: <Trophy size={20} />, label: "Quizzes Taken", value: stats.totalQuizzes, color: "text-amber-600" },
              { icon: <Target size={20} />, label: "Avg. Score", value: `${stats.avgScore}%`, color: "text-emerald-600" },
              { icon: <TrendingUp size={20} />, label: "Categories", value: Object.keys(stats.categoryStats).length, color: "text-teal-600" },
            ].map((s) => (
              <motion.div
                key={s.label}
                variants={itemVariants}
                data-testid={`stat-${s.label.toLowerCase().replace(/\s/g, "-")}`}
                className="bg-card border border-card-border rounded-xl p-3 text-center shadow-sm"
              >
                <div className={`${s.color} flex justify-center mb-1`}>{s.icon}</div>
                <div className="text-xl font-bold text-foreground font-serif">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        )}

        <h2 className="text-xl font-serif font-bold text-foreground mb-4">Choose a Category</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {categories.map((cat) => (
            <motion.div key={cat.name} variants={itemVariants}>
              <Link href={`/quiz?category=${encodeURIComponent(cat.name)}`}>
                <div
                  data-testid={`card-category-${cat.name.toLowerCase().replace(/\s/g, "-")}`}
                  className={`${cat.bg} border rounded-xl p-4 cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5 active:scale-[0.98]`}
                >
                  <div className={`${cat.color} mb-2`}>{cat.icon}</div>
                  <h3 className="font-serif font-bold text-foreground text-lg">{cat.name}</h3>
                  <p className="text-muted-foreground text-sm mt-0.5">{cat.description}</p>
                  {stats.categoryStats[cat.name] && (
                    <div className="mt-2 text-xs font-semibold text-muted-foreground">
                      {stats.categoryStats[cat.name].count} quiz{stats.categoryStats[cat.name].count !== 1 ? "zes" : ""} — avg {stats.categoryStats[cat.name].avgScore}%
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/dashboard">
            <motion.button
              data-testid="link-dashboard"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-primary text-primary px-6 py-2.5 rounded-xl font-semibold hover:bg-primary/5 transition-colors"
            >
              <Trophy size={18} />
              My Dashboard
            </motion.button>
          </Link>
          <Link href="/questions">
            <motion.button
              data-testid="link-browse"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border text-foreground px-6 py-2.5 rounded-xl font-semibold hover:bg-muted/50 transition-colors"
            >
              <BookOpen size={18} />
              Browse Questions
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
}
