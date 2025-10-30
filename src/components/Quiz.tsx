import { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Target,
  Loader,
  Download,
} from "lucide-react";
import { quizAPI, progressAPI, pdfAPI, userAPI } from "../services/api";

interface QuizProps {
  onNavigate: (page: string) => void;
}

interface QuizQuestion {
  id: number;
  question_id: string;
  question: string;
  options: string[];
  question_type: string;
  category?: string;
  order: number;
}

interface QuizResult {
  id: number;
  recommendation: string;
  confidence_score?: number;
  similarity_score?: number;
  ai_confidence?: number;
  reasoning?: string;
}

const Quiz = ({ onNavigate }: QuizProps) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [questionId: string]: any }>({});
  const [showResults, setShowResults] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [downloadingPDF, setDownloadingPDF] = useState(false);

  // Fetch questions on component mount
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setLoading(true);
        const data = await quizAPI.getQuestions();
        setQuestions(data);
        setError(null);
      } catch (err: any) {
        setError(err.response?.data?.detail || "Failed to load quiz questions");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, []);

  const currentQ = questions[currentQuestion];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  const handleAnswerSelect = (value: string) => {
    if (!currentQ) return;

    if (currentQ.question_type === 'multiple') {
      // For multiple choice, toggle the selection
      const currentAnswers = answers[currentQ.question_id] as string[] || [];
      const newAnswers = currentAnswers.includes(value)
        ? currentAnswers.filter(a => a !== value)
        : [...currentAnswers, value];

      setAnswers((prev) => ({
        ...prev,
        [currentQ.question_id]: newAnswers,
      }));
    } else {
      // For single choice
      setAnswers((prev) => ({
        ...prev,
        [currentQ.question_id]: value,
      }));
    }
  };

  const handleRatingChange = (subject: string, rating: number) => {
    if (!currentQ) return;
    const currentRatings = answers[currentQ.question_id] as { [key: string]: number } || {};

    setAnswers((prev) => ({
      ...prev,
      [currentQ.question_id]: {
        ...currentRatings,
        [subject]: rating,
      },
    }));
  };

  const isAnswered = () => {
    if (!currentQ) return false;
    const answer = answers[currentQ.question_id];

    if (currentQ.question_type === 'rating') {
      // For rating questions, check if all subjects have been rated
      const ratings = answer as { [key: string]: number } || {};
      return currentQ.options.every(subject => ratings[subject] && ratings[subject] > 0);
    } else if (currentQ.question_type === 'multiple') {
      // For multiple choice, at least one option should be selected
      const selections = answer as string[] || [];
      return selections.length > 0;
    } else {
      // For single choice, answer should exist
      return !!answer;
    }
  };

  const handleNext = async () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // Submit quiz
      setSubmitting(true);
      try {
        const answersArray = Object.entries(answers).map(([question_id, answer]) => ({
          question_id,
          answer,
        }));

        const quizResult = await quizAPI.submitQuiz(answersArray);
        setResult(quizResult);
        setShowResults(true);

        // Track progress
        try {
          await progressAPI.trackProgress("quiz_completed", {
            recommendation: quizResult.recommendation,
            confidence_score: quizResult.confidence_score,
            result_id: quizResult.id,
          });
        } catch (progressErr) {
          console.error("Failed to track progress:", progressErr);
        }
      } catch (err: any) {
        setError(err.response?.data?.detail || "Failed to submit quiz");
      } finally {
        setSubmitting(false);
      }
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setResult(null);
    setError(null);
  };

  const handleDownloadPDF = async () => {
    if (!result) return;

    try {
      setDownloadingPDF(true);
      const user = await userAPI.getMe();
      await pdfAPI.downloadRecommendationPDF(result, user.name);
    } catch (err) {
      console.error("Failed to download PDF:", err);
      setError("Failed to generate PDF. Please try again.");
      setTimeout(() => setError(null), 3000);
    } finally {
      setDownloadingPDF(false);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "interests":
        return "🎯";
      case "skills":
        return "⚡";
      case "personality":
        return "🧠";
      default:
        return "❓";
    }
  };

  const getCategoryTitle = (category: string) => {
    switch (category) {
      case "interests":
        return "Interests";
      case "skills":
        return "Skills";
      case "personality":
        return "Personality";
      default:
        return "Question";
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-[#16465B] animate-spin mx-auto mb-4" />
          <p className="text-xl text-[#16465B]">Loading quiz questions...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error && !showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 flex items-center justify-center p-4">
        <div className="max-w-md w-full backdrop-blur-md bg-white/20 rounded-2xl p-8 border border-white/30 shadow-xl text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-[#16465B] mb-4">Error</h2>
          <p className="text-[#16465B]/80 mb-6">{error}</p>
          <button
            onClick={() => onNavigate("home")}
            className="px-6 py-3 bg-[#16465B] text-white rounded-xl font-semibold hover:bg-[#16465B]/90 transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (showResults && result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-[#16465B] rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-10 h-10 text-[#E8E7E6]" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[#16465B] mb-6">
              Your Career
              <span className="block bg-gradient-to-r from-[#16465B] to-blue-600 bg-clip-text text-transparent">
                Recommendation
              </span>
            </h1>
            <p className="text-xl text-[#16465B]/80 max-w-3xl mx-auto">
              Based on your responses, our AI has analyzed your profile and generated a personalized recommendation.
            </p>
          </div>

          {/* AI Result */}
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-8 border border-white/30 shadow-lg mb-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-[#16465B] mb-4">
                Recommended Program
              </h3>
              <p className="text-3xl font-bold text-[#16465B]">
                {result.recommendation}
              </p>
            </div>

            {/* Scores */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {result.similarity_score && (
                <div className="bg-white/30 rounded-xl p-4">
                  <div className="text-sm text-[#16465B]/60 mb-1">
                    Similarity Score
                  </div>
                  <div className="text-2xl font-bold text-[#16465B]">
                    {result.similarity_score}%
                  </div>
                </div>
              )}
              {result.ai_confidence && (
                <div className="bg-white/30 rounded-xl p-4">
                  <div className="text-sm text-[#16465B]/60 mb-1">
                    AI Confidence
                  </div>
                  <div className="text-2xl font-bold text-[#16465B]">
                    {result.ai_confidence}%
                  </div>
                </div>
              )}
              {result.confidence_score && (
                <div className="bg-white/30 rounded-xl p-4">
                  <div className="text-sm text-[#16465B]/60 mb-1">
                    Overall Score
                  </div>
                  <div className="text-2xl font-bold text-[#16465B]">
                    {result.confidence_score}%
                  </div>
                </div>
              )}
            </div>

            {/* Reasoning */}
            {result.reasoning && (
              <div className="bg-white/20 rounded-xl p-4">
                <h4 className="font-semibold text-[#16465B] mb-2">
                  Why this program is recommended for you:
                </h4>
                <p className="text-[#16465B]/80 leading-relaxed whitespace-pre-wrap">
                  {result.reasoning}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button
              onClick={handleDownloadPDF}
              disabled={downloadingPDF}
              className={`px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-full font-semibold hover:from-green-700 hover:to-green-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2 ${
                downloadingPDF ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {downloadingPDF ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  <span>Download PDF</span>
                </>
              )}
            </button>
            <button
              onClick={handleRestart}
              className="px-8 py-4 bg-[#16465B] text-[#E8E7E6] rounded-full font-semibold hover:bg-[#16465B]/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Take Quiz Again
            </button>
            <button
              onClick={() => onNavigate("chat")}
              className="px-8 py-4 backdrop-blur-md bg-white/30 text-[#16465B] rounded-full font-semibold border border-white/40 hover:bg-white/40 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Chat with AI Guide
            </button>
            <button
              onClick={() => onNavigate("home")}
              className="px-8 py-4 backdrop-blur-md bg-white/30 text-[#16465B] rounded-full font-semibold border border-white/40 hover:bg-white/40 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-[#16465B] rounded-full flex items-center justify-center mx-auto mb-6">
            <Target className="w-10 h-10 text-[#E8E7E6]" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-[#16465B] mb-6">
            Career Assessment
            <span className="block bg-gradient-to-r from-[#16465B] to-blue-600 bg-clip-text text-transparent">
              Quiz
            </span>
          </h1>
          <p className="text-xl text-[#16465B]/80 max-w-3xl mx-auto">
            Answer these questions about your interests, skills, and personality
            to discover your ideal career path.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#16465B]">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-[#16465B]">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full bg-white/30 rounded-full h-3">
            <div
              className="bg-[#16465B] h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-8 border border-white/30 shadow-xl mb-8">
          {/* Category Header */}
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-2xl">
              {getCategoryIcon(currentQ.category)}
            </span>
            <div>
              <div className="text-sm text-[#16465B]/60 uppercase tracking-wide">
                {getCategoryTitle(currentQ.category)}
              </div>
              <div className="text-lg font-semibold text-[#16465B]">
                Question {currentQuestion + 1}
              </div>
            </div>
          </div>

          {/* Question */}
          <h2 className="text-2xl font-bold text-[#16465B] mb-8 leading-relaxed">
            {currentQ.question}
          </h2>

          {/* Answer Options */}
          <div className="space-y-4">
            {currentQ && currentQ.question_type === 'rating' ? (
              // Rating question - show sliders/stars for each subject
              <div className="space-y-6">
                {currentQ.options.map((subject, index) => {
                  const currentRating = (answers[currentQ.question_id] as { [key: string]: number })?.[subject] || 0;
                  return (
                    <div key={index} className="bg-white/30 p-4 rounded-xl">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-[#16465B]">{subject}</span>
                        <span className="text-sm font-semibold text-[#16465B] bg-white/50 px-3 py-1 rounded-full">
                          {currentRating}/5
                        </span>
                      </div>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <button
                            key={rating}
                            onClick={() => handleRatingChange(subject, rating)}
                            className={`flex-1 py-2 rounded-lg font-semibold transition-all duration-200 ${
                              currentRating >= rating
                                ? "bg-[#16465B] text-white shadow-md"
                                : "bg-white/50 text-[#16465B] hover:bg-white/70"
                            }`}
                          >
                            {rating}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : currentQ && currentQ.question_type === 'multiple' ? (
              // Multiple choice question - show checkboxes
              currentQ.options.map((option, index) => {
                const isSelected = (answers[currentQ.question_id] as string[] || []).includes(option);
                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-200 ${
                      isSelected
                        ? "bg-[#16465B] text-[#E8E7E6] shadow-lg transform scale-105"
                        : "bg-white/30 text-[#16465B] hover:bg-white/50 hover:shadow-md"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-6 h-6 rounded border-2 flex items-center justify-center ${
                          isSelected
                            ? "border-[#E8E7E6] bg-[#E8E7E6]"
                            : "border-[#16465B]/30"
                        }`}
                      >
                        {isSelected && (
                          <CheckCircle className="w-4 h-4 text-[#16465B]" />
                        )}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                );
              })
            ) : (
              // Single choice question - show radio buttons
              currentQ && currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-200 ${
                    answers[currentQ.question_id] === option
                      ? "bg-[#16465B] text-[#E8E7E6] shadow-lg transform scale-105"
                      : "bg-white/30 text-[#16465B] hover:bg-white/50 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQ.question_id] === option
                          ? "border-[#E8E7E6]"
                          : "border-[#16465B]/30"
                      }`}
                    >
                      {answers[currentQ.question_id] === option && (
                        <div className="w-3 h-3 bg-[#E8E7E6] rounded-full"></div>
                      )}
                    </div>
                    <span className="font-medium">{option}</span>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
              currentQuestion === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-white/30 text-[#16465B] hover:bg-white/50 shadow-lg hover:shadow-xl"
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <div className="flex items-center space-x-2 text-[#16465B]/60">
            <Clock className="w-5 h-5" />
            <span className="text-sm">Take your time to think</span>
          </div>

          <button
            onClick={handleNext}
            disabled={!currentQ || !isAnswered() || submitting}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
              !currentQ || !isAnswered() || submitting
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#16465B] text-[#E8E7E6] hover:bg-[#16465B]/90 shadow-lg hover:shadow-xl transform hover:scale-105"
            }`}
          >
            {submitting ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <span>
                  {currentQuestion === questions.length - 1
                    ? "Get Results"
                    : "Next"}
                </span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Back to Home Button */}
        <div className="fixed bottom-8 left-8">
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center space-x-2 backdrop-blur-md bg-white/20 text-[#16465B] px-4 py-3 rounded-full border border-white/30 shadow-lg hover:bg-white/30 transition-all duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
