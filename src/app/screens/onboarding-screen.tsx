import { useState } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, BookOpen, Volume2, Target } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const onboardingData = [
  {
    title: "Smart AI Reading Support",
    description: "Our AI helps you read better with personalized assistance tailored to your needs.",
    image: "https://images.unsplash.com/photo-1632479826567-2ba50e9abb66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFkaW5nJTIwYXNzaXN0YW5jZSUyMGlsbHVzdHJhdGlvbiUyMGNvbG9yZnVsfGVufDF8fHx8MTc3MDc5NDkxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: BookOpen,
    color: "bg-[#BBDEFB]",
  },
  {
    title: "Text-to-Speech Assistance",
    description: "Listen to any text with natural voice assistance that reads at your perfect pace.",
    image: "https://images.unsplash.com/photo-1612944639470-ce9a8346a808?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0JTIwdG8lMjBzcGVlY2glMjBtaWNyb3Bob25lJTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc3MDc5NDkxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Volume2,
    color: "bg-[#E1BEE7]",
  },
  {
    title: "Personalized Exercises",
    description: "Practice with fun exercises designed to improve your reading skills step by step.",
    image: "https://images.unsplash.com/photo-1631061184412-b18f5fb1dc70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbGl6ZWQlMjBsZWFybmluZyUyMGV4ZXJjaXNlcyUyMGlsbHVzdHJhdGlvbnxlbnwxfHx8fDE3NzA3OTQ5MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Target,
    color: "bg-[#E8F5E9]",
  },
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < onboardingData.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/login");
    }
  };

  const handleSkip = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E1] via-[#F3E5F5] to-[#E3F2FD] flex flex-col">
      {/* Skip Button */}
      <div className="flex justify-end p-6">
        <button
          onClick={handleSkip}
          className="text-[#5D4E6D] tracking-wide px-6 py-2 rounded-full hover:bg-white/50 transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md text-center"
          >
            {/* Icon */}
            <div className="mb-8 flex justify-center">
              <div className={`${onboardingData[currentSlide].color} rounded-full p-6 shadow-lg`}>
                {(() => {
                  const Icon = onboardingData[currentSlide].icon;
                  return <Icon className="w-16 h-16 text-[#2C3E50]" />;
                })()}
              </div>
            </div>

            {/* Image */}
            <div className="mb-8 rounded-3xl overflow-hidden shadow-xl bg-white/50 backdrop-blur-sm">
              <ImageWithFallback
                src={onboardingData[currentSlide].image}
                alt={onboardingData[currentSlide].title}
                className="w-full h-64 object-cover"
                loading="eager"
              />
            </div>

            {/* Title */}
            <h2 className="text-2xl tracking-wide leading-relaxed text-[#2C3E50] mb-4">
              {onboardingData[currentSlide].title}
            </h2>

            {/* Description */}
            <p className="text-lg tracking-wide leading-loose text-[#5D4E6D] mb-8">
              {onboardingData[currentSlide].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Indicators */}
        <div className="flex gap-3 mb-8">
          {onboardingData.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "w-8 bg-[#7E57C2]"
                  : "w-2 bg-[#E1BEE7]"
              }`}
            />
          ))}
        </div>

        {/* Next/Get Started Button */}
        <button
          onClick={handleNext}
          className="bg-[#7E57C2] text-white rounded-full px-12 py-5 text-lg tracking-wide shadow-lg hover:bg-[#6A3FB8] transition-colors flex items-center gap-3"
        >
          {currentSlide < onboardingData.length - 1 ? "Next" : "Get Started"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
