import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Quiz from "./components/Quiz";
import Chat from "./components/Chat";
import Dashboard from "./components/Dashboard";
import Tips from "./components/Tips";
import Profile from "./components/Profile";
import QuizHistory from "./components/QuizHistory";
import logo from "./assets/logo.png";

interface User {
  id: number;
  email: string;
  name: string;
}

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('access_token');

    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Failed to parse stored user');
        localStorage.removeItem('user');
        localStorage.removeItem('access_token');
      }
    }
    setIsLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('access_token');
    setUser(null);
    setCurrentPage("home");
  };

  const handleLoginSuccess = (userData: User) => {
    setUser(userData);
    setCurrentPage("dashboard");
  };

  const handleUserUpdate = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const renderPage = () => {
    // Redirect to login if trying to access protected pages
    const protectedPages = ["quiz", "chat", "dashboard", "tips", "profile", "quiz-history"];
    if (!user && protectedPages.includes(currentPage)) {
      return <Login onNavigate={setCurrentPage} onLoginSuccess={handleLoginSuccess} />;
    }

    switch (currentPage) {
      case "quiz":
        return <Quiz onNavigate={setCurrentPage} />;
      case "chat":
        return <Chat onNavigate={setCurrentPage} />;
      case "dashboard":
        return user ? <Dashboard onNavigate={setCurrentPage} user={user} /> : null;
      case "tips":
        return <Tips onNavigate={setCurrentPage} />;
      case "profile":
        return user ? <Profile onNavigate={setCurrentPage} user={user} onUserUpdate={handleUserUpdate} /> : null;
      case "quiz-history":
        return <QuizHistory onNavigate={setCurrentPage} />;
      case "login":
        return <Login onNavigate={setCurrentPage} onLoginSuccess={handleLoginSuccess} />;
      case "signup":
        return <SignUp onNavigate={setCurrentPage} onLoginSuccess={handleLoginSuccess} />;
      default:
        return (
          <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60">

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

                {/* Top Left Logo */}
                <div className="absolute top-8 left-8 z-20 flex items-center space-x-3">
                  <img
                    src={logo}
                    alt="EduPath AI Logo"
                    width={40}
                    height={40}
                    className="transition-transform duration-300 hover:scale-110"
                  />
                  <span className="text-[#16465B] font-semibold text-xl">
                    EduPath AI
                  </span>
                </div>

                {/* Top Right Login/Signup Buttons */}
                <div className="absolute top-8 right-8 z-20 flex items-center space-x-4">
                  {user ? (
                    <>
                      <button
                        onClick={() => setCurrentPage("dashboard")}
                        className="px-6 py-2 text-[#16465B]/90 hover:text-[#16465B] transition-colors duration-200 font-medium"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={handleLogout}
                        className="px-6 py-2 bg-[#16465B] hover:bg-[#16465B]/90 text-[#E8E7E6] rounded-full transition-all duration-200 font-medium"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setCurrentPage("login")}
                        className="px-6 py-2 text-[#16465B]/90 hover:text-[#16465B] transition-colors duration-200 font-medium"
                      >
                        Sign In
                      </button>
                      <button
                        onClick={() => setCurrentPage("signup")}
                        className="px-6 py-2 bg-[#16465B] hover:bg-[#16465B]/90 text-[#E8E7E6] rounded-full transition-all duration-200 font-medium"
                      >
                        Get Started
                      </button>
                    </>
                  )}
                </div>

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
                        onClick={() => setCurrentPage("chat")}
                        className="group backdrop-blur-md bg-[#E8E7E6]/30 text-[#16465B] px-8 py-4 rounded-full text-lg font-semibold border border-[#E8E7E6]/40 hover:bg-[#E8E7E6]/40 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        Chat with AI Guide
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
