import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Upload, BookOpen, Target, TrendingUp } from "lucide-react";
import ThemeSwitcher from "../components/theme-switcher";

const cardButtons = [
  {
    title: "Upload Text",
    description: "Add PDF, DOC or type text",
    icon: Upload,
    color: "bg-secondary",
    path: "/upload",
  },
  {
    title: "Start Reading",
    description: "Continue where you left off",
    icon: BookOpen,
    color: "bg-accent",
    path: "/reading",
  },
  {
    title: "Practice Exercises",
    description: "Improve your skills",
    icon: Target,
    color: "bg-muted",
    path: "/practice",
  },
  {
    title: "View Progress",
    description: "Track your achievements",
    icon: TrendingUp,
    color: "bg-primary/20",
    path: "/home",
  },
];

export default function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-6">
      <ThemeSwitcher />
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h1 className="text-4xl tracking-wide leading-relaxed text-foreground mb-2">
          Hello, User 👋
        </h1>

        <p className="text-lg tracking-wide leading-loose text-muted-foreground">
          Let's continue your learning journey!
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {cardButtons.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.button
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(card.path)}
              className="bg-card rounded-3xl shadow-xl p-8 text-left hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-start gap-6">
                <div className={`${card.color} rounded-2xl p-5`}>
                  <Icon className="w-10 h-10 text-foreground" />
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl text-foreground mb-2">
                    {card.title}
                  </h3>

                  <p className="text-lg text-muted-foreground">
                    {card.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-8 max-w-4xl mx-auto bg-card rounded-3xl shadow-xl p-8"
      >
        <h3 className="text-xl text-foreground mb-6">Today's Activity</h3>

        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl text-primary mb-2">15</div>
            <div className="text-sm text-muted-foreground">Minutes Read</div>
          </div>

          <div className="text-center">
            <div className="text-3xl text-primary mb-2">3</div>
            <div className="text-sm text-muted-foreground">Exercises Done</div>
          </div>

          <div className="text-center">
            <div className="text-3xl text-primary mb-2">85%</div>
            <div className="text-sm text-muted-foreground">Accuracy</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
