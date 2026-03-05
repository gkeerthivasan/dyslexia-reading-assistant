import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowLeft, Star, Mic, CheckCircle2, Circle } from "lucide-react";

const wordRecognitionWords = [
  { word: "read", options: ["reed", "read", "red", "bread"] },
  { word: "write", options: ["right", "write", "rite", "writ"] },
  { word: "friend", options: ["frend", "friend", "freind", "fiend"] },
];

const sentenceBuildingWords = [
  "The",
  "cat",
  "sat",
  "on",
  "the",
  "mat",
  "yesterday",
  "happily",
  "jumping",
];

const pronunciationWords = [
  { word: "beautiful", phonetic: "/ˈbjuː.tɪ.fəl/" },
  { word: "necessary", phonetic: "/ˈnes.ə.ser.i/" },
  { word: "important", phonetic: "/ɪmˈpɔːr.tənt/" },
];

export default function PracticeExercisesScreen() {
  const navigate = useNavigate();
  const [activeExercise, setActiveExercise] = useState<
    "word" | "sentence" | "pronunciation"
  >("word");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [sentenceWords, setSentenceWords] = useState<string[]>([]);
  const [score, setScore] = useState(0);

  const handleWordSelection = (option: string) => {
    setSelectedOption(option);
    const correct = option === wordRecognitionWords[currentWordIndex].word;
    if (correct) {
      setScore(score + 10);
      setTimeout(() => {
        if (currentWordIndex < wordRecognitionWords.length - 1) {
          setCurrentWordIndex(currentWordIndex + 1);
          setSelectedOption(null);
        }
      }, 1000);
    }
  };

  const addWordToSentence = (word: string) => {
    setSentenceWords([...sentenceWords, word]);
  };

  const removeWordFromSentence = (index: number) => {
    setSentenceWords(sentenceWords.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E3F2FD] via-[#F3E5F5] to-[#FFF8E1] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate("/home")}
          className="bg-white/70 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-[#2C3E50]" />
        </button>
        <div className="text-center flex-1">
          <h1 className="text-2xl tracking-wide leading-relaxed text-[#2C3E50]">
            Practice Exercises
          </h1>
        </div>
        <div className="flex items-center gap-2 bg-[#7E57C2] text-white rounded-full px-4 py-2 shadow-lg">
          <Star className="w-5 h-5" fill="white" />
          <span className="tracking-wide">{score}</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Exercise Type Selection */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveExercise("word")}
            className={`rounded-2xl px-6 py-4 tracking-wide whitespace-nowrap transition-all ${
              activeExercise === "word"
                ? "bg-[#7E57C2] text-white shadow-lg"
                : "bg-white/70 text-[#2C3E50] hover:bg-white"
            }`}
          >
            Word Recognition
          </button>
          <button
            onClick={() => setActiveExercise("sentence")}
            className={`rounded-2xl px-6 py-4 tracking-wide whitespace-nowrap transition-all ${
              activeExercise === "sentence"
                ? "bg-[#7E57C2] text-white shadow-lg"
                : "bg-white/70 text-[#2C3E50] hover:bg-white"
            }`}
          >
            Sentence Building
          </button>
          <button
            onClick={() => setActiveExercise("pronunciation")}
            className={`rounded-2xl px-6 py-4 tracking-wide whitespace-nowrap transition-all ${
              activeExercise === "pronunciation"
                ? "bg-[#7E57C2] text-white shadow-lg"
                : "bg-white/70 text-[#2C3E50] hover:bg-white"
            }`}
          >
            Pronunciation
          </button>
        </div>

        {/* Word Recognition Exercise */}
        {activeExercise === "word" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8"
          >
            <h2 className="text-2xl tracking-wide leading-relaxed text-[#2C3E50] mb-6 text-center">
              Choose the correct spelling:
            </h2>
            <div className="text-4xl tracking-wide text-center text-[#7E57C2] mb-8 font-bold">
              {wordRecognitionWords[currentWordIndex].word}
            </div>
            <div className="grid grid-cols-2 gap-4">
              {wordRecognitionWords[currentWordIndex].options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleWordSelection(option)}
                  className={`rounded-2xl p-6 text-xl tracking-wide transition-all ${
                    selectedOption === option
                      ? option === wordRecognitionWords[currentWordIndex].word
                        ? "bg-green-400 text-white ring-4 ring-green-500"
                        : "bg-red-400 text-white ring-4 ring-red-500"
                      : "bg-[#E1BEE7] text-[#2C3E50] hover:bg-[#D1AED7]"
                  }`}
                  disabled={selectedOption !== null}
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Sentence Building Exercise */}
        {activeExercise === "sentence" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8"
          >
            <h2 className="text-2xl tracking-wide leading-relaxed text-[#2C3E50] mb-6 text-center">
              Build a sentence:
            </h2>

            {/* Sentence Area */}
            <div className="bg-white rounded-2xl p-6 mb-6 min-h-32 border-2 border-[#E1BEE7]">
              {sentenceWords.length === 0 ? (
                <p className="text-[#5D4E6D] tracking-wide text-center">
                  Tap words below to build a sentence
                </p>
              ) : (
                <div className="flex flex-wrap gap-3">
                  {sentenceWords.map((word, index) => (
                    <button
                      key={index}
                      onClick={() => removeWordFromSentence(index)}
                      className="bg-[#7E57C2] text-white rounded-xl px-5 py-3 text-lg tracking-wide hover:bg-[#6A3FB8] transition-colors"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Word Bank */}
            <div className="flex flex-wrap gap-3 mb-6">
              {sentenceBuildingWords.map((word, index) => (
                <button
                  key={index}
                  onClick={() => addWordToSentence(word)}
                  className="bg-[#BBDEFB] text-[#2C3E50] rounded-xl px-5 py-3 text-lg tracking-wide hover:bg-[#90CAF9] transition-colors"
                >
                  {word}
                </button>
              ))}
            </div>

            <button
              onClick={() => setSentenceWords([])}
              className="w-full bg-[#EF5350] text-white rounded-2xl py-4 tracking-wide hover:bg-[#E53935] transition-colors"
            >
              Clear Sentence
            </button>
          </motion.div>
        )}

        {/* Pronunciation Exercise */}
        {activeExercise === "pronunciation" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8 text-center mb-6">
              <h2 className="text-2xl tracking-wide leading-relaxed text-[#2C3E50] mb-4">
                Practice these words:
              </h2>
              <p className="text-lg tracking-wide text-[#5D4E6D]">
                Tap the mic icon to record your pronunciation
              </p>
            </div>

            {pronunciationWords.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-3xl tracking-wide text-[#2C3E50] mb-2">
                      {item.word}
                    </h3>
                    <p className="text-lg tracking-wide text-[#5D4E6D]">
                      {item.phonetic}
                    </p>
                  </div>
                  <button className="bg-[#7E57C2] text-white rounded-full p-6 shadow-lg hover:bg-[#6A3FB8] transition-colors">
                    <Mic className="w-8 h-8" />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-[#5D4E6D]">
                  <Circle className="w-5 h-5" />
                  <span className="tracking-wide">Not recorded yet</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Progress Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl p-6"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg tracking-wide text-[#2C3E50]">
              Today's Progress
            </span>
            <span className="text-lg tracking-wide text-[#7E57C2] font-bold">
              75%
            </span>
          </div>
          <div className="w-full bg-[#E1BEE7] rounded-full h-3">
            <div
              className="bg-[#7E57C2] h-3 rounded-full transition-all duration-500"
              style={{ width: "75%" }}
            ></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
