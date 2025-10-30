import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Heart,
  Brain,
  BookOpen,
  Search,
  Filter,
  Sparkles,
  Loader,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { tipsAPI, progressAPI } from "../services/api";

interface TipsProps {
  onNavigate: (page: string) => void;
}

interface Tip {
  id: number;
  tip_id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  created_at: string;
}

const Tips = ({ onNavigate }: TipsProps) => {
  const [tips, setTips] = useState<Tip[]>([]);
  const [filteredTips, setFilteredTips] = useState<Tip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dailyTip, setDailyTip] = useState<Tip | null>(null);

  const categories = [
    { id: "all", label: "All Tips", icon: <Sparkles className="w-4 h-4" /> },
    {
      id: "academic",
      label: "Academic",
      icon: <BookOpen className="w-4 h-4" />,
    },
    { id: "career", label: "Career", icon: <TrendingUp className="w-4 h-4" /> },
    {
      id: "mental-health",
      label: "Mental Health",
      icon: <Heart className="w-4 h-4" />,
    },
    {
      id: "motivation",
      label: "Motivation",
      icon: <Brain className="w-4 h-4" />,
    },
  ];

  useEffect(() => {
    loadTips();
  }, []);

  useEffect(() => {
    filterTips();
  }, [tips, selectedCategory, searchQuery]);

  const loadTips = async () => {
    try {
      setLoading(true);
      const data = await tipsAPI.getTips(undefined, 0, 100);
      setTips(data);

      // Select a random tip as "daily tip"
      if (data.length > 0) {
        const randomIndex = Math.floor(Math.random() * data.length);
        setDailyTip(data[randomIndex]);
      }

      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to load tips");
    } finally {
      setLoading(false);
    }
  };

  const filterTips = () => {
    let filtered = tips;

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter((tip) => tip.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (tip) =>
          tip.title.toLowerCase().includes(query) ||
          tip.content.toLowerCase().includes(query) ||
          tip.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    setFilteredTips(filtered);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      filterTips();
      return;
    }

    try {
      setLoading(true);
      const results = await tipsAPI.searchTips(searchQuery);
      setFilteredTips(results);
    } catch (err) {
      console.error("Search failed:", err);
      filterTips(); // Fallback to local filtering
    } finally {
      setLoading(false);
    }
  };

  const handleTipView = async (tip: Tip) => {
    // Track that user viewed this tip
    try {
      await progressAPI.trackProgress("tip_viewed", {
        tip_id: tip.tip_id,
        title: tip.title,
        category: tip.category,
      });
    } catch (err) {
      console.error("Failed to track tip view:", err);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "academic":
        return "bg-blue-500/20 text-blue-700";
      case "career":
        return "bg-green-500/20 text-green-700";
      case "mental-health":
        return "bg-pink-500/20 text-pink-700";
      case "motivation":
        return "bg-purple-500/20 text-purple-700";
      default:
        return "bg-gray-500/20 text-gray-700";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "academic":
        return <BookOpen className="w-4 h-4" />;
      case "career":
        return <TrendingUp className="w-4 h-4" />;
      case "mental-health":
        return <Heart className="w-4 h-4" />;
      case "motivation":
        return <Brain className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  if (loading && tips.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-[#16465B] animate-spin mx-auto mb-4" />
          <p className="text-xl text-[#16465B]">Loading tips...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#16465B] mb-2">
              Daily Tips & Motivation
            </h1>
            <p className="text-lg text-[#16465B]/70">
              Discover insights to guide your journey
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

        {/* Daily Tip of the Day */}
        {dailyTip && (
          <div className="backdrop-blur-md bg-gradient-to-r from-[#16465B] to-blue-600 rounded-2xl p-8 border border-white/30 shadow-xl mb-8 text-white">
            <div className="flex items-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6" />
              <h2 className="text-2xl font-bold">Tip of the Day</h2>
            </div>
            <h3 className="text-2xl font-bold mb-4">{dailyTip.title}</h3>
            <p className="text-lg leading-relaxed text-white/90 mb-4">
              {dailyTip.content}
            </p>
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 bg-white/20 rounded-full text-sm flex items-center space-x-1">
                {getCategoryIcon(dailyTip.category)}
                <span className="capitalize">{dailyTip.category}</span>
              </span>
            </div>
          </div>
        )}

        {/* Search and Filter Bar */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg mb-8">
          {/* Search */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#16465B]/60" />
              <input
                type="text"
                placeholder="Search tips..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="w-full pl-10 pr-4 py-3 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16465B]/50 text-[#16465B] placeholder-[#16465B]/60"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-6 py-3 bg-[#16465B] text-white rounded-xl hover:bg-[#16465B]/90 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
            <button
              onClick={loadTips}
              className="px-6 py-3 bg-white/30 text-[#16465B] rounded-xl hover:bg-white/40 transition-all duration-200 flex items-center justify-center space-x-2"
            >
              <RefreshCw className="w-5 h-5" />
              <span>Refresh</span>
            </button>
          </div>

          {/* Category Filters */}
          <div className="flex items-center space-x-2 mb-2">
            <Filter className="w-5 h-5 text-[#16465B]" />
            <span className="font-semibold text-[#16465B]">Filter by:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 ${
                  selectedCategory === category.id
                    ? "bg-[#16465B] text-white shadow-lg"
                    : "bg-white/30 text-[#16465B] hover:bg-white/40"
                }`}
              >
                {category.icon}
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-8">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Tips Grid */}
        {loading && tips.length > 0 ? (
          <div className="text-center py-8">
            <Loader className="w-8 h-8 text-[#16465B] animate-spin mx-auto" />
          </div>
        ) : filteredTips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTips.map((tip) => (
              <div
                key={tip.id}
                onClick={() => handleTipView(tip)}
                className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 ${getCategoryColor(
                      tip.category
                    )}`}
                  >
                    {getCategoryIcon(tip.category)}
                    <span className="capitalize">{tip.category}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#16465B] mb-3">
                  {tip.title}
                </h3>
                <p className="text-[#16465B]/80 leading-relaxed line-clamp-4">
                  {tip.content}
                </p>

                {tip.tags && tip.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {tip.tags.slice(0, 3).map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-white/30 rounded-lg text-xs text-[#16465B]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-[#16465B]/40 mx-auto mb-4" />
            <p className="text-xl text-[#16465B]/60">
              {searchQuery || selectedCategory !== "all"
                ? "No tips found matching your criteria"
                : "No tips available yet"}
            </p>
            {(searchQuery || selectedCategory !== "all") && (
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-4 px-6 py-2 bg-[#16465B] text-white rounded-xl hover:bg-[#16465B]/90 transition-all duration-200"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tips;
