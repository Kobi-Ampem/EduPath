const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

class APIClient {
  private getAuthHeader(): HeadersInit {
    const token = localStorage.getItem('edupath_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'An error occurred' }));
      throw new Error(error.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async signup(email: string, password: string, name: string) {
    return this.request<any>('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name }),
    });
  }

  async login(email: string, password: string) {
    const formData = new URLSearchParams();
    formData.append('username', email);
    formData.append('password', password);

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: 'Login failed' }));
      throw new Error(error.detail || 'Login failed');
    }

    return response.json();
  }

  async getCurrentUser() {
    return this.request<any>('/users/me');
  }

  async updateUser(data: { name?: string; email?: string }) {
    return this.request<any>('/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Quiz endpoints
  async getQuizQuestions() {
    return this.request<any[]>('/quiz/questions');
  }

  async submitQuiz(answers: any[]) {
    return this.request<any>('/quiz/submit', {
      method: 'POST',
      body: JSON.stringify({ answers }),
    });
  }

  async getQuizResults() {
    return this.request<any[]>('/quiz/results');
  }

  async getQuizResultDetail(resultId: number) {
    return this.request<any>(`/quiz/results/${resultId}`);
  }

  // Chat endpoints
  async sendMessage(message: string) {
    return this.request<{ response: string; message_id: number }>('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ message }),
    });
  }

  async getChatHistory() {
    return this.request<any[]>('/chat/history');
  }

  async clearChatHistory() {
    return this.request<{ message: string }>('/chat/history', {
      method: 'DELETE',
    });
  }

  // Tips endpoints
  async getTips(category?: string) {
    const query = category ? `?category=${category}` : '';
    return this.request<any[]>(`/tips${query}`);
  }

  async getTip(tipId: string) {
    return this.request<any>(`/tips/${tipId}`);
  }

  async searchTips(query: string) {
    return this.request<any[]>(`/tips/search/${encodeURIComponent(query)}`);
  }

  // Progress endpoints
  async trackProgress(activityType: string, metadata?: any) {
    return this.request<any>('/progress/track', {
      method: 'POST',
      body: JSON.stringify({ activity_type: activityType, metadata }),
    });
  }

  async getProgress(activityType?: string) {
    const query = activityType ? `?activity_type=${activityType}` : '';
    return this.request<any[]>(`/progress${query}`);
  }
}

export const api = new APIClient();
