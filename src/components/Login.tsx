import { useState } from "react";
import { ArrowLeft, Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import { authAPI, userAPI } from "../services/api";

interface User {
  id: number;
  email: string;
  name: string;
}

interface LoginProps {
  onNavigate: (page: string) => void;
  onLoginSuccess?: (user: User) => void;
}

const Login = ({ onNavigate, onLoginSuccess }: LoginProps) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Login user
      await authAPI.login(formData.email, formData.password);

      // Fetch user data
      const userData = await userAPI.getMe();

      // Call success callback with user data
      if (onLoginSuccess) {
        onLoginSuccess(userData);
      }

      // Redirect to home
      onNavigate("home");
    } catch (error: any) {
      setIsLoading(false);
      const errorMessage = error.response?.data?.detail || "Invalid email or password";
      setErrors({ submit: errorMessage });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center space-x-2 text-[#16465B] hover:text-[#16465B]/80 transition-colors duration-200 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Home</span>
        </button>

        {/* Login Form */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-8 border border-white/30 shadow-xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#16465B] rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-[#16465B] mb-2">
              Welcome Back
            </h1>
            <p className="text-[#16465B]/70">
              Sign in to continue your educational journey
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-[#16465B] mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#16465B]/60 w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-[#16465B]/50 ${
                    errors.email
                      ? "border-red-500 bg-red-50"
                      : "border-[#16465B]/20 bg-white/50"
                  }`}
                  placeholder="Enter your email"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-[#16465B] mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#16465B]/60 w-5 h-5" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  className={`w-full pl-10 pr-12 py-3 rounded-xl border transition-all focus:outline-none focus:ring-2 focus:ring-[#16465B]/50 ${
                    errors.password
                      ? "border-red-500 bg-red-50"
                      : "border-[#16465B]/20 bg-white/50"
                  }`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#16465B]/60 hover:text-[#16465B] transition-colors duration-200"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[#16465B] border-[#16465B]/20 rounded focus:ring-[#16465B]/50"
                />
                <span className="ml-2 text-sm text-[#16465B]/80">
                  Remember me
                </span>
              </label>
              <button
                type="button"
                className="text-sm text-[#16465B] hover:text-[#16465B]/80 transition-colors duration-200"
              >
                Forgot password?
              </button>
            </div>

            {/* Error Message */}
            {errors.submit && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-600 text-sm">{errors.submit}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 ${
                isLoading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#16465B] hover:bg-[#16465B]/90 shadow-lg hover:shadow-xl transform hover:scale-105"
              }`}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-[#16465B]/80">
              Don't have an account?{" "}
              <button
                onClick={() => onNavigate("signup")}
                className="text-[#16465B] hover:text-[#16465B]/80 font-semibold transition-colors duration-200"
              >
                Sign up here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
