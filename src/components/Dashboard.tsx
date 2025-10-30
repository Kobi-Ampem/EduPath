import { useState, useEffect } from "react";
import {
  TrendingUp,
  Award,
  MessageCircle,
  Target,
  Calendar,
  ArrowRight,
  Loader,
  BookOpen,
  Brain,
  Sparkles,
} from "lucide-react";
import { quizAPI, progressAPI, chatAPI } from "../services/api";

interface User {
  id: number;
  email: string;
  name: string;
}

interface DashboardProps {
  onNavigate: (page: string) => void;
  user: User;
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

interface ProgressItem {
  id: number;
  activity_type: string;
  metadata?: any;
  created_at: string;
}

interface Stats {
  totalQuizzes: number;
  totalChats: number;
  latestRecommendation: string | null;
  recentActivity: ProgressItem[];
}

const Dashboard = ({ onNavigate, user }: DashboardProps) => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<Stats>({
    totalQuizzes: 0,
    totalChats: 0,
    latestRecommendation: null,
    recentActivity: [],
  });
  const [latestQuiz, setLatestQuiz] = useState<QuizResult | null>(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Load quiz results
      const quizResults = await quizAPI.getResults(0, 10);
      const totalQuizzes = quizResults.length;
      const latest = quizResults.length > 0 ? quizResults[0] : null;

      // Load chat history count
      const chatHistory = await chatAPI.getHistory(0, 100);
      const totalChats = Math.ceil(chatHistory.length / 2); // Divide by 2 since each conversation has user + bot message

      // Load recent progress
      const progress = await progressAPI.getProgress(undefined, 0, 10);

      setStats({
        totalQuizzes,
        totalChats,
        latestRecommendation: latest?.recommendation || null,
        recentActivity: progress,
      });

      setLatestQuiz(latest);
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (activityType: string) => {
    switch (activityType) {
      case "quiz_completed":
        return <Target className="w-4 h-4" />;
      case "chat_session":
        return <MessageCircle className="w-4 h-4" />;
      case "tip_viewed":
        return <BookOpen className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const formatActivityType = (activityType: string) => {
    switch (activityType) {
      case "quiz_completed":
        return "Completed Assessment";
      case "chat_session":
        return "Chat Session";
      case "tip_viewed":
        return "Viewed Tip";
      default:
        return activityType;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-[#16465B] animate-spin mx-auto mb-4" />
          <p className="text-xl text-[#16465B]">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#16465B] mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-lg text-[#16465B]/70">
            Here's your learning journey overview
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Quizzes */}
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-[#16465B]" />
              </div>
              <span className="text-3xl font-bold text-[#16465B]">
                {stats.totalQuizzes}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[#16465B]">
              Assessments Taken
            </h3>
            <p className="text-sm text-[#16465B]/60 mt-1">
              Career path evaluations
            </p>
          </div>

          {/* Total Chats */}
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                <MessageCircle className="w-6 h-6 text-[#16465B]" />
              </div>
              <span className="text-3xl font-bold text-[#16465B]">
                {stats.totalChats}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-[#16465B]">
              AI Conversations
            </h3>
            <p className="text-sm text-[#16465B]/60 mt-1">
              Questions answered
            </p>
          </div>

          {/* Current Recommendation */}
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-[#16465B]" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-[#16465B] mb-2">
              Current Path
            </h3>
            <p className="text-sm font-medium text-[#16465B]">
              {stats.latestRecommendation || "No recommendation yet"}
            </p>
            {stats.latestRecommendation && (
              <button
                onClick={() => onNavigate("quiz-history")}
                className="text-sm text-[#16465B] hover:underline mt-2 flex items-center"
              >
                View details
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            )}
          </div>
        </div>

        {/* Latest Quiz Result */}
        {latestQuiz && (
          <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-[#16465B] flex items-center">
                <Brain className="w-6 h-6 mr-2" />
                Latest Recommendation
              </h2>
              <span className="text-sm text-[#16465B]/60">
                {formatDate(latestQuiz.created_at)}
              </span>
            </div>

            <div className="bg-white/30 rounded-xl p-4 mb-4">
              <h3 className="text-xl font-bold text-[#16465B] mb-2">
                {latestQuiz.recommendation}
              </h3>
              {latestQuiz.reasoning && (
                <p className="text-[#16465B]/80 leading-relaxed">
                  {latestQuiz.reasoning}
                </p>
              )}
            </div>

            {/* Scores */}
            {(latestQuiz.similarity_score ||
              latestQuiz.ai_confidence ||
              latestQuiz.confidence_score) && (
              <div className="grid grid-cols-3 gap-4">
                {latestQuiz.similarity_score && (
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#16465B]">
                      {latestQuiz.similarity_score}%
                    </div>
                    <div className="text-xs text-[#16465B]/60 mt-1">
                      Match Score
                    </div>
                  </div>
                )}
                {latestQuiz.ai_confidence && (
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#16465B]">
                      {latestQuiz.ai_confidence}%
                    </div>
                    <div className="text-xs text-[#16465B]/60 mt-1">
                      AI Confidence
                    </div>
                  </div>
                )}
                {latestQuiz.confidence_score && (
                  <div className="bg-white/20 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#16465B]">
                      {latestQuiz.confidence_score}%
                    </div>
                    <div className="text-xs text-[#16465B]/60 mt-1">
                      Overall Score
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg mb-8">
          <h2 className="text-2xl font-bold text-[#16465B] mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => onNavigate("quiz")}
              className="bg-[#16465B] text-[#E8E7E6] p-4 rounded-xl hover:bg-[#16465B]/90 transition-all duration-200 text-left group"
            >
              <Target className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-1">Take Assessment</h3>
              <p className="text-sm text-[#E8E7E6]/80">
                Discover your career path
              </p>
            </button>

            <button
              onClick={() => onNavigate("chat")}
              className="bg-white/30 text-[#16465B] p-4 rounded-xl hover:bg-white/40 transition-all duration-200 text-left group"
            >
              <MessageCircle className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-1">Chat with AI</h3>
              <p className="text-sm text-[#16465B]/70">
                Get personalized guidance
              </p>
            </button>

            <button
              onClick={() => onNavigate("tips")}
              className="bg-white/30 text-[#16465B] p-4 rounded-xl hover:bg-white/40 transition-all duration-200 text-left group"
            >
              <BookOpen className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-1">Daily Tips</h3>
              <p className="text-sm text-[#16465B]/70">
                Motivational content
              </p>
            </button>

            <button
              onClick={() => onNavigate("profile")}
              className="bg-white/30 text-[#16465B] p-4 rounded-xl hover:bg-white/40 transition-all duration-200 text-left group"
            >
              <Award className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold mb-1">My Profile</h3>
              <p className="text-sm text-[#16465B]/70">
                Manage your account
              </p>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
          <h2 className="text-2xl font-bold text-[#16465B] mb-4 flex items-center">
            <Calendar className="w-6 h-6 mr-2" />
            Recent Activity
          </h2>

          {stats.recentActivity.length > 0 ? (
            <div className="space-y-3">
              {stats.recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="bg-white/30 rounded-xl p-4 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-[#16465B]/10 rounded-lg flex items-center justify-center">
                      {getActivityIcon(activity.activity_type)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#16465B]">
                        {formatActivityType(activity.activity_type)}
                      </h3>
                      <p className="text-sm text-[#16465B]/60">
                        {formatDate(activity.created_at)}
                      </p>
                    </div>
                  </div>
                  <TrendingUp className="w-5 h-5 text-[#16465B]/40" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Sparkles className="w-12 h-12 text-[#16465B]/40 mx-auto mb-2" />
              <p className="text-[#16465B]/60">
                No activity yet. Start your journey!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
