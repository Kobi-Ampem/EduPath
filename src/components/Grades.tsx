import { useState } from "react";
import {
  ArrowLeft,
  Upload,
  Plus,
  Trash2,
  Calculator,
  TrendingUp,
  BookOpen,
  Award,
} from "lucide-react";

const Grades = () => {
  const [inputMethod, setInputMethod] = useState<"manual" | "upload">("manual");
  const [grades, setGrades] = useState<
    Array<{ subject: string; grade: string; credits: number }>
  >([{ subject: "", grade: "", credits: 1 }]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);

  // Common JHS subjects in Ghana
  const commonSubjects = [
    "Mathematics",
    "English Language",
    "Integrated Science",
    "Social Studies",
    "Religious and Moral Education",
    "Creative Arts",
    "Physical Education",
    "French",
    "Ghanaian Language",
    "ICT",
    "Pre-Technical Skills",
  ];

  const gradeScale = {
    "A+": 4.0,
    A: 3.7,
    "A-": 3.3,
    "B+": 3.0,
    B: 2.7,
    "B-": 2.3,
    "C+": 2.0,
    C: 1.7,
    "C-": 1.3,
    "D+": 1.0,
    D: 0.7,
    F: 0.0,
  };

  const addSubject = () => {
    setGrades([...grades, { subject: "", grade: "", credits: 1 }]);
  };

  const removeSubject = (index: number) => {
    if (grades.length > 1) {
      setGrades(grades.filter((_, i) => i !== index));
    }
  };

  const updateGrade = (
    index: number,
    field: string,
    value: string | number
  ) => {
    const updatedGrades = grades.map((grade, i) =>
      i === index ? { ...grade, [field]: value } : grade
    );
    setGrades(updatedGrades);
  };

  const calculateGPA = () => {
    const validGrades = grades.filter((g) => g.subject && g.grade);
    if (validGrades.length === 0) return null;

    let totalPoints = 0;
    let totalCredits = 0;

    validGrades.forEach((grade) => {
      const points = gradeScale[grade.grade as keyof typeof gradeScale] || 0;
      totalPoints += points * grade.credits;
      totalCredits += grade.credits;
    });

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 0;
  };

  const analyzeGrades = () => {
    const gpa = calculateGPA();
    if (!gpa) return;

    const validGrades = grades.filter((g) => g.subject && g.grade);
    const gradeCounts = validGrades.reduce((acc, grade) => {
      acc[grade.grade] = (acc[grade.grade] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const bestSubject = validGrades.reduce((best, current) => {
      const currentPoints =
        gradeScale[current.grade as keyof typeof gradeScale] || 0;
      const bestPoints = gradeScale[best.grade as keyof typeof gradeScale] || 0;
      return currentPoints > bestPoints ? current : best;
    }, validGrades[0]);

    const worstSubject = validGrades.reduce((worst, current) => {
      const currentPoints =
        gradeScale[current.grade as keyof typeof gradeScale] || 0;
      const worstPoints =
        gradeScale[worst.grade as keyof typeof gradeScale] || 0;
      return currentPoints < worstPoints ? current : worst;
    }, validGrades[0]);

    setAnalysis({
      gpa: parseFloat(gpa),
      totalSubjects: validGrades.length,
      gradeDistribution: gradeCounts,
      bestSubject,
      worstSubject,
      recommendation: getRecommendation(parseFloat(gpa)),
    });
  };

  const getRecommendation = (gpa: number) => {
    if (gpa >= 3.5)
      return "Excellent performance! You're on track for top universities and competitive programs.";
    if (gpa >= 3.0)
      return "Good performance! Consider focusing on your weaker subjects to improve further.";
    if (gpa >= 2.5)
      return "Average performance. Identify areas for improvement and seek additional support.";
    return "Below average performance. Consider seeking academic support and focusing on fundamental concepts.";
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      // Here you would typically parse the file and extract grades
      // For now, we'll just show a success message
      alert(
        "File uploaded successfully! Please manually input your grades for now."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60">
      {/* Header */}
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-[#16465B] mb-6">
              Track Your
              <span className="block bg-gradient-to-r from-[#16465B] to-blue-600 bg-clip-text text-transparent">
                Academic Progress
              </span>
            </h1>
            <p className="text-xl text-[#16465B]/80 max-w-3xl mx-auto">
              Upload your report card or manually input your grades to get
              personalized insights and recommendations
            </p>
          </div>

          {/* Input Method Selection */}
          <div className="max-w-4xl mx-auto mb-8">
            <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setInputMethod("manual")}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-xl transition-all duration-200 ${
                    inputMethod === "manual"
                      ? "bg-[#16465B] text-white shadow-lg"
                      : "bg-white/50 text-[#16465B] hover:bg-white/70"
                  }`}
                >
                  <BookOpen className="w-5 h-5" />
                  <span className="font-semibold">Manual Input</span>
                </button>
                <button
                  onClick={() => setInputMethod("upload")}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-6 rounded-xl transition-all duration-200 ${
                    inputMethod === "upload"
                      ? "bg-[#16465B] text-white shadow-lg"
                      : "bg-white/50 text-[#16465B] hover:bg-white/70"
                  }`}
                >
                  <Upload className="w-5 h-5" />
                  <span className="font-semibold">Upload File</span>
                </button>
              </div>
            </div>
          </div>

          {/* Manual Input Form */}
          {inputMethod === "manual" && (
            <div className="max-w-4xl mx-auto mb-8">
              <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
                <h3 className="text-xl font-bold text-[#16465B] mb-6">
                  Enter Your Grades
                </h3>

                {grades.map((grade, index) => (
                  <div
                    key={index}
                    className="flex flex-col sm:flex-row gap-4 mb-4 p-4 bg-white/30 rounded-xl"
                  >
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-[#16465B] mb-2">
                        Subject
                      </label>
                      <select
                        value={grade.subject}
                        onChange={(e) =>
                          updateGrade(index, "subject", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#16465B]/20 bg-white/50 text-[#16465B] focus:outline-none focus:ring-2 focus:ring-[#16465B]/50"
                      >
                        <option value="">Select Subject</option>
                        {commonSubjects.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:w-32">
                      <label className="block text-sm font-medium text-[#16465B] mb-2">
                        Grade
                      </label>
                      <select
                        value={grade.grade}
                        onChange={(e) =>
                          updateGrade(index, "grade", e.target.value)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#16465B]/20 bg-white/50 text-[#16465B] focus:outline-none focus:ring-2 focus:ring-[#16465B]/50"
                      >
                        <option value="">Select Grade</option>
                        {Object.keys(gradeScale).map((grade) => (
                          <option key={grade} value={grade}>
                            {grade}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:w-24">
                      <label className="block text-sm font-medium text-[#16465B] mb-2">
                        Credits
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="4"
                        value={grade.credits}
                        onChange={(e) =>
                          updateGrade(
                            index,
                            "credits",
                            parseInt(e.target.value) || 1
                          )
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#16465B]/20 bg-white/50 text-[#16465B] focus:outline-none focus:ring-2 focus:ring-[#16465B]/50"
                      />
                    </div>

                    <div className="flex items-end">
                      <button
                        onClick={() => removeSubject(index)}
                        className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition-colors duration-200"
                        disabled={grades.length === 1}
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-between items-center">
                  <button
                    onClick={addSubject}
                    className="flex items-center space-x-2 px-4 py-2 text-[#16465B] hover:bg-white/50 rounded-lg transition-colors duration-200"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Add Subject</span>
                  </button>

                  <button
                    onClick={analyzeGrades}
                    className="flex items-center space-x-2 bg-[#16465B] text-white px-6 py-2 rounded-lg hover:bg-[#16465B]/90 transition-colors duration-200"
                  >
                    <Calculator className="w-5 h-5" />
                    <span>Calculate GPA</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* File Upload */}
          {inputMethod === "upload" && (
            <div className="max-w-4xl mx-auto mb-8">
              <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
                <h3 className="text-xl font-bold text-[#16465B] mb-6">
                  Upload Your Report Card
                </h3>

                <div className="border-2 border-dashed border-[#16465B]/30 rounded-xl p-8 text-center">
                  <Upload className="w-12 h-12 text-[#16465B]/60 mx-auto mb-4" />
                  <p className="text-[#16465B]/80 mb-4">
                    Upload your report card (PDF, JPG, PNG)
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-flex items-center space-x-2 bg-[#16465B] text-white px-6 py-3 rounded-lg hover:bg-[#16465B]/90 transition-colors duration-200 cursor-pointer"
                  >
                    <Upload className="w-5 h-5" />
                    <span>Choose File</span>
                  </label>

                  {uploadedFile && (
                    <p className="mt-4 text-green-600 font-medium">
                      ✓ {uploadedFile.name} uploaded successfully
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Analysis Results */}
          {analysis && (
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* GPA Card */}
                <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
                  <div className="flex items-center space-x-3 mb-4">
                    <Award className="w-8 h-8 text-[#16465B]" />
                    <h3 className="text-xl font-bold text-[#16465B]">GPA</h3>
                  </div>
                  <div className="text-4xl font-bold text-[#16465B] mb-2">
                    {analysis.gpa}
                  </div>
                  <p className="text-[#16465B]/70">
                    Based on {analysis.totalSubjects} subjects
                  </p>
                </div>

                {/* Best Subject */}
                <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
                  <div className="flex items-center space-x-3 mb-4">
                    <TrendingUp className="w-8 h-8 text-green-600" />
                    <h3 className="text-xl font-bold text-[#16465B]">
                      Best Subject
                    </h3>
                  </div>
                  <div className="text-2xl font-bold text-[#16465B] mb-1">
                    {analysis.bestSubject.subject}
                  </div>
                  <div className="text-lg text-green-600 font-semibold">
                    Grade: {analysis.bestSubject.grade}
                  </div>
                </div>

                {/* Worst Subject */}
                <div className="backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
                  <div className="flex items-center space-x-3 mb-4">
                    <BookOpen className="w-8 h-8 text-orange-600" />
                    <h3 className="text-xl font-bold text-[#16465B]">
                      Needs Improvement
                    </h3>
                  </div>
                  <div className="text-2xl font-bold text-[#16465B] mb-1">
                    {analysis.worstSubject.subject}
                  </div>
                  <div className="text-lg text-orange-600 font-semibold">
                    Grade: {analysis.worstSubject.grade}
                  </div>
                </div>
              </div>

              {/* Recommendation */}
              <div className="mt-6 backdrop-blur-md bg-white/20 rounded-2xl p-6 border border-white/30 shadow-lg">
                <h3 className="text-xl font-bold text-[#16465B] mb-4">
                  Recommendation
                </h3>
                <p className="text-[#16465B]/80 leading-relaxed">
                  {analysis.recommendation}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Back to Home Button */}
      <div className="fixed bottom-8 left-8">
        <button
          onClick={() => window.history.back()}
          className="flex items-center space-x-2 backdrop-blur-md bg-white/20 text-[#16465B] px-4 py-3 rounded-full border border-white/30 shadow-lg hover:bg-white/30 transition-all duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back</span>
        </button>
      </div>
    </div>
  );
};

export default Grades;
