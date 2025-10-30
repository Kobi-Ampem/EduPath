# Tab 1

### **🌍 Your Dream: EduPathAI**

You want to **revolutionize how Ghanaian JHS students choose their SHS courses** — making it more **informed, personalized, and empowering** rather than based on guesswork, parental influence, or teacher assumptions.

---

### **🎯 The Problem You’re Solving**

* In Ghana, **JHS students (ages 12–16)** study about 10 subjects.

* Before their **BECE results** are even released, they must choose their SHS program (e.g., General Science, General Arts, Business, Technical, etc.).

* These choices **determine their future career paths** — but most students **don’t understand** what each program truly leads to.

* Many end up in the **wrong SHS track**, losing motivation or missing their dream careers.

You want to change that — by using **AI & ML** to give every student a fair, data-driven chance to choose what suits them best.

---

### **🚀 Your Solution: EduPathAI**

A **mobile-first web app** that uses **Artificial Intelligence \+ Machine Learning** to guide students step by step toward the **best SHS program and career path** for them.

#### **💡 Core Features**

1. **AI Recommendation System**

   * Students rate how much they like each of the 10 JHS subjects.

   * They enter their subject scores (0–100%).

   * They select learning style, interests, career aspirations, and post-SHS goals.

   * The model predicts the best SHS track — with an explanation *why*.

   * Built with Python (FastAPI backend \+ Next.js frontend).

2. **AI Chatbot (OpenAI GPT-powered)**

   * Answers all questions about academics, careers, mental health, and motivation.

   * Feels like a friendly mentor for students.

   * Available 24/7.

3. **User Accounts & Roles**

   * **Students:** take assessments, get recommendations, track progress.

   * **Parents/Teachers/Counselors:** view student progress, insights, and tips.

4. **Motivation & Mental Health Section**

   * Daily quotes, affirmations, and mental health tips.

   * Helps students deal with stress, confidence, and growth mindset.

5. **Profile Customization**

   * Users set up their avatars, preferred app theme (light/dark), and learning goals.

---

### **💫 Future Add-ons**

1. **Smart SHS Finder:** Suggests best-fit SHS schools in Ghana based on location, cut-off, and interests.

2. **Subject Quizzes:** Fun AI-driven quizzes for each SHS subject that help students prepare early.

3. **AI Progress Tracker:** Continuously improves recommendations based on student activity data.

---

### **💖 Your Vision**

EduPathAI isn’t just a tech project — it’s a **national impact tool**.  
 You want to:

* Empower young Ghanaians to make **informed educational choices**.

* Improve **career alignment** from a young age.

* Reduce stress and **boost confidence** through mentorship and AI-powered guidance.

* Eventually scale across Africa, adapting to different education systems.

---

### **🌟 In Short**

EduPathAI \= **AI-powered Career Compass** 🎓💬  
 → For JHS students in Ghana  
 → Predicts SHS programs \+ guides mental growth  
 → Uses data \+ empathy to change lives

# Tab 2

##  **EduPathAI**  **Intelligent Career and Academic Path Recommendation System for Ghanaian Students**

### **📘 Project Summary**

**EduPathAI** is an AI-powered mobile web application designed to help Junior High School (JHS) students in Ghana make informed decisions when selecting their Senior High School (SHS) programs, a critical step that shapes their academic and career futures.  
 Currently, most students rely on parents or teachers to choose SHS courses for them, often without understanding their personal strengths, interests, or long-term aspirations. This mismatch leads to academic frustration, wasted potential, and limited career opportunities.

EduPathAI solves this problem using **Artificial Intelligence (AI)** and **Machine Learning (ML)** to recommend the most suitable SHS program and future career path for each student based on their **subject interests, academic performance, learning style, and career preferences**.

Beyond recommendations, the app serves as a **personal academic companion**, offering:

* An **AI chatbot** for personalized academic and mental health support.

* **Motivational quotes** and **daily tips** to build resilience and confidence.

* **Parental and counselor dashboards** for monitoring student progress.

EduPathAI is built for **students aged 12–16**, ensuring a fun, interactive, and empathetic experience while leveraging advanced AI to guide life-changing decisions.

---

### **🎯 Project Objectives**

1. **Empower informed decision-making:** Enable every JHS student to choose the right SHS track based on data-driven recommendations.

2. **Enhance career alignment:** Match academic strengths and interests with appropriate SHS programs and long-term careers.

3. **Support student wellbeing:** Offer motivational and mental health support through quotes, chatbot conversations, and tips.

4. **Enable mentorship:** Provide teachers, parents, and counselors with tools to guide and track student development.

5. **Scale AI for impact:** Build a sustainable, intelligent system adaptable to other African education contexts.

---

### **⚙️ System Workflow**

1. **User Input:**  
    Students fill a form rating (1–10) how much they enjoy each of the 10 JHS subjects.  
    They also provide:

   * Subject scores (in %)

   * Learning style (hands-on, group, visual, problem-solving)

   * Career interest (healthcare, engineering, business, etc.)

   * Post-SHS goals (university, entrepreneurship, etc.)

2. **AI Recommendation Engine:**  
    The system analyzes student data using a trained **machine learning model** to predict the best SHS program (General Science, General Arts, Business, Visual Arts, Technical, Home Economics, or Agriculture).  
    It then provides a **personalized explanation** for the recommendation.

3. **Chatbot Interaction:**  
    Students can ask the **AI chatbot** (powered by Gemini-2.0-flash) questions about:

   * Career paths

   * Academic subjects

   * Mental health and motivation

   * SHS and university options

4. **User Dashboard:**  
    Displays the recommended SHS program, related careers, quotes, progress charts, and study resources.

5. **Parent & Counselor Dashboard:**  
    Allows monitoring of student performance, interest changes, and recommendation history.

---

### **💡 Core Features**

| Category | Description |
| ----- | ----- |
| 🎓 **AI Recommendation Engine** | Predicts SHS programs and future careers based on subjects, interests, and learning patterns using tfidf and cosine similarity. |
| 💬 **AI Chatbot** | Answers academic, career, and mental health questions using Gemini 2.0-flash API. |
| 📊 **User & Parent Dashboards** | Provides analytics and tracking for personalised learning and guidance. |
| 💖 **Motivation Hub** | Delivers curated quotes, mental health tips, and affirmations daily. |
| 🔒 **User Profiles** | Students, parents, and counselors can create accounts, customize themes, and manage preferences. |
| 🏫 **Future Expansion** | Smart SHS Finder and interactive quizzes to improve performance before SHS. |

---

### **🧰 Technology Stack**

| Layer | Technologies |
| ----- | ----- |
| **Frontend** | **Next.js**, **Tailwind CSS**, **TypeScript**, **Framer Motion** for smooth UI/UX |
| **Backend** | **FastAPI (Python)** for fast, efficient API development |
| **Database** | **PostgreSQL** (user data, assessments, logs, and recommendations) |
| **AI/ML Model** | **scikit-learn**, **pandas**, **NumPy**, trained in **Google Colab**, served via FastAPI endpoint |
| **Chatbot Integration** | **Gemini 2.0-flash** for natural conversations |
| **Authentication** | **JWT (JSON Web Tokens)** for secure login |
| **Hosting/Deployment** | **Render / Railway / Vercel / AWS** (depending on resources) |
| **Version Control** | **GitHub \+ CI/CD pipeline** for updates and collaboration |

---

### **🧠 AI/ML Model Design**

* **Dataset:** 1,000+ student samples generated to simulate subject scores, interests, and learning styles.

* **Features:** 10 subject ratings, learning style, career interest, post-SHS goal, and average marks.

* **Target Label:** Recommended SHS program.

* **Model Type:** tfidf and cosine similarity 

* **Evaluation Metrics:** Accuracy, precision, and confusion matrix visualisation.

* **Future Enhancement:** Continuous learning model updated from real student usage data.  
  e

---

### **🎨 UI/UX Design Philosophy**

* Vibrant, friendly colors suited for young students.

* Human-centered, playful yet professional interface.

* Smooth onboarding with step-by-step guidance.

* Accessibility features for diverse learning styles.

* Responsive design for both mobile and desktop.

---

### **🧩 Implementation Roadmap**

| Phase | Timeline | Deliverables |
| ----- | ----- | ----- |
| **Phase 1:** Research & Data Generation | Week 1–2 | Collect/prepare dataset, define user personas |
| **Phase 2:** Model Training | Week 3–4 | Train and validate ML model (Google Colab → FastAPI API) |
| **Phase 3:** Backend Development | Week 5–6 | Build FastAPI endpoints for recommendation \+ chatbot |
| **Phase 4:** Frontend Development | Week 7–9 | Build Next.js UI, integrate APIs |
| **Phase 5:** Testing & Feedback | Week 10–11 | Test accuracy, usability, and stability |
| **Phase 6:** Deployment | Week 12 | Deploy backend (Render), frontend (Vercel), connect domains |
| **Phase 7:** Improvement & Scaling | Ongoing | Add Smart SHS Finder, quizzes, data analytics |

---

### **💼 Expected Impact**

* **Empower over 500,000 JHS students** in Ghana to make informed career decisions.

* **Reduce academic mismatch** and improve career satisfaction from early stages.

* **Enhance mental health awareness** among young learners.

* **Bridge the gap** between education and real-world aspirations through AI.

---

### **🌟 Conclusion**

EduPathAI embodies the spirit of innovation and education for social good.  
 It merges technology, empathy, and data science to help every Ghanaian student discover their potential early — and pursue it confidently.

This project is not just about AI — it’s about **guiding the next generation of thinkers, innovators, and leaders**.

