export interface QuizQuestion {
  id: number;
  category: "interests" | "skills" | "personality";
  question: string;
  options: {
    text: string;
    value: string;
    scores: { [key: string]: number };
  }[];
}

export interface CareerRecommendation {
  id: string;
  title: string;
  category: string;
  description: string;
  salary: string;
  location: string;
  education: string;
  growth: string;
  icon: string;
  matchScore: number;
  reasons: string[];
}

export const quizQuestions: QuizQuestion[] = [
  // Interests Questions
  {
    id: 1,
    category: "interests",
    question: "What subjects do you enjoy most in school?",
    options: [
      {
        text: "Mathematics and Science",
        value: "stem",
        scores: { technology: 3, engineering: 3, healthcare: 2, finance: 2 },
      },
      {
        text: "English and Literature",
        value: "language",
        scores: { education: 3, media: 3, law: 2, business: 2 },
      },
      {
        text: "Social Studies and History",
        value: "social",
        scores: { government: 3, law: 3, education: 2, business: 2 },
      },
      {
        text: "Arts and Creative subjects",
        value: "creative",
        scores: { arts: 3, media: 3, design: 3, tourism: 2 },
      },
      {
        text: "Physical Education and Sports",
        value: "physical",
        scores: { sports: 3, healthcare: 2, tourism: 2, education: 2 },
      },
    ],
  },
  {
    id: 2,
    category: "interests",
    question: "What activities do you enjoy in your free time?",
    options: [
      {
        text: "Reading books and writing",
        value: "reading",
        scores: { education: 3, media: 3, law: 2, business: 2 },
      },
      {
        text: "Playing video games or using computers",
        value: "technology",
        scores: { technology: 3, engineering: 2, media: 2, business: 1 },
      },
      {
        text: "Playing sports or being active",
        value: "sports",
        scores: { sports: 3, healthcare: 2, tourism: 2, education: 2 },
      },
      {
        text: "Drawing, painting, or creating art",
        value: "artistic",
        scores: { arts: 3, design: 3, media: 2, tourism: 2 },
      },
      {
        text: "Helping others or volunteering",
        value: "helping",
        scores: { healthcare: 3, education: 3, government: 2, social: 2 },
      },
    ],
  },
  {
    id: 3,
    category: "interests",
    question: "What type of work environment appeals to you?",
    options: [
      {
        text: "Office with computers and technology",
        value: "office",
        scores: { technology: 3, finance: 3, business: 3, government: 2 },
      },
      {
        text: "Outdoor or field work",
        value: "outdoor",
        scores: { agriculture: 3, mining: 3, tourism: 3, construction: 2 },
      },
      {
        text: "Working with people directly",
        value: "people",
        scores: { healthcare: 3, education: 3, tourism: 3, business: 2 },
      },
      {
        text: "Creative studio or workshop",
        value: "creative",
        scores: { arts: 3, design: 3, media: 3, tourism: 2 },
      },
      {
        text: "Laboratory or research setting",
        value: "lab",
        scores: {
          healthcare: 3,
          technology: 3,
          engineering: 3,
          agriculture: 2,
        },
      },
    ],
  },

  // Skills Questions
  {
    id: 4,
    category: "skills",
    question: "Which of these skills do you feel most confident in?",
    options: [
      {
        text: "Problem-solving and logical thinking",
        value: "analytical",
        scores: { technology: 3, engineering: 3, finance: 3, healthcare: 2 },
      },
      {
        text: "Communication and public speaking",
        value: "communication",
        scores: { education: 3, media: 3, business: 3, law: 2 },
      },
      {
        text: "Working with your hands and tools",
        value: "manual",
        scores: { construction: 3, mining: 3, agriculture: 3, engineering: 2 },
      },
      {
        text: "Artistic and creative abilities",
        value: "creative",
        scores: { arts: 3, design: 3, media: 3, tourism: 2 },
      },
      {
        text: "Leadership and organizing people",
        value: "leadership",
        scores: { business: 3, government: 3, education: 2, healthcare: 2 },
      },
    ],
  },
  {
    id: 5,
    category: "skills",
    question: "What type of tasks do you find easiest?",
    options: [
      {
        text: "Calculating and working with numbers",
        value: "numerical",
        scores: { finance: 3, technology: 2, engineering: 2, business: 2 },
      },
      {
        text: "Writing and expressing ideas",
        value: "writing",
        scores: { education: 3, media: 3, law: 3, business: 2 },
      },
      {
        text: "Building and fixing things",
        value: "building",
        scores: { construction: 3, engineering: 3, mining: 2, agriculture: 2 },
      },
      {
        text: "Understanding how things work",
        value: "technical",
        scores: {
          technology: 3,
          engineering: 3,
          healthcare: 2,
          agriculture: 2,
        },
      },
      {
        text: "Working in teams and groups",
        value: "teamwork",
        scores: { business: 3, healthcare: 3, education: 3, government: 2 },
      },
    ],
  },
  {
    id: 6,
    category: "skills",
    question: "Which subject do you perform best in?",
    options: [
      {
        text: "Mathematics",
        value: "math",
        scores: { technology: 3, engineering: 3, finance: 3, business: 2 },
      },
      {
        text: "English Language",
        value: "english",
        scores: { education: 3, media: 3, law: 3, business: 2 },
      },
      {
        text: "Integrated Science",
        value: "science",
        scores: {
          healthcare: 3,
          engineering: 3,
          agriculture: 3,
          technology: 2,
        },
      },
      {
        text: "Social Studies",
        value: "social",
        scores: { government: 3, law: 3, education: 2, business: 2 },
      },
      {
        text: "Creative Arts",
        value: "arts",
        scores: { arts: 3, design: 3, media: 3, tourism: 2 },
      },
    ],
  },

  // Personality Questions
  {
    id: 7,
    category: "personality",
    question: "How do you prefer to work?",
    options: [
      {
        text: "Independently and at my own pace",
        value: "independent",
        scores: { technology: 3, arts: 3, engineering: 2, business: 2 },
      },
      {
        text: "In a team with others",
        value: "team",
        scores: { healthcare: 3, education: 3, business: 3, government: 2 },
      },
      {
        text: "Leading and directing others",
        value: "leading",
        scores: { business: 3, government: 3, education: 2, healthcare: 2 },
      },
      {
        text: "Following clear instructions",
        value: "structured",
        scores: { finance: 3, government: 3, mining: 2, construction: 2 },
      },
      {
        text: "Adapting to different situations",
        value: "flexible",
        scores: { tourism: 3, media: 3, business: 2, healthcare: 2 },
      },
    ],
  },
  {
    id: 8,
    category: "personality",
    question: "What motivates you most?",
    options: [
      {
        text: "Helping others and making a difference",
        value: "helping",
        scores: { healthcare: 3, education: 3, government: 2, social: 2 },
      },
      {
        text: "Solving problems and challenges",
        value: "challenge",
        scores: { technology: 3, engineering: 3, business: 2, finance: 2 },
      },
      {
        text: "Creating something new and original",
        value: "creating",
        scores: { arts: 3, design: 3, media: 3, technology: 2 },
      },
      {
        text: "Earning money and financial success",
        value: "money",
        scores: { finance: 3, business: 3, mining: 2, oil: 2 },
      },
      {
        text: "Learning and gaining knowledge",
        value: "learning",
        scores: { education: 3, technology: 2, healthcare: 2, research: 2 },
      },
    ],
  },
  {
    id: 9,
    category: "personality",
    question: "How do you handle stress and pressure?",
    options: [
      {
        text: "I stay calm and think logically",
        value: "calm",
        scores: { healthcare: 3, technology: 3, finance: 3, engineering: 2 },
      },
      {
        text: "I work harder and push through",
        value: "persistent",
        scores: { business: 3, mining: 3, construction: 3, agriculture: 2 },
      },
      {
        text: "I ask for help and collaborate",
        value: "collaborative",
        scores: { education: 3, healthcare: 3, government: 2, business: 2 },
      },
      {
        text: "I take breaks and recharge",
        value: "balanced",
        scores: { tourism: 3, arts: 3, media: 2, education: 2 },
      },
      {
        text: "I adapt and find new solutions",
        value: "adaptive",
        scores: { technology: 3, business: 3, media: 2, tourism: 2 },
      },
    ],
  },
  {
    id: 10,
    category: "personality",
    question: "What type of impact do you want to make?",
    options: [
      {
        text: "Improve people's health and wellbeing",
        value: "health",
        scores: { healthcare: 3, education: 2, social: 2, government: 1 },
      },
      {
        text: "Advance technology and innovation",
        value: "innovation",
        scores: { technology: 3, engineering: 3, business: 2, media: 2 },
      },
      {
        text: "Educate and inspire others",
        value: "education",
        scores: { education: 3, media: 2, arts: 2, government: 2 },
      },
      {
        text: "Build and create things",
        value: "building",
        scores: { construction: 3, engineering: 3, arts: 2, mining: 2 },
      },
      {
        text: "Manage and organize systems",
        value: "management",
        scores: { business: 3, government: 3, finance: 2, healthcare: 2 },
      },
    ],
  },
];

export const careerRecommendations: CareerRecommendation[] = [
  {
    id: "software-developer",
    title: "Software Developer",
    category: "Technology",
    description:
      "Create applications and software solutions for various industries",
    salary: "₵3,000 - ₵8,000",
    location: "Accra, Kumasi, Tamale",
    education: "Computer Science, IT, Software Engineering",
    growth: "Very High",
    icon: "💻",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "teacher",
    title: "Teacher/Educator",
    category: "Education",
    description: "Educate and inspire students in various subjects",
    salary: "₵2,500 - ₵5,000",
    location: "Nationwide",
    education: "Education, Subject-specific degree",
    growth: "High",
    icon: "👨‍🏫",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "doctor",
    title: "Medical Doctor",
    category: "Healthcare",
    description: "Diagnose and treat patients, promote health and wellness",
    salary: "₵4,000 - ₵12,000",
    location: "Major cities and rural areas",
    education: "Medicine (MBChB)",
    growth: "High",
    icon: "👨‍⚕️",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "engineer",
    title: "Engineer",
    category: "Engineering",
    description: "Design and build infrastructure, systems, and technology",
    salary: "₵3,500 - ₵9,000",
    location: "Accra, Kumasi, Industrial areas",
    education: "Engineering degree (various specializations)",
    growth: "High",
    icon: "⚙️",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "business-manager",
    title: "Business Manager",
    category: "Business",
    description: "Lead teams and manage business operations",
    salary: "₵4,000 - ₵10,000",
    location: "Accra, Kumasi, Business districts",
    education: "Business Administration, Management",
    growth: "High",
    icon: "💼",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "agricultural-specialist",
    title: "Agricultural Specialist",
    category: "Agriculture",
    description: "Improve farming methods and food production",
    salary: "₵2,000 - ₵6,000",
    location: "Rural areas, Agricultural regions",
    education: "Agriculture, Agronomy, Animal Science",
    growth: "Growing",
    icon: "🌾",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "artist-designer",
    title: "Artist/Designer",
    category: "Arts",
    description: "Create visual art, designs, and creative content",
    salary: "₵1,500 - ₵5,000",
    location: "Accra, Kumasi, Creative hubs",
    education: "Fine Arts, Design, Visual Arts",
    growth: "Growing",
    icon: "🎨",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "mining-engineer",
    title: "Mining Engineer",
    category: "Mining",
    description: "Extract and process minerals and natural resources",
    salary: "₵5,000 - ₵15,000",
    location: "Mining regions, Western Region",
    education: "Mining Engineering, Geology",
    growth: "High",
    icon: "⛏️",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "tourism-guide",
    title: "Tourism Professional",
    category: "Tourism",
    description: "Promote Ghana's culture and attractions to visitors",
    salary: "₵2,000 - ₵4,500",
    location: "Accra, Cape Coast, Kumasi",
    education: "Tourism, Hospitality, Languages",
    growth: "Growing",
    icon: "🏛️",
    matchScore: 0,
    reasons: [],
  },
  {
    id: "banker",
    title: "Banking Professional",
    category: "Finance",
    description: "Manage financial services and help with money matters",
    salary: "₵3,000 - ₵7,000",
    location: "Accra, Kumasi, Major cities",
    education: "Finance, Economics, Business",
    growth: "High",
    icon: "🏦",
    matchScore: 0,
    reasons: [],
  },
];

export const calculateCareerMatches = (answers: {
  [questionId: number]: string;
}): CareerRecommendation[] => {
  const categoryScores: { [key: string]: number } = {};

  // Initialize all career categories
  const allCategories = [
    "technology",
    "engineering",
    "healthcare",
    "finance",
    "business",
    "government",
    "education",
    "arts",
    "design",
    "media",
    "tourism",
    "agriculture",
    "mining",
    "construction",
    "sports",
    "law",
    "social",
    "oil",
  ];
  allCategories.forEach((category) => {
    categoryScores[category] = 0;
  });

  // Calculate scores based on answers
  quizQuestions.forEach((question) => {
    const answer = answers[question.id];
    if (answer) {
      const selectedOption = question.options.find(
        (option) => option.value === answer
      );
      if (selectedOption) {
        Object.entries(selectedOption.scores).forEach(([category, score]) => {
          categoryScores[category] += score;
        });
      }
    }
  });

  // Map categories to career recommendations
  const categoryToCareers: { [key: string]: string[] } = {
    technology: ["software-developer"],
    education: ["teacher"],
    healthcare: ["doctor"],
    engineering: ["engineer", "mining-engineer"],
    business: ["business-manager", "banker"],
    agriculture: ["agricultural-specialist"],
    arts: ["artist-designer"],
    mining: ["mining-engineer"],
    tourism: ["tourism-guide"],
    finance: ["banker"],
  };

  // Calculate match scores for each career
  const recommendations = careerRecommendations.map((career) => {
    const categories = Object.keys(categoryToCareers).filter((cat) =>
      categoryToCareers[cat].includes(career.id)
    );

    let totalScore = 0;
    let maxPossibleScore = 0;

    categories.forEach((category) => {
      totalScore += categoryScores[category];
      maxPossibleScore += 10; // Maximum possible score per category
    });

    const matchScore =
      maxPossibleScore > 0 ? (totalScore / maxPossibleScore) * 100 : 0;

    // Generate reasons based on high-scoring categories
    const reasons: string[] = [];
    categories.forEach((category) => {
      if (categoryScores[category] >= 6) {
        reasons.push(`Strong interest in ${category} field`);
      }
    });

    return {
      ...career,
      matchScore: Math.round(matchScore),
      reasons,
    };
  });

  // Sort by match score and return top recommendations
  return recommendations
    .filter((career) => career.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
};
