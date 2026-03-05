import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { Upload, Camera, FileText, Sparkles, ArrowLeft } from "lucide-react";

export default function TextUploadScreen() {
  const navigate = useNavigate();
  const [manualText, setManualText] = useState("");
  const [uploadMethod, setUploadMethod] = useState<"file" | "camera" | "manual">("manual");

  const handleAnalyze = () => {
    if (manualText.trim() || uploadMethod !== "manual") {
      navigate("/reading", { state: { text: manualText } });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate file reading
      setUploadMethod("file");
      setManualText("Sample text from uploaded file...");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E3F2FD] via-[#F3E5F5] to-[#FFF8E1] p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate("/home")}
          className="bg-white/70 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-[#2C3E50]" />
        </button>
        <div>
          <h1 className="text-3xl tracking-wide leading-relaxed text-[#2C3E50]">
            Upload Text
          </h1>
          <p className="text-lg tracking-wide leading-loose text-[#5D4E6D]">
            Choose how to add your text
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Upload Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* File Upload */}
          <label className="cursor-pointer">
            <input
              type="file"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 text-center transition-all ${
                uploadMethod === "file" ? "ring-4 ring-[#7E57C2]" : ""
              }`}
            >
              <div className="bg-[#BBDEFB] rounded-full p-4 inline-block mb-3">
                <Upload className="w-8 h-8 text-[#2C3E50]" />
              </div>
              <div className="text-lg tracking-wide text-[#2C3E50]">Upload File</div>
              <div className="text-sm tracking-wide text-[#5D4E6D] mt-1">
                PDF, DOC, TXT
              </div>
            </motion.div>
          </label>

          {/* Camera Scan */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setUploadMethod("camera")}
            className={`bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 text-center transition-all ${
              uploadMethod === "camera" ? "ring-4 ring-[#7E57C2]" : ""
            }`}
          >
            <div className="bg-[#E1BEE7] rounded-full p-4 inline-block mb-3">
              <Camera className="w-8 h-8 text-[#2C3E50]" />
            </div>
            <div className="text-lg tracking-wide text-[#2C3E50]">Scan Text</div>
            <div className="text-sm tracking-wide text-[#5D4E6D] mt-1">
              Use Camera
            </div>
          </motion.button>

          {/* Manual Input */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setUploadMethod("manual")}
            className={`bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6 text-center transition-all ${
              uploadMethod === "manual" ? "ring-4 ring-[#7E57C2]" : ""
            }`}
          >
            <div className="bg-[#E8F5E9] rounded-full p-4 inline-block mb-3">
              <FileText className="w-8 h-8 text-[#2C3E50]" />
            </div>
            <div className="text-lg tracking-wide text-[#2C3E50]">Type Text</div>
            <div className="text-sm tracking-wide text-[#5D4E6D] mt-1">
              Manual Entry
            </div>
          </motion.button>
        </div>

        {/* Manual Text Input Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-xl p-8 mb-6"
        >
          <label className="block text-xl tracking-wide leading-relaxed text-[#2C3E50] mb-4">
            Enter or Paste Your Text
          </label>
          <textarea
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
            placeholder="Type or paste your text here..."
            rows={10}
            className="w-full p-6 bg-white rounded-2xl border-2 border-[#E1BEE7] focus:border-[#7E57C2] focus:outline-none transition-colors tracking-wide leading-loose text-lg resize-none"
          />
          <div className="text-sm tracking-wide text-[#5D4E6D] mt-3">
            {manualText.length} characters
          </div>
        </motion.div>

        {/* AI Analyze Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAnalyze}
          disabled={!manualText.trim() && uploadMethod === "manual"}
          className="w-full bg-[#7E57C2] text-white rounded-2xl py-6 text-xl tracking-wide shadow-lg hover:bg-[#6A3FB8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
          <Sparkles className="w-6 h-6" />
          AI Analyze & Read
        </motion.button>
      </div>
    </div>
  );
}
