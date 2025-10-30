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
  Loader,
} from "lucide-react";
import { chatAPI, progressAPI } from "../services/api";

interface Message {
  id: string | number;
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
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load chat history on mount
  useEffect(() => {
    const loadHistory = async () => {
      try {
        setLoading(true);
        const history = await chatAPI.getHistory();

        // Convert backend format to frontend format
        const formattedMessages: Message[] = history.map((msg: any) => ({
          id: msg.id,
          text: msg.message,
          sender: msg.sender as "user" | "bot",
          timestamp: new Date(msg.created_at),
        }));

        setMessages(formattedMessages);

        // Add welcome message if no history
        if (formattedMessages.length === 0) {
          setMessages([
            {
              id: "welcome",
              text: "Hello! I'm your EduPath AI assistant powered by Gemini 2.0 Flash. I'm here to help you with career guidance, educational advice, and answer any questions about your future. How can I assist you today?",
              sender: "bot",
              timestamp: new Date(),
            },
          ]);
        }
      } catch (err: any) {
        console.error("Failed to load chat history:", err);
        // Show welcome message anyway
        setMessages([
          {
            id: "welcome",
            text: "Hello! I'm your EduPath AI assistant powered by Gemini 2.0 Flash. I'm here to help you with career guidance, educational advice, and answer any questions about your future. How can I assist you today?",
            sender: "bot",
            timestamp: new Date(),
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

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
  }, [messages, streamingMessage]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const messageText = inputText;
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text: messageText,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);
    setStreamingMessage("");

    // Track full message outside of state to avoid closure issues
    let fullMessage = "";

    // Use streaming API
    chatAPI.sendMessageStream(
      messageText,
      (chunk) => {
        // Append chunk to full message
        fullMessage += chunk;
        setStreamingMessage(fullMessage);
      },
      async (messageId) => {
        // Streaming complete, add full message
        const botMessage: Message = {
          id: messageId,
          text: fullMessage,
          sender: "bot",
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
        setStreamingMessage("");
        setIsTyping(false);

        // Track chat session
        try {
          await progressAPI.trackProgress("chat_session", {
            message_count: messages.length + 2, // +2 for user message and bot response
            user_message: messageText.substring(0, 100), // First 100 chars
          });
        } catch (progressErr) {
          console.error("Failed to track chat progress:", progressErr);
        }
      },
      (error) => {
        // Error occurred
        console.error("Streaming error:", error);
        setIsTyping(false);
        setStreamingMessage("");
        setError("Failed to get response. Please try again.");
        setTimeout(() => setError(null), 3000);
      }
    );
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#E8E7E6] via-[#E8E7E6]/80 to-[#E8E7E6]/60 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-[#16465B] animate-spin mx-auto mb-4" />
          <p className="text-xl text-[#16465B]">Loading chat...</p>
        </div>
      </div>
    );
  }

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
                  Powered by Gemini 2.0 Flash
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

      {/* Error Message */}
      {error && (
        <div className="max-w-4xl mx-auto px-4 py-2">
          <div className="bg-red-50 border border-red-200 rounded-xl p-3">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        </div>
      )}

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

            {/* Streaming Message */}
            {streamingMessage && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2 max-w-xs md:max-w-md">
                  <div className="w-8 h-8 rounded-full bg-white/50 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-[#16465B]" />
                  </div>
                  <div className="bg-white/50 text-[#16465B] rounded-2xl px-4 py-2">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {streamingMessage}
                      <span className="inline-block w-2 h-4 bg-[#16465B] ml-1 animate-pulse"></span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Typing Indicator */}
            {isTyping && !streamingMessage && (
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
