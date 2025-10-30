import axios from 'axios';

// API Base URL - update this based on your backend URL
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  signup: async (data: { email: string; name: string; password: string }) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  login: async (email: string, password: string) => {
    // OAuth2 format requires form data
    const formData = new URLSearchParams();
    formData.append('username', email); // OAuth2 uses 'username' field
    formData.append('password', password);

    const response = await api.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    // Save token and user info
    if (response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }

    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  },
};

// User API
export const userAPI = {
  getMe: async () => {
    const response = await api.get('/users/me');
    localStorage.setItem('user', JSON.stringify(response.data));
    return response.data;
  },

  updateMe: async (data: { name?: string; email?: string }) => {
    const response = await api.put('/users/me', data);
    localStorage.setItem('user', JSON.stringify(response.data));
    return response.data;
  },
};

// Quiz API
export const quizAPI = {
  getQuestions: async () => {
    const response = await api.get('/quiz/questions');
    return response.data;
  },

  submitQuiz: async (answers: Array<{ question_id: number; answer: string }>) => {
    const response = await api.post('/quiz/submit', { answers });
    return response.data;
  },

  getResults: async (skip = 0, limit = 10) => {
    const response = await api.get('/quiz/results', { params: { skip, limit } });
    return response.data;
  },

  getResultDetail: async (resultId: number) => {
    const response = await api.get(`/quiz/results/${resultId}`);
    return response.data;
  },
};

// Chat API
export const chatAPI = {
  sendMessage: async (message: string) => {
    const response = await api.post('/chat/message', { message });
    return response.data;
  },

  // For streaming, use EventSource
  sendMessageStream: (message: string, onChunk: (chunk: string) => void, onDone: (messageId: number) => void, onError: (error: string) => void) => {
    const token = localStorage.getItem('access_token');
    const url = `${API_BASE_URL}/chat/message/stream`;

    // Create a fetch request for streaming
    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ message }),
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();

        if (!reader) {
          throw new Error('No reader available');
        }

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.chunk) {
                  onChunk(data.chunk);
                } else if (data.done) {
                  onDone(data.message_id);
                } else if (data.error) {
                  onError(data.error);
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
      })
      .catch((error) => {
        onError(error.message);
      });
  },

  getHistory: async (skip = 0, limit = 50) => {
    const response = await api.get('/chat/history', { params: { skip, limit } });
    return response.data;
  },

  clearHistory: async () => {
    const response = await api.delete('/chat/history');
    return response.data;
  },
};

// Tips API
export const tipsAPI = {
  getTips: async (category?: string, skip = 0, limit = 100) => {
    const params: any = { skip, limit };
    if (category) params.category = category;
    const response = await api.get('/tips', { params });
    return response.data;
  },

  getTip: async (tipId: string) => {
    const response = await api.get(`/tips/${tipId}`);
    return response.data;
  },

  searchTips: async (query: string) => {
    const response = await api.get(`/tips/search/${query}`);
    return response.data;
  },
};

// Progress API
export const progressAPI = {
  trackProgress: async (activityType: string, metadata?: any) => {
    const response = await api.post('/progress/track', {
      activity_type: activityType,
      metadata,
    });
    return response.data;
  },

  getProgress: async (activityType?: string, skip = 0, limit = 50) => {
    const params: any = { skip, limit };
    if (activityType) params.activity_type = activityType;
    const response = await api.get('/progress', { params });
    return response.data;
  },
};

// PDF Export API
export const pdfAPI = {
  generateRecommendationPDF: async (recommendation: any, userName: string) => {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const contentWidth = pageWidth - 2 * margin;

    // Header - EduPath AI Logo/Title
    doc.setFillColor(22, 70, 91); // #16465B
    doc.rect(0, 0, pageWidth, 40, 'F');

    doc.setTextColor(232, 231, 230); // #E8E7E6
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('EduPath AI', margin, 25);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.text('Career Recommendation Report', margin, 33);

    // Reset text color
    doc.setTextColor(22, 70, 91);

    // Student Information
    let yPosition = 55;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(`Student: ${userName}`, margin, yPosition);
    yPosition += 6;
    doc.text(`Date: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, margin, yPosition);

    // Divider line
    yPosition += 10;
    doc.setDrawColor(22, 70, 91);
    doc.setLineWidth(0.5);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);

    // Recommendation Title
    yPosition += 15;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Recommended SHS Program', margin, yPosition);

    yPosition += 10;
    doc.setFillColor(22, 70, 91);
    doc.roundedRect(margin, yPosition, contentWidth, 15, 3, 3, 'F');

    doc.setTextColor(232, 231, 230);
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(recommendation.recommendation, pageWidth / 2, yPosition + 10, { align: 'center' });

    // Scores Section
    doc.setTextColor(22, 70, 91);
    yPosition += 25;

    if (recommendation.similarity_score || recommendation.ai_confidence || recommendation.confidence_score) {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('Assessment Scores', margin, yPosition);

      yPosition += 8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);

      const scores = [];
      if (recommendation.similarity_score) {
        scores.push(`Match Score: ${recommendation.similarity_score}%`);
      }
      if (recommendation.ai_confidence) {
        scores.push(`AI Confidence: ${recommendation.ai_confidence}%`);
      }
      if (recommendation.confidence_score) {
        scores.push(`Overall Score: ${recommendation.confidence_score}%`);
      }

      scores.forEach((score, index) => {
        const xPos = margin + (index * (contentWidth / scores.length));
        doc.setFillColor(240, 240, 240);
        doc.roundedRect(xPos, yPosition, (contentWidth / scores.length) - 5, 12, 2, 2, 'F');
        doc.text(score, xPos + ((contentWidth / scores.length) - 5) / 2, yPosition + 8, { align: 'center' });
      });

      yPosition += 20;
    }

    // Reasoning Section
    if (recommendation.reasoning) {
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('AI Analysis & Reasoning', margin, yPosition);

      yPosition += 8;
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');

      // Split reasoning into lines that fit the page width
      const reasoningLines = doc.splitTextToSize(recommendation.reasoning, contentWidth);

      reasoningLines.forEach((line: string) => {
        if (yPosition > pageHeight - 30) {
          doc.addPage();
          yPosition = margin;
        }
        doc.text(line, margin, yPosition);
        yPosition += 6;
      });
    }

    // Footer
    const footerY = pageHeight - 20;
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 100, 100);
    doc.text('Generated by EduPath AI - Empowering students to discover their potential', pageWidth / 2, footerY, { align: 'center' });
    doc.text(`Report ID: ${recommendation.id}`, pageWidth / 2, footerY + 5, { align: 'center' });

    // Page numbers (if multiple pages)
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 100);
      doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 10, { align: 'right' });
    }

    return doc;
  },

  downloadRecommendationPDF: async (recommendation: any, userName: string) => {
    try {
      const doc = await pdfAPI.generateRecommendationPDF(recommendation, userName);
      const filename = `EduPath-Recommendation-${userName.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.pdf`;
      doc.save(filename);
    } catch (error) {
      console.error('PDF generation failed:', error);
      throw error;
    }
  },
};

// Export API
export const exportAPI = {
  exportAllData: async () => {
    try {
      // Fetch all user data
      const [user, quizResults, chatHistory, progress] = await Promise.all([
        userAPI.getMe(),
        quizAPI.getResults(0, 100),
        chatAPI.getHistory(0, 1000),
        progressAPI.getProgress(undefined, 0, 1000),
      ]);

      // Compile data
      const exportData = {
        exportedAt: new Date().toISOString(),
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        quizResults: quizResults.map((result: any) => ({
          id: result.id,
          recommendation: result.recommendation,
          confidence_score: result.confidence_score,
          similarity_score: result.similarity_score,
          ai_confidence: result.ai_confidence,
          reasoning: result.reasoning,
          created_at: result.created_at,
        })),
        chatHistory: chatHistory.map((msg: any) => ({
          id: msg.id,
          message: msg.message,
          sender: msg.sender,
          created_at: msg.created_at,
        })),
        progress: progress.map((item: any) => ({
          id: item.id,
          activity_type: item.activity_type,
          metadata: item.metadata,
          created_at: item.created_at,
        })),
        statistics: {
          totalQuizzes: quizResults.length,
          totalChatMessages: chatHistory.length,
          totalActivities: progress.length,
          latestRecommendation: quizResults.length > 0 ? quizResults[0].recommendation : null,
        },
      };

      return exportData;
    } catch (error) {
      console.error('Export failed:', error);
      throw error;
    }
  },

  downloadJSON: (data: any, filename: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  downloadCSV: (data: any[], filename: string, headers: string[]) => {
    // Convert array of objects to CSV
    const csvContent = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header];
          // Escape quotes and wrap in quotes if contains comma
          if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        }).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },
};

export default api;
