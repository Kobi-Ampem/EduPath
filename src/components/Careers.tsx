import { useState } from "react";
import {
  ArrowLeft,
  Search,
  Filter,
  MapPin,
  GraduationCap,
  TrendingUp,
  Users,
  DollarSign,
} from "lucide-react";
import Navbar from "./Navbar";

const Careers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Ghana-specific career data
  const careers = [
    {
      id: 1,
      title: "Software Developer",
      category: "Technology",
      description:
        "Develop applications and software solutions for local and international clients",
      salary: "₵3,000 - ₵8,000",
      location: "Accra, Kumasi, Tamale",
      education: "Computer Science, IT",
      growth: "High",
      icon: "💻",
    },
    {
      id: 2,
      title: "Agricultural Engineer",
      category: "Agriculture",
      description:
        "Design and implement farming technologies to improve crop yields",
      salary: "₵2,500 - ₵6,000",
      location: "Kumasi, Tamale, Cape Coast",
      education: "Agricultural Engineering",
      growth: "High",
      icon: "🌾",
    },
    {
      id: 3,
      title: "Petroleum Engineer",
      category: "Oil & Gas",
      description: "Work in Ghana's growing oil and gas sector",
      salary: "₵8,000 - ₵15,000",
      location: "Takoradi, Accra",
      education: "Petroleum Engineering",
      growth: "Very High",
      icon: "⛽",
    },
    {
      id: 4,
      title: "Banking Professional",
      category: "Finance",
      description:
        "Work in Ghana's robust banking and financial services sector",
      salary: "₵3,500 - ₵7,000",
      location: "Accra, Kumasi",
      education: "Finance, Economics, Business",
      growth: "Stable",
      icon: "🏦",
    },
    {
      id: 5,
      title: "Mining Engineer",
      category: "Mining",
      description: "Work in Ghana's gold and mineral mining industry",
      salary: "₵5,000 - ₵12,000",
      location: "Obuasi, Tarkwa, Accra",
      education: "Mining Engineering",
      growth: "High",
      icon: "⛏️",
    },
    {
      id: 6,
      title: "Healthcare Professional",
      category: "Healthcare",
      description:
        "Doctor, nurse, or medical specialist serving Ghana's population",
      salary: "₵4,000 - ₵10,000",
      location: "Accra, Kumasi, Tamale",
      education: "Medicine, Nursing",
      growth: "Very High",
      icon: "🏥",
    },
    {
      id: 7,
      title: "Teacher/Educator",
      category: "Education",
      description: "Shape the next generation through teaching and education",
      salary: "₵2,000 - ₵5,000",
      location: "Nationwide",
      education: "Education, Subject Specialization",
      growth: "Stable",
      icon: "📚",
    },
    {
      id: 8,
      title: "Tourism Manager",
      category: "Tourism",
      description:
        "Promote Ghana's rich culture and heritage to international visitors",
      salary: "₵2,500 - ₵6,000",
      location: "Accra, Cape Coast, Kumasi",
      education: "Tourism, Hospitality",
      growth: "Growing",
      icon: "🏛️",
    },
    {
      id: 9,
      title: "Renewable Energy Specialist",
      category: "Energy",
      description: "Work on solar, wind, and other renewable energy projects",
      salary: "₵3,500 - ₵8,000",
      location: "Accra, Kumasi, Tamale",
      education: "Engineering, Environmental Science",
      growth: "Very High",
      icon: "☀️",
    },
    {
      id: 10,
      title: "Telecommunications Engineer",
      category: "Technology",
      description:
        "Maintain and expand Ghana's telecommunications infrastructure",
      salary: "₵4,000 - ₵9,000",
      location: "Accra, Kumasi",
      education: "Telecommunications, Electrical Engineering",
      growth: "High",
      icon: "📡",
    },
    {
      id: 11,
      title: "Construction Manager",
      category: "Construction",
      description: "Oversee infrastructure and building projects across Ghana",
      salary: "₵3,000 - ₵7,000",
      location: "Accra, Kumasi, Tamale",
      education: "Civil Engineering, Construction",
      growth: "High",
      icon: "🏗️",
    },
    {
      id: 12,
      title: "Business Analyst",
      category: "Business",
      description:
        "Help companies make data-driven decisions and improve processes",
      salary: "₵3,500 - ₵8,000",
      location: "Accra, Kumasi",
      education: "Business, Economics, Data Science",
      growth: "High",
      icon: "📊",
    },
  ];

  const categories = [
    "all",
    "Technology",
    "Agriculture",
    "Oil & Gas",
    "Finance",
    "Mining",
    "Healthcare",
    "Education",
    "Tourism",
    "Energy",
    "Construction",
    "Business",
  ];

  const filteredCareers = careers.filter((career) => {
    const matchesSearch =
      career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      career.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || career.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60">
      <Navbar />
      {/* Header */}
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 mt-20">
            <h1 className="text-4xl md:text-6xl font-bold text-[#16465B] mb-6">
              Explore Careers in
              <span className="block bg-gradient-to-r from-[#16465B] to-blue-600 bg-clip-text text-transparent">
                Ghana
              </span>
            </h1>
            <p className="text-xl text-[#16465B]/80 max-w-3xl mx-auto">
              Discover exciting career opportunities across various sectors in
              Ghana's growing economy
            </p>
          </div>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#16465B]/60 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search careers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#16465B]/20 bg-white/50 text-[#16465B] placeholder-[#16465B]/60 focus:outline-none focus:ring-2 focus:ring-[#16465B]/50"
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#16465B]/60 w-5 h-5" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="pl-10 pr-8 py-3 rounded-xl border border-[#16465B]/20 bg-white/50 text-[#16465B] focus:outline-none focus:ring-2 focus:ring-[#16465B]/50 appearance-none"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category === "all" ? "All Categories" : category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Career Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCareers.map((career) => (
              <div
                key={career.id}
                className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{career.icon}</div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      career.growth === "Very High"
                        ? "bg-green-100 text-green-800"
                        : career.growth === "High"
                        ? "bg-blue-100 text-blue-800"
                        : career.growth === "Growing"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {career.growth} Growth
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#16465B] mb-2">
                  {career.title}
                </h3>
                <p className="text-[#16465B]/70 mb-4 text-sm">
                  {career.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-[#16465B]/80">
                    <DollarSign className="w-4 h-4 mr-2" />
                    <span className="font-semibold">{career.salary}</span>
                  </div>
                  <div className="flex items-center text-sm text-[#16465B]/80">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>{career.location}</span>
                  </div>
                  <div className="flex items-center text-sm text-[#16465B]/80">
                    <GraduationCap className="w-4 h-4 mr-2" />
                    <span>{career.education}</span>
                  </div>
                </div>

                <button className="w-full bg-[#16465B] text-white py-2 px-4 rounded-xl hover:bg-[#16465B]/90 transition-colors duration-200 font-semibold">
                  Learn More
                </button>
              </div>
            ))}
          </div>

          {filteredCareers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-[#16465B] mb-2">
                No careers found
              </h3>
              <p className="text-[#16465B]/70">
                Try adjusting your search or filter criteria
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Back to Home Button */}
      <div className="fixed bottom-8 left-8">
        <a
          href="/"
          className="flex items-center space-x-2 backdrop-blur-md bg-white/20 text-[#16465B] px-4 py-3 rounded-full border border-white/30 shadow-lg hover:bg-white/30 transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Home</span>
        </a>
      </div>
    </div>
  );
};

export default Careers;
