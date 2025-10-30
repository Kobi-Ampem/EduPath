import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Target,
  Calendar,
  TrendingUp,
  Award,
  Loader,
  ChevronDown,
  ChevronUp,
  Brain,
  Sparkles,
  Download,
} from "lucide-react";
import { quizAPI, pdfAPI, userAPI } from "../services/api";

interface QuizHistoryProps {
  onNavigate: (page: string) => void;
}

interface QuizResult {
  id: number;
  recommendation: string;
  confidence_score?: number;
  similarity_score?: number;
  ai_confidence?: number;
  reasoning?: string;
  created_at: string;
}

const QuizHistory = ({ onNavigate }: QuizHistoryProps) => {
  const [results, setResults] = useState<QuizResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [downloadingPDF, setDownloadingPDF] = useState<number | null>(null);

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      setLoading(true);
      const data = await quizAPI.getResults(0, 20);
      setResults(data);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to load quiz history");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleDownloadPDF = async (result: QuizResult) => {
    try {
      setDownloadingPDF(result.id);
      const user = await userAPI.getMe();
      await pdfAPI.downloadRecommendationPDF(result, user.name);
    } catch (err) {
      console.error("Failed to download PDF:", err);
      setError("Failed to generate PDF. Please try again.");
      setTimeout(() => setError(null), 3000);
    } finally {
      setDownloadingPDF(null);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getScoreColor = (score: number | undefined) => {
    if (!score) return "text-gray-500";
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-blue-600";
    if (score >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getProgramIcon = (program: string) => {
    const lowerProgram = program.toLowerCase();
    if (lowerProgram.includes("science")) return "🔬";
    if (lowerProgram.includes("arts")) return "🎨";
    if (lowerProgram.includes("business")) return "💼";
    if (lowerProgram.includes("technical")) return "⚙️";
    if (lowerProgram.includes("agriculture")) return "🌾";
    if (lowerProgram.includes("home")) return "🏠";
    return "🎯";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-[#16465B] animate-spin mx-auto mb-4" />
          <p className="text-xl text-[#16465B]">Loading your quiz history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#16465B] mb-2">
              Quiz History
            </h1>
            <p className="text-lg text-[#16465B]/70">
              View your assessment results and recommendations
            </p>
          </div>
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center space-x-2 text-[#16465B] hover:text-[#16465B]/80 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium hidden md:inline">Back to Home</span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-8">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Stats Summary */}
        {results.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#16465B]/60 font-medium">
                    Total Assessments
                  </p>
                  <p className="text-3xl font-bold text-[#16465B] mt-1">
                    {results.length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-[#16465B]" />
                </div>
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#16465B]/60 font-medium">
                    Latest Recommendation
                  </p>
                  <p className="text-lg font-bold text-[#16465B] mt-1">
                    {results[0]?.recommendation || "N/A"}
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-[#16465B]" />
                </div>
              </div>
            </div>

            <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#16465B]/60 font-medium">
                    Average Confidence
                  </p>
                  <p className="text-3xl font-bold text-[#16465B] mt-1">
                    {results.length > 0
                      ? Math.round(
                          results.reduce(
                            (acc, r) => acc + (r.confidence_score || 0),
                            0
                          ) / results.length
                        )
                      : 0}
                    %
                  </p>
                </div>
                <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#16465B]" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results List */}
        {results.length > 0 ? (
          <div className="space-y-4">
            {results.map((result, index) => (
              <div
                key={result.id}
                className="backdrop-blur-md bg-white/20 rounded-2xl border border-white/30 shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                {/* Result Header */}
                <div
                  onClick={() => toggleExpand(result.id)}
                  className="p-6 cursor-pointer hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      {/* Number Badge */}
                      <div className="w-12 h-12 bg-[#16465B] rounded-xl flex items-center justify-center text-white font-bold">
                        #{index + 1}
                      </div>

                      {/* Result Info */}
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="text-2xl">
                            {getProgramIcon(result.recommendation)}
                          </span>
                          <h3 className="text-xl font-bold text-[#16465B]">
                            {result.recommendation}
                          </h3>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-[#16465B]/60">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(result.created_at)}</span>
                          </div>
                          {result.confidence_score && (
                            <div className="flex items-center space-x-1">
                              <Brain className="w-4 h-4" />
                              <span
                                className={`font-semibold ${getScoreColor(
                                  result.confidence_score
                                )}`}
                              >
                                {result.confidence_score}% confidence
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Expand Button */}
                    <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                      {expandedId === result.id ? (
                        <ChevronUp className="w-6 h-6 text-[#16465B]" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-[#16465B]" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedId === result.id && (
                  <div className="px-6 pb-6 border-t border-white/20">
                    {/* Scores Grid */}
                    <div className="grid grid-cols-3 gap-4 mb-6 mt-6">
                      {result.similarity_score !== undefined && (
                        <div className="bg-white/30 rounded-xl p-4 text-center">
                          <div
                            className={`text-2xl font-bold ${getScoreColor(
                              result.similarity_score
                            )}`}
                          >
                            {result.similarity_score}%
                          </div>
                          <div className="text-xs text-[#16465B]/60 mt-1">
                            Similarity Score
                          </div>
                        </div>
                      )}
                      {result.ai_confidence !== undefined && (
                        <div className="bg-white/30 rounded-xl p-4 text-center">
                          <div
                            className={`text-2xl font-bold ${getScoreColor(
                              result.ai_confidence
                            )}`}
                          >
                            {result.ai_confidence}%
                          </div>
                          <div className="text-xs text-[#16465B]/60 mt-1">
                            AI Confidence
                          </div>
                        </div>
                      )}
                      {result.confidence_score !== undefined && (
                        <div className="bg-white/30 rounded-xl p-4 text-center">
                          <div
                            className={`text-2xl font-bold ${getScoreColor(
                              result.confidence_score
                            )}`}
                          >
                            {result.confidence_score}%
                          </div>
                          <div className="text-xs text-[#16465B]/60 mt-1">
                            Overall Score
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Reasoning */}
                    {result.reasoning && (
                      <div className="bg-white/20 rounded-xl p-4">
                        <h4 className="font-semibold text-[#16465B] mb-2 flex items-center">
                          <Sparkles className="w-4 h-4 mr-2" />
                          AI Recommendation Reasoning
                        </h4>
                        <p className="text-[#16465B]/80 leading-relaxed whitespace-pre-wrap">
                          {result.reasoning}
                        </p>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-4">
                      <button
                        onClick={() => handleDownloadPDF(result)}
                        disabled={downloadingPDF === result.id}
                        className={`flex-1 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 text-sm font-semibold flex items-center justify-center space-x-2 ${
                          downloadingPDF === result.id ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                      >
                        {downloadingPDF === result.id ? (
                          <>
                            <Loader className="w-4 h-4 animate-spin" />
                            <span>Generating...</span>
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => onNavigate("chat")}
                        className="flex-1 px-4 py-2 bg-[#16465B] text-white rounded-xl hover:bg-[#16465B]/90 transition-all duration-200 text-sm font-semibold"
                      >
                        Discuss with AI
                      </button>
                      <button
                        onClick={() => onNavigate("quiz")}
                        className="flex-1 px-4 py-2 bg-white/30 text-[#16465B] rounded-xl hover:bg-white/40 transition-all duration-200 text-sm font-semibold"
                      >
                        Retake Assessment
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-12 border border-white/30 shadow-lg text-center">
            <Target className="w-16 h-16 text-[#16465B]/40 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#16465B] mb-2">
              No Quiz History Yet
            </h3>
            <p className="text-[#16465B]/70 mb-6">
              Take your first assessment to get personalized career
              recommendations
            </p>
            <button
              onClick={() => onNavigate("quiz")}
              className="px-8 py-3 bg-[#16465B] text-white rounded-xl hover:bg-[#16465B]/90 transition-all duration-200 font-semibold"
            >
              Take Assessment Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizHistory;
