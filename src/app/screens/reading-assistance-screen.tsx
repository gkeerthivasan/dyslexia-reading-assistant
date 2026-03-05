import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  Plus,
  Minus,
  Palette,
  AlignJustify,
} from "lucide-react";

const sampleText = `Reading is a wonderful skill that opens doors to new worlds and ideas. 
With the right tools and support, anyone can become a better reader. 
This AI-powered assistant helps you read at your own pace with features 
designed specifically for people with dyslexia and reading difficulties.`;

const backgroundColors = [
  { name: "Cream", value: "#FFF8E1" },
  { name: "Light Blue", value: "#E3F2FD" },
  { name: "Lavender", value: "#F3E5F5" },
  { name: "Mint", value: "#E8F5E9" },
  { name: "Peach", value: "#FFE0B2" },
];

export default function ReadingAssistanceScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const textToRead = location.state?.text || sampleText;

  const [isPlaying, setIsPlaying] = useState(false);
  const [fontSize, setFontSize] = useState(20);
  const [backgroundColor, setBackgroundColor] = useState("#FFF8E1");
  const [lineSpacing, setLineSpacing] = useState(2);
  const [highlightedWord, setHighlightedWord] = useState(0);

  const words = textToRead.split(" ");

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      // Simulate word highlighting
      let currentWord = 0;
      const interval = setInterval(() => {
        currentWord++;
        if (currentWord >= words.length) {
          clearInterval(interval);
          setIsPlaying(false);
          setHighlightedWord(0);
        } else {
          setHighlightedWord(currentWord);
        }
      }, 400);
    }
  };

  return (
    <div
      className="min-h-screen p-6 transition-colors duration-300"
      style={{ backgroundColor }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate("/home")}
          className="bg-white/70 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-[#2C3E50]" />
        </button>
        <h1 className="text-2xl tracking-wide leading-relaxed text-[#2C3E50]">
          Reading Mode
        </h1>
        <div className="w-12"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Reading Text Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8 mb-6"
        >
          <div
            className="text-[#2C3E50] tracking-wide"
            style={{
              fontSize: `${fontSize}px`,
              lineHeight: `${lineSpacing}em`,
            }}
          >
            {words.map((word, index) => (
              <span
                key={index}
                className={`${
                  index === highlightedWord && isPlaying
                    ? "bg-[#7E57C2] text-white px-1 rounded"
                    : ""
                } transition-colors duration-200`}
              >
                {word}{" "}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Controls Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-6 space-y-6"
        >
          {/* Text-to-Speech Play Button */}
          <div className="text-center">
            <button
              onClick={handlePlayPause}
              className="bg-[#7E57C2] text-white rounded-full p-6 shadow-lg hover:bg-[#6A3FB8] transition-colors inline-flex items-center gap-3"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-8 h-8" />
                  <span className="text-xl tracking-wide">Pause Reading</span>
                </>
              ) : (
                <>
                  <Play className="w-8 h-8 ml-1" />
                  <span className="text-xl tracking-wide">Start Reading</span>
                </>
              )}
            </button>
          </div>

          {/* Font Size Control */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Volume2 className="w-5 h-5 text-[#5D4E6D]" />
              <label className="text-lg tracking-wide text-[#2C3E50]">
                Font Size: {fontSize}px
              </label>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setFontSize(Math.max(14, fontSize - 2))}
                className="bg-[#E1BEE7] rounded-full p-3 hover:bg-[#D1AED7] transition-colors"
              >
                <Minus className="w-5 h-5 text-[#2C3E50]" />
              </button>
              <input
                type="range"
                min="14"
                max="36"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="flex-1 h-2 bg-[#E1BEE7] rounded-full appearance-none cursor-pointer"
                style={{
                  accentColor: "#7E57C2",
                }}
              />
              <button
                onClick={() => setFontSize(Math.min(36, fontSize + 2))}
                className="bg-[#E1BEE7] rounded-full p-3 hover:bg-[#D1AED7] transition-colors"
              >
                <Plus className="w-5 h-5 text-[#2C3E50]" />
              </button>
            </div>
          </div>

          {/* Line Spacing Control */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <AlignJustify className="w-5 h-5 text-[#5D4E6D]" />
              <label className="text-lg tracking-wide text-[#2C3E50]">
                Line Spacing: {lineSpacing.toFixed(1)}
              </label>
            </div>
            <input
              type="range"
              min="1.2"
              max="3"
              step="0.1"
              value={lineSpacing}
              onChange={(e) => setLineSpacing(Number(e.target.value))}
              className="w-full h-2 bg-[#E1BEE7] rounded-full appearance-none cursor-pointer"
              style={{
                accentColor: "#7E57C2",
              }}
            />
          </div>

          {/* Background Color Changer */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Palette className="w-5 h-5 text-[#5D4E6D]" />
              <label className="text-lg tracking-wide text-[#2C3E50]">
                Background Color
              </label>
            </div>
            <div className="flex gap-3 flex-wrap">
              {backgroundColors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => setBackgroundColor(color.value)}
                  className={`w-14 h-14 rounded-full border-4 transition-all ${
                    backgroundColor === color.value
                      ? "border-[#7E57C2] scale-110"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: color.value }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
