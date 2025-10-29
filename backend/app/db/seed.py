"""
Database seeding script to populate initial data
"""
from sqlalchemy.orm import Session
from app.db.session import SessionLocal
from app.db.base import Base  # Import all models through base
from app.models.quiz import QuizQuestion
from app.models.tip import Tip


def seed_quiz_questions(db: Session):
    """Seed quiz questions from the frontend data"""
    questions = [
        {
            "question_id": "subjects",
            "question": "Rate your interest and performance in these subjects (1-5):",
            "options": [
                "Mathematics", "English", "Science", "Social Studies",
                "Business Studies", "Visual Arts", "ICT", "French",
                "History", "Literature"
            ],
            "question_type": "rating",
            "category": "subjects",
            "order": 1
        },
        {
            "question_id": "career_interest",
            "question": "What type of career interests you the most?",
            "options": [
                "Healthcare & Medicine",
                "Engineering & Technology",
                "Business & Finance",
                "Arts & Creative Industries",
                "Agriculture & Natural Resources",
                "Education & Social Services"
            ],
            "question_type": "single",
            "category": "interests",
            "order": 2
        },
        {
            "question_id": "learning_style",
            "question": "How do you prefer to learn?",
            "options": [
                "Through hands-on activities",
                "Through reading and writing",
                "Through visual aids and diagrams",
                "Through group discussions",
                "Through practical experiments"
            ],
            "question_type": "multiple",
            "category": "learning_style",
            "order": 3
        },
        {
            "question_id": "future_goals",
            "question": "What are your future education goals?",
            "options": [
                "Attend university",
                "Learn a trade/skill",
                "Start a business",
                "Not sure yet"
            ],
            "question_type": "single",
            "category": "goals",
            "order": 4
        },
        {
            "question_id": "work_environment",
            "question": "What work environment appeals to you?",
            "options": [
                "Office environment",
                "Outdoor/Field work",
                "Laboratory/Studio",
                "Remote/Flexible",
                "Community-based"
            ],
            "question_type": "single",
            "category": "interests",
            "order": 5
        },
        {
            "question_id": "strengths",
            "question": "What are your key strengths? (Select all that apply)",
            "options": [
                "Problem-solving",
                "Creativity",
                "Communication",
                "Leadership",
                "Technical skills",
                "Attention to detail",
                "Teamwork"
            ],
            "question_type": "multiple",
            "category": "strengths",
            "order": 6
        }
    ]

    for q_data in questions:
        existing = db.query(QuizQuestion).filter(
            QuizQuestion.question_id == q_data["question_id"]
        ).first()
        if not existing:
            question = QuizQuestion(**q_data)
            db.add(question)

    db.commit()
    print("Quiz questions seeded successfully!")


def seed_tips(db: Session):
    """Seed tips from the frontend data"""
    tips = [
        {
            "tip_id": "tip_1",
            "title": "Effective Study Techniques",
            "content": "Use the Pomodoro Technique: Study for 25 minutes, then take a 5-minute break. This helps maintain focus and prevents burnout. Also, try active recall by testing yourself regularly instead of just rereading notes.",
            "category": "academic",
            "tags": ["study", "productivity", "learning"]
        },
        {
            "tip_id": "tip_2",
            "title": "Career Exploration Tips",
            "content": "Don't rush your career decision. Talk to people working in fields that interest you. Shadow professionals, volunteer, or take internships to get real-world experience before committing to a program.",
            "category": "career",
            "tags": ["career", "exploration", "planning"]
        },
        {
            "tip_id": "tip_3",
            "title": "Managing Academic Stress",
            "content": "Stress is normal, but manageable. Create a balanced schedule with time for studies, hobbies, and rest. Exercise regularly, get 7-8 hours of sleep, and don't hesitate to talk to a counselor if you're feeling overwhelmed.",
            "category": "mental-health",
            "tags": ["stress", "wellbeing", "balance"]
        },
        {
            "tip_id": "tip_4",
            "title": "Time Management for Students",
            "content": "Use a planner or digital calendar to track assignments and deadlines. Prioritize tasks using the Eisenhower Matrix: urgent vs important. Break large projects into smaller, manageable tasks.",
            "category": "academic",
            "tags": ["time management", "organization", "productivity"]
        },
        {
            "tip_id": "tip_5",
            "title": "Building a Strong Academic Foundation",
            "content": "Focus on understanding concepts rather than memorization. Ask questions in class, form study groups, and utilize all available resources including teachers, libraries, and online educational platforms.",
            "category": "academic",
            "tags": ["learning", "education", "foundation"]
        },
        {
            "tip_id": "tip_6",
            "title": "Preparing for University",
            "content": "If you're planning to attend university, start researching programs early. Understand admission requirements, scholarship opportunities, and what each program offers. Maintain good grades and participate in extracurricular activities.",
            "category": "career",
            "tags": ["university", "planning", "preparation"]
        },
        {
            "tip_id": "tip_7",
            "title": "Developing Soft Skills",
            "content": "Technical knowledge is important, but soft skills are equally crucial. Work on communication, teamwork, leadership, and problem-solving. Join clubs, participate in group projects, and take on leadership roles when possible.",
            "category": "career",
            "tags": ["soft skills", "development", "leadership"]
        },
        {
            "tip_id": "tip_8",
            "title": "Staying Motivated",
            "content": "Set clear, achievable goals and celebrate small wins. Remember your 'why' - the reason you're pursuing education. Surround yourself with positive, supportive people who encourage your growth.",
            "category": "mental-health",
            "tags": ["motivation", "goals", "mindset"]
        },
        {
            "tip_id": "tip_9",
            "title": "Digital Literacy and Online Learning",
            "content": "Develop strong digital skills as they're essential in modern education and careers. Learn to use productivity tools, research effectively online, and practice digital safety. Take advantage of free online courses to supplement your learning.",
            "category": "academic",
            "tags": ["technology", "digital literacy", "online learning"]
        },
        {
            "tip_id": "tip_10",
            "title": "Making the Most of Your SHS Experience",
            "content": "Your Senior High School years are formative. Engage fully with your chosen program, participate in school activities, build relationships with teachers and peers, and maintain a balance between academics and personal development.",
            "category": "career",
            "tags": ["SHS", "experience", "development"]
        }
    ]

    for t_data in tips:
        existing = db.query(Tip).filter(Tip.tip_id == t_data["tip_id"]).first()
        if not existing:
            tip = Tip(**t_data)
            db.add(tip)

    db.commit()
    print("Tips seeded successfully!")


def seed_all():
    """Seed all initial data"""
    db = SessionLocal()
    try:
        print("Starting database seeding...")
        seed_quiz_questions(db)
        seed_tips(db)
        print("Database seeding completed successfully!")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    seed_all()
