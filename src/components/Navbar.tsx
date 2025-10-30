"use client";

import { useState } from "react";
import logo from "../assets/logo.png";
import { LogOut, User as UserIcon } from "lucide-react";

interface User {
  id: number;
  email: string;
  name: string;
}

interface NavbarProps {
  onNavigate?: (page: string) => void;
  user?: User | null;
  onLogout?: () => void;
}

export default function Navbar({ onNavigate, user, onLogout }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="backdrop-blur-md bg-[#E8E7E6]/20 border border-[#16465B]/30 rounded-2xl px-6 py-4 shadow-lg">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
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

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => onNavigate?.("home")}
                className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group"
              >
                <span className="relative z-10">Home</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
              </button>
              {user && (
                <button
                  onClick={() => onNavigate?.("dashboard")}
                  className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group"
                >
                  <span className="relative z-10">Dashboard</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
                </button>
              )}
              <button
                onClick={() => onNavigate?.("quiz")}
                className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group"
              >
                <span className="relative z-10">Quiz</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => onNavigate?.("chat")}
                className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group"
              >
                <span className="relative z-10">Chat</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
              </button>
              <button
                onClick={() => onNavigate?.("tips")}
                className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group"
              >
                <span className="relative z-10">Tips</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
              </button>
            </div>

            {/* CTA Button / User Profile */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center space-x-2 px-4 py-2 bg-[#16465B]/10 hover:bg-[#16465B]/20 rounded-full transition-all duration-200"
                  >
                    <div className="w-8 h-8 bg-[#16465B] rounded-full flex items-center justify-center">
                      <UserIcon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[#16465B] font-medium">{user.name}</span>
                  </button>

                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-52 backdrop-blur-md bg-white/90 rounded-xl shadow-xl border border-[#16465B]/20 py-2 z-50">
                      <div className="px-4 py-2 border-b border-[#16465B]/10">
                        <p className="text-sm font-medium text-[#16465B]">{user.name}</p>
                        <p className="text-xs text-[#16465B]/60">{user.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onNavigate?.("profile");
                        }}
                        className="w-full px-4 py-2 text-left text-[#16465B] hover:bg-[#16465B]/10 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <UserIcon className="w-4 h-4" />
                        <span>My Profile</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onNavigate?.("quiz-history");
                        }}
                        className="w-full px-4 py-2 text-left text-[#16465B] hover:bg-[#16465B]/10 transition-colors duration-200 flex items-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <span>Quiz History</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          onLogout?.();
                        }}
                        className="w-full px-4 py-2 text-left text-[#16465B] hover:bg-[#16465B]/10 transition-colors duration-200 flex items-center space-x-2 border-t border-[#16465B]/10"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <button
                    onClick={() => onNavigate?.("login")}
                    className="px-6 py-2 text-[#16465B]/90 hover:text-[#16465B] transition-colors duration-200"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => onNavigate?.("signup")}
                    className="px-6 py-2 bg-[#16465B] hover:bg-[#16465B]/90 text-[#E8E7E6] rounded-full transition-all duration-200"
                  >
                    Get Started
                  </button>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-[#16465B]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-[#16465B]/20">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => {
                    onNavigate?.("home");
                    setIsMenuOpen(false);
                  }}
                  className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group py-1 text-left"
                >
                  <span className="relative z-10">Home</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
                </button>
                {user && (
                  <button
                    onClick={() => {
                      onNavigate?.("dashboard");
                      setIsMenuOpen(false);
                    }}
                    className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group py-1 text-left"
                  >
                    <span className="relative z-10">Dashboard</span>
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
                  </button>
                )}
                <button
                  onClick={() => {
                    onNavigate?.("quiz");
                    setIsMenuOpen(false);
                  }}
                  className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group py-1 text-left"
                >
                  <span className="relative z-10">Quiz</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button
                  onClick={() => {
                    onNavigate?.("chat");
                    setIsMenuOpen(false);
                  }}
                  className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group py-1 text-left"
                >
                  <span className="relative z-10">Chat</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
                </button>
                <button
                  onClick={() => {
                    onNavigate?.("tips");
                    setIsMenuOpen(false);
                  }}
                  className="relative text-[#16465B]/90 hover:text-[#16465B] transition-all duration-300 group py-1 text-left"
                >
                  <span className="relative z-10">Tips</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#16465B] transition-all duration-300 group-hover:w-full"></span>
                </button>
                <div className="flex flex-col space-y-2 pt-4 border-t border-[#16465B]/20">
                  {user ? (
                    <>
                      <div className="px-4 py-2">
                        <p className="text-sm font-medium text-[#16465B]">{user.name}</p>
                        <p className="text-xs text-[#16465B]/60">{user.email}</p>
                      </div>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          onNavigate?.("profile");
                        }}
                        className="flex items-center space-x-2 px-4 py-2 text-[#16465B] hover:bg-[#16465B]/10 rounded-lg transition-all duration-200"
                      >
                        <UserIcon className="w-4 h-4" />
                        <span>My Profile</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          onNavigate?.("quiz-history");
                        }}
                        className="flex items-center space-x-2 px-4 py-2 text-[#16465B] hover:bg-[#16465B]/10 rounded-lg transition-all duration-200"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        <span>Quiz History</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsMenuOpen(false);
                          onLogout?.();
                        }}
                        className="flex items-center space-x-2 px-4 py-2 text-[#16465B] hover:bg-[#16465B]/10 rounded-lg transition-all duration-200 border-t border-[#16465B]/10 pt-4"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => {
                          onNavigate?.("login");
                          setIsMenuOpen(false);
                        }}
                        className="px-4 py-2 text-[#16465B]/90 hover:text-[#16465B] transition-colors duration-200 text-left"
                      >
                        Sign In
                      </button>
                      <button
                        onClick={() => {
                          onNavigate?.("signup");
                          setIsMenuOpen(false);
                        }}
                        className="px-4 py-2 bg-[#16465B] hover:bg-[#16465B]/90 text-[#E8E7E6] rounded-full transition-all duration-200"
                      >
                        Get Started
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
