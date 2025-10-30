import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Send,
  Bot,
  User,
  MessageCircle,
  Lightbulb,
  BookOpen,
  Target,
  HelpCircle,
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  type?: "text" | "suggestion";
}

interface QuickAction {
  id: string;
  text: string;
  icon: React.ReactNode;
  action: string;
}

const Chat = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your EduPath AI assistant. I'm here to help you with career guidance, educational advice, and answer any questions about your future. How can I assist you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickActions: QuickAction[] = [
    {
      id: "career-advice",
      text: "Get career advice",
      icon: <Target className="w-5 h-5" />,
      action: "I need help choosing a career path. Can you guide me?",
    },
    {
      id: "subject-help",
      text: "Subject guidance",
      icon: <BookOpen className="w-5 h-5" />,
      action: "I need help with my studies and subject choices.",
    },
    {
      id: "quiz-results",
      text: "Quiz results help",
      icon: <MessageCircle className="w-5 h-5" />,
      action: "Can you explain my quiz results and recommendations?",
    },
    {
      id: "mental-health",
      text: "Mental health help",
      icon: <HelpCircle className="w-5 h-5" />,
      action: "I have questions about mental health.",
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    // Career-related responses
    if (
      message.includes("career") ||
      message.includes("job") ||
      message.includes("profession")
    ) {
      return "Great question! Career choice is one of the most important decisions you'll make. Based on your interests and skills, I'd recommend exploring careers that align with your strengths. Have you taken our assessment quiz? It can provide personalized career recommendations. You can also browse our careers page to see various opportunities available in Ghana.";
    }

    // Education-related responses
    if (
      message.includes("study") ||
      message.includes("subject") ||
      message.includes("school") ||
      message.includes("education")
    ) {
      return "Education is the foundation of your future success! For JHS students, I recommend focusing on core subjects like Mathematics, English, Integrated Science, and Social Studies. These subjects open doors to many career paths. If you're struggling with any subject, consider seeking help from teachers or forming study groups. What specific subject would you like help with?";
    }

    // Quiz-related responses
    if (
      message.includes("quiz") ||
      message.includes("assessment") ||
      message.includes("results")
    ) {
      return "Our assessment quiz is designed to help you discover careers that match your interests, skills, and personality. It asks 10 carefully crafted questions and provides personalized recommendations with match percentages. The results include salary ranges, required education, job locations in Ghana, and growth prospects. Would you like to take the quiz or need help understanding your results?";
    }

    // Technology-related responses
    if (
      message.includes("technology") ||
      message.includes("computer") ||
      message.includes("software") ||
      message.includes("programming")
    ) {
      return "Technology is a rapidly growing field in Ghana! Careers in tech include software development, data analysis, cybersecurity, and digital marketing. These careers often offer good salaries and remote work opportunities. To get started, consider learning programming languages like Python or JavaScript, and explore our technology careers section for more details.";
    }

    // Healthcare-related responses
    if (
      message.includes("health") ||
      message.includes("doctor") ||
      message.includes("nurse") ||
      message.includes("medical")
    ) {
      return "Healthcare is a noble and rewarding field! In Ghana, healthcare professionals are in high demand. Career options include becoming a doctor, nurse, pharmacist, or medical technician. These careers require strong science backgrounds and compassion for helping others. The field offers job security and the satisfaction of making a difference in people's lives.";
    }

    // General encouragement
    if (
      message.includes("help") ||
      message.includes("confused") ||
      message.includes("lost") ||
      message.includes("don't know")
    ) {
      return "It's completely normal to feel uncertain about your future at this stage! Many successful people didn't know exactly what they wanted to do at your age. The key is to explore your interests, try new things, and keep learning. Start by taking our assessment quiz, exploring different careers, and talking to people in fields that interest you. What specific area would you like to explore first?";
    }

    // Default response
    return "That's an interesting question! I'm here to help you navigate your educational and career journey. Whether you need advice on subjects, career choices, or general guidance, I'm ready to assist. You can also explore our careers page, take the assessment quiz, or ask me about specific topics. What would you like to know more about?";
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputText),
        sender: "bot",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (action: string) => {
    setInputText(action);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60">
      {/* Header */}
      <div className="bg-white/20 backdrop-blur-md border-b border-white/30 sticky top-0 z-10 pt-20">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-[#16465B] rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-[#E8E7E6]" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#16465B]">
                  EduPath AI Assistant
                </h1>
                <p className="text-sm text-[#16465B]/70">
                  Your career guidance companion
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate("home")}
              className="flex items-center space-x-2 text-[#16465B] hover:text-[#16465B]/80 transition-colors duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-[#16465B] mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 mr-2" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action.action)}
                className="flex items-center space-x-2 p-3 bg-white/30 rounded-xl hover:bg-white/50 transition-all duration-200 text-left"
              >
                {action.icon}
                <span className="text-sm font-medium text-[#16465B]">
                  {action.text}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 shadow-lg h-96 overflow-y-auto p-4 mb-6">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`flex items-start space-x-2 max-w-xs md:max-w-md ${
                    message.sender === "user"
                      ? "flex-row-reverse space-x-reverse"
                      : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.sender === "user" ? "bg-[#16465B]" : "bg-white/50"
                    }`}
                  >
                    {message.sender === "user" ? (
                      <User className="w-4 h-4 text-[#E8E7E6]" />
                    ) : (
                      <Bot className="w-4 h-4 text-[#16465B]" />
                    )}
                  </div>
                  <div
                    className={`rounded-2xl px-4 py-2 ${
                      message.sender === "user"
                        ? "bg-[#16465B] text-[#E8E7E6]"
                        : "bg-white/50 text-[#16465B]"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.text}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "user"
                          ? "text-[#E8E7E6]/70"
                          : "text-[#16465B]/70"
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2 max-w-xs md:max-w-md">
                  <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-[#16465B]" />
                  </div>
                  <div className="bg-white/50 text-[#16465B] rounded-2xl px-4 py-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-[#16465B]/60 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-[#16465B]/60 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-[#16465B]/60 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Message Input */}
        <div className="flex items-end space-x-3">
          <div className="flex-1 relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about careers, education, or your future..."
              className="w-full px-4 py-3 pr-12 bg-white/30 border border-white/40 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#16465B]/50 text-[#16465B] placeholder-[#16465B]/60"
              rows={3}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim() || isTyping}
              className={`absolute right-2 bottom-2 p-2 rounded-lg transition-all duration-200 ${
                !inputText.trim() || isTyping
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-[#16465B] text-[#E8E7E6] hover:bg-[#16465B]/90 shadow-lg hover:shadow-xl"
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-4 text-center">
          <p className="text-sm text-[#16465B]/60">
            💡 Tip: Try asking about specific careers, subjects, or take our
            assessment quiz for personalized recommendations!
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
