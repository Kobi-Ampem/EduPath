import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Clock,
  Target,
} from "lucide-react";
import {
  quizQuestions,
  calculateCareerMatches,
  CareerRecommendation,
} from "../data/quizData";

interface QuizProps {
  onNavigate: (page: string) => void;
}

const Quiz = ({ onNavigate }: QuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [questionId: number]: string }>({});
  const [showResults, setShowResults] = useState(false);
  const [recommendations, setRecommendations] = useState<
    CareerRecommendation[]
  >([]);

  const currentQ = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const handleAnswerSelect = (value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      // Calculate results
      const results = calculateCareerMatches(answers);
      setRecommendations(results);
      setShowResults(true);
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
    setRecommendations([]);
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

  if (showResults) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-[#16465B] rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-10 h-10 text-[#E8E7E6]" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[#16465B] mb-6">
              Your Career
              <span className="block bg-gradient-to-r from-[#16465B] to-blue-600 bg-clip-text text-transparent">
                Recommendations
              </span>
            </h1>
            <p className="text-xl text-[#16465B]/80 max-w-3xl mx-auto">
              Based on your interests, skills, and personality, here are the
              career paths that best match your profile.
            </p>
          </div>

          {/* Results */}
          <div className="space-y-8">
            {recommendations.map((career, index) => (
              <div
                key={career.id}
                className="backdrop-blur-md bg-white/20 rounded-2xl p-8 border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-6xl">{career.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#16465B] mb-2">
                        {career.title}
                      </h3>
                      <p className="text-[#16465B]/70 text-lg">
                        {career.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-[#16465B] mb-1">
                      {career.matchScore}%
                    </div>
                    <div className="text-sm text-[#16465B]/60">Match Score</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-white/30 rounded-xl p-4">
                    <div className="text-sm text-[#16465B]/60 mb-1">
                      Salary Range
                    </div>
                    <div className="font-semibold text-[#16465B]">
                      {career.salary}
                    </div>
                  </div>
                  <div className="bg-white/30 rounded-xl p-4">
                    <div className="text-sm text-[#16465B]/60 mb-1">
                      Locations
                    </div>
                    <div className="font-semibold text-[#16465B]">
                      {career.location}
                    </div>
                  </div>
                  <div className="bg-white/30 rounded-xl p-4">
                    <div className="text-sm text-[#16465B]/60 mb-1">
                      Education
                    </div>
                    <div className="font-semibold text-[#16465B]">
                      {career.education}
                    </div>
                  </div>
                  <div className="bg-white/30 rounded-xl p-4">
                    <div className="text-sm text-[#16465B]/60 mb-1">Growth</div>
                    <div className="font-semibold text-[#16465B]">
                      {career.growth}
                    </div>
                  </div>
                </div>

                {career.reasons.length > 0 && (
                  <div className="bg-white/20 rounded-xl p-4">
                    <h4 className="font-semibold text-[#16465B] mb-2">
                      Why this career fits you:
                    </h4>
                    <ul className="space-y-1">
                      {career.reasons.map((reason, reasonIndex) => (
                        <li
                          key={reasonIndex}
                          className="text-[#16465B]/80 flex items-center"
                        >
                          <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                          {reason}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <button
              onClick={handleRestart}
              className="px-8 py-4 bg-[#16465B] text-[#E8E7E6] rounded-full font-semibold hover:bg-[#16465B]/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Take Quiz Again
            </button>
            <button
              onClick={() => onNavigate("careers")}
              className="px-8 py-4 backdrop-blur-md bg-white/30 text-[#16465B] rounded-full font-semibold border border-white/40 hover:bg-white/40 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Explore All Careers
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
              Question {currentQuestion + 1} of {quizQuestions.length}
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
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option.value)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-200 ${
                  answers[currentQ.id] === option.value
                    ? "bg-[#16465B] text-[#E8E7E6] shadow-lg transform scale-105"
                    : "bg-white/30 text-[#16465B] hover:bg-white/50 hover:shadow-md"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      answers[currentQ.id] === option.value
                        ? "border-[#E8E7E6]"
                        : "border-[#16465B]/30"
                    }`}
                  >
                    {answers[currentQ.id] === option.value && (
                      <div className="w-3 h-3 bg-[#E8E7E6] rounded-full"></div>
                    )}
                  </div>
                  <span className="font-medium">{option.text}</span>
                </div>
              </button>
            ))}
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
            disabled={!answers[currentQ.id]}
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
              !answers[currentQ.id]
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-[#16465B] text-[#E8E7E6] hover:bg-[#16465B]/90 shadow-lg hover:shadow-xl transform hover:scale-105"
            }`}
          >
            <span>
              {currentQuestion === quizQuestions.length - 1
                ? "Get Results"
                : "Next"}
            </span>
            <ArrowRight className="w-5 h-5" />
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
