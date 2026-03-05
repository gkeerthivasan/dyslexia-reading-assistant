import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Brain, BookOpen } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/onboarding");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E3F2FD] via-[#F3E5F5] to-[#FFF8E1] flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center"
      >
        {/* AI Brain + Book Illustration */}
        <div className="relative mb-8 flex items-center justify-center">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="w-48 h-48 rounded-full bg-white/40 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1725399633872-32ba508b0607?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMGJyYWluJTIwYm9vayUyMGlsbHVzdHJhdGlvbiUyMHBhc3RlbHxlbnwxfHx8fDE3NzA3OTQ5MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="AI Brain"
                className="w-36 h-36 object-contain rounded-full"
                loading="eager"
              />
            </div>
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 bg-[#7E57C2] rounded-full p-3 shadow-lg"
            >
              <Brain className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 bg-[#BBDEFB] rounded-full p-3 shadow-lg"
            >
              <BookOpen className="w-8 h-8 text-[#2C3E50]" />
            </motion.div>
          </motion.div>
        </div>

        {/* App Name */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-3xl tracking-wide leading-relaxed text-[#2C3E50] mb-3"
        >
          AI Dyslexia
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xl tracking-wide leading-relaxed text-[#5D4E6D]"
        >
          Reading Assistant
        </motion.p>

        {/* Loading indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex gap-2 justify-center"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.3, 1] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-3 h-3 rounded-full bg-[#7E57C2]"
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
