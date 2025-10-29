from openai import OpenAI
from app.core.config import settings
from typing import List, Dict, Any
import json

client = OpenAI(api_key=settings.OPENAI_API_KEY)


class AIService:
    @staticmethod
    def generate_recommendation(answers: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Use OpenAI to generate career recommendation based on quiz answers
        """
        # Prepare the prompt with quiz answers
        prompt = """Based on the following student responses to a career assessment quiz,
provide a recommendation for which Senior High School (SHS) program in Ghana they should pursue.

Available programs:
- General Science
- General Arts
- Business
- Visual Arts
- Agriculture
- Home Economics

Student Responses:
"""
        for answer in answers:
            prompt += f"\nQuestion ID: {answer['question_id']}\n"
            prompt += f"Answer: {json.dumps(answer['answer'])}\n"

        prompt += """

Please analyze the responses and provide:
1. The recommended program (one of the six listed above)
2. A confidence score (0-100)
3. A detailed reasoning explaining why this program is the best fit

Respond in JSON format:
{
    "recommendation": "program name",
    "confidence_score": 85,
    "reasoning": "detailed explanation"
}
"""

        try:
            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "You are an expert career counselor for Ghanaian students helping them choose the right SHS program."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                response_format={"type": "json_object"}
            )

            result = json.loads(response.choices[0].message.content)
            return result
        except Exception as e:
            # Fallback to rule-based if AI fails
            print(f"AI service error: {e}")
            return AIService._fallback_recommendation(answers)

    @staticmethod
    def _fallback_recommendation(answers: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Fallback rule-based recommendation if AI fails
        """
        # Simple scoring based on subject ratings
        scores = {
            'General Science': 0,
            'General Arts': 0,
            'Business': 0,
            'Visual Arts': 0,
            'Agriculture': 0,
            'Home Economics': 0
        }

        # Find subject ratings answer
        for answer in answers:
            if answer['question_id'] == 'subjects' and isinstance(answer['answer'], dict):
                ratings = answer['answer']
                scores['General Science'] += ratings.get('Mathematics', 0) + ratings.get('Science', 0) + ratings.get('Physics', 0)
                scores['General Arts'] += ratings.get('English', 0) + ratings.get('History', 0) + ratings.get('Literature', 0)
                scores['Business'] += ratings.get('Business Studies', 0) + ratings.get('Economics', 0) + ratings.get('Accounting', 0)
                scores['Visual Arts'] += ratings.get('Visual Arts', 0)

        recommendation = max(scores, key=scores.get)
        confidence = int((scores[recommendation] / max(sum(scores.values()), 1)) * 100)

        return {
            "recommendation": recommendation,
            "confidence_score": confidence,
            "reasoning": f"Based on your subject ratings and interests, {recommendation} appears to be the best fit for your skills and preferences."
        }

    @staticmethod
    def chat_response(message: str, user_context: Dict[str, Any] = None) -> str:
        """
        Generate AI chatbot response
        """
        system_prompt = """You are EduPath AI, a friendly and supportive career guidance counselor for Ghanaian students.
You help students with:
- Career planning and SHS program selection
- Study tips and academic advice
- Mental health and stress management
- Understanding their interests and strengths

Be empathetic, encouraging, and provide practical advice tailored to the Ghanaian education system."""

        try:
            messages = [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": message}
            ]

            response = client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.8,
                max_tokens=500
            )

            return response.choices[0].message.content
        except Exception as e:
            print(f"AI chat error: {e}")
            return AIService._fallback_chat_response(message)

    @staticmethod
    def _fallback_chat_response(message: str) -> str:
        """
        Fallback rule-based chat response if AI fails
        """
        message_lower = message.lower()

        if any(word in message_lower for word in ['stress', 'anxiety', 'mental health', 'worried']):
            return "I understand you're feeling stressed. It's completely normal to feel this way. Remember to take breaks, talk to someone you trust, and practice self-care. Would you like some specific study tips or stress management techniques?"

        elif any(word in message_lower for word in ['program', 'science', 'arts', 'business']):
            return "Choosing the right SHS program is an important decision! I can help you explore different options. Have you taken our career assessment quiz yet? It can provide personalized recommendations based on your interests and strengths."

        elif any(word in message_lower for word in ['study', 'exam', 'learn']):
            return "Great that you're focused on your studies! Some effective study techniques include: creating a study schedule, using active recall, teaching concepts to others, and taking regular breaks. What subject are you working on?"

        else:
            return "I'm here to help you with career guidance, study tips, and support. Feel free to ask me about SHS programs, study strategies, or anything related to your education and future!"
