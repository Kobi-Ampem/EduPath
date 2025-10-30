import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Navbar from "./components/Navbar";
import Careers from "./components/Careers";
import Grades from "./components/Grades";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Quiz from "./components/Quiz";
import Chat from "./components/Chat";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "careers":
        return <Careers />;
      case "grades":
        return <Grades />;
      case "quiz":
        return <Quiz onNavigate={setCurrentPage} />;
      case "chat":
        return <Chat onNavigate={setCurrentPage} />;
      case "login":
        return <Login onNavigate={setCurrentPage} />;
      case "signup":
        return <SignUp onNavigate={setCurrentPage} />;
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60">
            <Navbar onNavigate={setCurrentPage} />

            {/* Hero Section */}
            <main className="pt-16">
              <section
                id="home"
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
              >
                {/* Background Elements */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#E8E7E6]/50 via-[#E8E7E6]/30 to-[#E8E7E6]/20"></div>
                <div className="absolute top-20 left-10 w-72 h-72 bg-[#16465B]/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#16465B]/10 rounded-full blur-3xl"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-[#16465B]/5 to-[#16465B]/5 rounded-full blur-3xl"></div>

                {/* Hero Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                  <div className="max-w-4xl mx-auto">
                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-7xl font-bold text-[#16465B] mb-6 leading-tight">
                      Define Your Path
                      <span className="block bg-gradient-to-r from-[#16465B] to-blue-600 bg-clip-text text-transparent">
                        Discover Your Future
                      </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl text-[#16465B]/80 mb-8 leading-relaxed max-w-3xl mx-auto">
                      EduPath AI helps JHS students uncover their strengths,
                      understand their interests, and find the right career path
                      powered by data, grades, and smart guidance.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                      <button
                        onClick={() => setCurrentPage("quiz")}
                        className="group bg-[#16465B] text-[#E8E7E6] px-8 py-4 rounded-full text-lg font-semibold hover:bg-[#16465B]/90 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
                      >
                        Take Assessment Quiz
                        <ChevronDown className="inline-block ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
                      </button>
                      <button
                        onClick={() => setCurrentPage("careers")}
                        className="group backdrop-blur-md bg-[#E8E7E6]/30 text-[#16465B] px-8 py-4 rounded-full text-lg font-semibold border border-[#E8E7E6]/40 hover:bg-[#E8E7E6]/40 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        Explore Careers
                      </button>
                    </div>
                  </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                  <div className="w-6 h-10 border-2 border-[#16465B]/50 rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-[#16465B] rounded-full mt-2 animate-pulse"></div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        );
    }
  };

  return renderPage();
};

export default App;
