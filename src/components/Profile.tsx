import { useState, useEffect } from "react";
import {
  ArrowLeft,
  User as UserIcon,
  Mail,
  Edit2,
  Save,
  X,
  Loader,
  Shield,
  Award,
  Calendar,
  CheckCircle,
  Download,
  FileJson,
  FileText,
} from "lucide-react";
import { userAPI, authAPI, exportAPI } from "../services/api";

interface User {
  id: number;
  email: string;
  name: string;
  is_active?: boolean;
  created_at?: string;
}

interface ProfileProps {
  onNavigate: (page: string) => void;
  user: User;
  onUserUpdate: (user: User) => void;
}

const Profile = ({ onNavigate, user, onUserUpdate }: ProfileProps) => {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      setError("Name cannot be empty");
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const updatedUser = await userAPI.updateMe({
        name: formData.name,
        email: formData.email,
      });

      onUserUpdate(updatedUser);
      setSuccess("Profile updated successfully!");
      setEditing(false);

      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
    });
    setEditing(false);
    setError(null);
  };

  const handleExportJSON = async () => {
    try {
      setExporting(true);
      setError(null);

      const data = await exportAPI.exportAllData();
      const filename = `edupath-data-${user.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;

      exportAPI.downloadJSON(data, filename);
      setSuccess("Data exported successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to export data");
    } finally {
      setExporting(false);
    }
  };

  const handleExportQuizCSV = async () => {
    try {
      setExporting(true);
      setError(null);

      const data = await exportAPI.exportAllData();
      const filename = `edupath-quiz-results-${user.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.csv`;

      const headers = ['id', 'recommendation', 'confidence_score', 'similarity_score', 'ai_confidence', 'created_at'];
      exportAPI.downloadCSV(data.quizResults, filename, headers);

      setSuccess("Quiz results exported successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to export quiz results");
    } finally {
      setExporting(false);
    }
  };

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return "Not available";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#16465B] mb-2">
              My Profile
            </h1>
            <p className="text-lg text-[#16465B]/70">
              Manage your account settings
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

        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6 flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-green-600">{success}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Profile Card */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl border border-white/30 shadow-xl overflow-hidden mb-6">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-[#16465B] to-blue-600 p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <UserIcon className="w-10 h-10 text-white" />
                </div>
                <div className="text-white">
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  <p className="text-white/80">{user.email}</p>
                </div>
              </div>
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-all duration-200"
                >
                  <Edit2 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>

          {/* Profile Information */}
          <div className="p-8">
            {editing ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-[#16465B] mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#16465B]/60" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16465B]/50 text-[#16465B]"
                      placeholder="Enter your name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#16465B] mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#16465B]/60" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full pl-10 pr-4 py-3 bg-white/30 border border-white/40 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#16465B]/50 text-[#16465B]"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={handleSave}
                    disabled={loading}
                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-[#16465B] text-white rounded-xl hover:bg-[#16465B]/90 transition-all duration-200 ${
                      loading ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    {loading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleCancel}
                    disabled={loading}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-white/30 text-[#16465B] rounded-xl hover:bg-white/40 transition-all duration-200"
                  >
                    <X className="w-5 h-5" />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-white/30 rounded-xl">
                  <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-[#16465B]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#16465B]/60 font-medium">
                      Full Name
                    </p>
                    <p className="text-lg font-semibold text-[#16465B]">
                      {user.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-4 bg-white/30 rounded-xl">
                  <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-[#16465B]" />
                  </div>
                  <div>
                    <p className="text-sm text-[#16465B]/60 font-medium">
                      Email Address
                    </p>
                    <p className="text-lg font-semibold text-[#16465B]">
                      {user.email}
                    </p>
                  </div>
                </div>

                {user.created_at && (
                  <div className="flex items-center space-x-4 p-4 bg-white/30 rounded-xl">
                    <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-[#16465B]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#16465B]/60 font-medium">
                        Member Since
                      </p>
                      <p className="text-lg font-semibold text-[#16465B]">
                        {formatDate(user.created_at)}
                      </p>
                    </div>
                  </div>
                )}

                {user.is_active !== undefined && (
                  <div className="flex items-center space-x-4 p-4 bg-white/30 rounded-xl">
                    <div className="w-12 h-12 bg-[#16465B]/10 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-[#16465B]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#16465B]/60 font-medium">
                        Account Status
                      </p>
                      <p className="text-lg font-semibold text-[#16465B]">
                        {user.is_active ? "Active" : "Inactive"}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Account Actions */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg mb-6">
          <h3 className="text-xl font-bold text-[#16465B] mb-4 flex items-center">
            <Award className="w-5 h-5 mr-2" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => onNavigate("quiz-history")}
              className="p-4 bg-white/30 rounded-xl hover:bg-white/40 transition-all duration-200 text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-[#16465B]">Quiz History</h4>
                  <p className="text-sm text-[#16465B]/70 mt-1">
                    View your assessment results
                  </p>
                </div>
                <ArrowLeft className="w-5 h-5 text-[#16465B] transform rotate-180 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => onNavigate("dashboard")}
              className="p-4 bg-white/30 rounded-xl hover:bg-white/40 transition-all duration-200 text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-[#16465B]">Dashboard</h4>
                  <p className="text-sm text-[#16465B]/70 mt-1">
                    View your progress overview
                  </p>
                </div>
                <ArrowLeft className="w-5 h-5 text-[#16465B] transform rotate-180 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => onNavigate("chat")}
              className="p-4 bg-white/30 rounded-xl hover:bg-white/40 transition-all duration-200 text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-[#16465B]">AI Chat</h4>
                  <p className="text-sm text-[#16465B]/70 mt-1">
                    Get personalized guidance
                  </p>
                </div>
                <ArrowLeft className="w-5 h-5 text-[#16465B] transform rotate-180 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            <button
              onClick={() => onNavigate("tips")}
              className="p-4 bg-white/30 rounded-xl hover:bg-white/40 transition-all duration-200 text-left group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-[#16465B]">Daily Tips</h4>
                  <p className="text-sm text-[#16465B]/70 mt-1">
                    Motivational content
                  </p>
                </div>
                <ArrowLeft className="w-5 h-5 text-[#16465B] transform rotate-180 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>

        {/* Data Export Section */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
          <h3 className="text-xl font-bold text-[#16465B] mb-2 flex items-center">
            <Download className="w-5 h-5 mr-2" />
            Export Your Data
          </h3>
          <p className="text-sm text-[#16465B]/70 mb-4">
            Download all your EduPath AI data including quiz results, chat history, and progress tracking.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={handleExportJSON}
              disabled={exporting}
              className={`p-4 bg-gradient-to-r from-[#16465B] to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 ${
                exporting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <div className="flex items-center space-x-3">
                {exporting ? (
                  <Loader className="w-6 h-6 animate-spin" />
                ) : (
                  <FileJson className="w-6 h-6" />
                )}
                <div className="text-left">
                  <h4 className="font-semibold">Complete Data (JSON)</h4>
                  <p className="text-sm text-white/80">
                    All data in structured format
                  </p>
                </div>
              </div>
            </button>

            <button
              onClick={handleExportQuizCSV}
              disabled={exporting}
              className={`p-4 bg-white/30 text-[#16465B] rounded-xl hover:bg-white/40 transition-all duration-200 ${
                exporting ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <div className="flex items-center space-x-3">
                {exporting ? (
                  <Loader className="w-6 h-6 animate-spin" />
                ) : (
                  <FileText className="w-6 h-6" />
                )}
                <div className="text-left">
                  <h4 className="font-semibold">Quiz Results (CSV)</h4>
                  <p className="text-sm text-[#16465B]/70">
                    Spreadsheet format for analysis
                  </p>
                </div>
              </div>
            </button>
          </div>

          <div className="mt-4 p-4 bg-blue-50/50 rounded-xl border border-blue-200/30">
            <p className="text-sm text-[#16465B]/80">
              <strong>Privacy Note:</strong> Your data is exported directly to your device.
              No data is sent to external servers during export.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
