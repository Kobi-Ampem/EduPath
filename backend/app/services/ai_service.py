"""
AI Service using Google Gemini API with TF-IDF and Cosine Similarity

This module provides intelligent career recommendation for Ghanaian students using:
1. Google Gemini AI for natural language understanding and reasoning
2. TF-IDF (Term Frequency-Inverse Document Frequency) for text vectorization
3. Cosine Similarity for matching user profiles to program characteristics

The hybrid approach combines AI reasoning with mathematical similarity scoring
to provide more accurate and explainable recommendations.
"""

import google.generativeai as genai
from app.core.config import settings
from typing import List, Dict, Any, Tuple
import json
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np


# Configure Google Gemini API
genai.configure(api_key=settings.GOOGLE_API_KEY)


class AIService:
    # Program profiles for TF-IDF matching
    # Each profile describes the ideal student for that program
    PROGRAM_PROFILES = {
        'General Science': {
            'keywords': 'mathematics physics chemistry biology science laboratory experiments research analytical problem-solving calculations technology medicine engineering',
            'subjects': ['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology'],
            'interests': ['experiments', 'research', 'technology', 'medicine', 'problem-solving']
        },
        'General Arts': {
            'keywords': 'english literature history geography social studies language writing communication humanities debate public speaking creative writing',
            'subjects': ['English', 'History', 'Literature', 'Geography', 'Social Studies'],
            'interests': ['writing', 'reading', 'debate', 'public speaking', 'humanities']
        },
        'Business': {
            'keywords': 'business economics accounting finance entrepreneurship management marketing leadership organization money trading commerce',
            'subjects': ['Business Studies', 'Economics', 'Accounting', 'Mathematics'],
            'interests': ['entrepreneurship', 'leadership', 'management', 'finance', 'trading']
        },
        'Visual Arts': {
            'keywords': 'art drawing painting design creativity sculpture graphics illustration color visual aesthetic beauty crafts',
            'subjects': ['Visual Arts', 'Graphics Design', 'Creative Arts'],
            'interests': ['drawing', 'painting', 'design', 'creativity', 'crafts', 'aesthetics']
        },
        'Agriculture': {
            'keywords': 'farming agriculture plants animals environment nature crops livestock sustainability gardening rural food production',
            'subjects': ['Agriculture Science', 'Biology', 'Chemistry'],
            'interests': ['farming', 'environment', 'nature', 'sustainability', 'animals', 'plants']
        },
        'Home Economics': {
            'keywords': 'cooking nutrition food family care health textiles fashion home management catering hospitality wellness',
            'subjects': ['Home Economics', 'Food and Nutrition', 'Textiles'],
            'interests': ['cooking', 'nutrition', 'fashion', 'catering', 'family care', 'health']
        }
    }

    @staticmethod
    def _calculate_similarity_score(answers: List[Dict[str, Any]]) -> Dict[str, float]:
        """
        Calculate TF-IDF based similarity scores between user responses and program profiles.

        This function:
        1. Builds a text representation of user's interests, subjects, and goals
        2. Uses TF-IDF to convert text to numerical vectors
        3. Calculates cosine similarity between user profile and each program
        4. Returns similarity scores (0-100) for each program

        Args:
            answers: List of quiz answers from the user

        Returns:
            Dictionary mapping program names to similarity scores (0-100)
        """
        # Build user profile text from answers
        user_profile_parts = []

        for answer in answers:
            answer_value = answer.get('answer', '')

            # Handle different answer types
            if isinstance(answer_value, dict):
                # For subject ratings, include highly rated subjects
                for subject, rating in answer_value.items():
                    if isinstance(rating, (int, float)) and rating >= 3:
                        user_profile_parts.append(subject.lower())
            elif isinstance(answer_value, list):
                # For multiple choice answers
                user_profile_parts.extend([str(item).lower() for item in answer_value])
            elif isinstance(answer_value, str):
                # For text answers
                user_profile_parts.append(answer_value.lower())

        # Combine user profile
        user_profile = ' '.join(user_profile_parts)

        # Prepare documents for TF-IDF
        # Document 0 is user profile, documents 1-6 are program profiles
        documents = [user_profile]
        program_names = []

        for program, profile in AIService.PROGRAM_PROFILES.items():
            documents.append(profile['keywords'])
            program_names.append(program)

        # Calculate TF-IDF vectors
        try:
            vectorizer = TfidfVectorizer(
                max_features=100,
                stop_words='english',
                ngram_range=(1, 2)  # Consider both single words and two-word phrases
            )
            tfidf_matrix = vectorizer.fit_transform(documents)

            # Calculate cosine similarity between user (doc 0) and each program (docs 1-6)
            user_vector = tfidf_matrix[0:1]
            program_vectors = tfidf_matrix[1:]

            similarities = cosine_similarity(user_vector, program_vectors)[0]

            # Convert to percentage scores (0-100)
            similarity_scores = {}
            for i, program in enumerate(program_names):
                # Scale from [0,1] to [0,100] and round to 2 decimal places
                similarity_scores[program] = round(float(similarities[i] * 100), 2)

            return similarity_scores

        except Exception as e:
            print(f"TF-IDF calculation error: {e}")
            # Return equal scores if calculation fails
            return {program: 50.0 for program in program_names}

    @staticmethod
    def generate_recommendation(answers: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Generate career recommendation using Google Gemini AI + TF-IDF similarity.

        This hybrid approach:
        1. Uses TF-IDF/cosine similarity for mathematical matching
        2. Uses Google Gemini AI for natural language reasoning
        3. Combines both scores for final recommendation
        4. Provides explainable results with multiple confidence metrics

        Args:
            answers: List of quiz answers with question_id and answer fields

        Returns:
            Dictionary with:
            - recommendation: Recommended SHS program
            - confidence_score: Overall confidence (0-100)
            - similarity_score: TF-IDF similarity score (0-100)
            - ai_confidence: AI's confidence in recommendation (0-100)
            - reasoning: Detailed explanation of the recommendation
        """
        # Step 1: Calculate TF-IDF similarity scores
        similarity_scores = AIService._calculate_similarity_score(answers)
        top_similarity_program = max(similarity_scores, key=similarity_scores.get)
        top_similarity_score = similarity_scores[top_similarity_program]

        # Step 2: Prepare prompt for Gemini AI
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

        prompt += f"""

TF-IDF Analysis Results:
The mathematical similarity analysis suggests: {top_similarity_program} (similarity score: {top_similarity_score:.1f}%)

All similarity scores:
"""
        for program, score in sorted(similarity_scores.items(), key=lambda x: x[1], reverse=True):
            prompt += f"- {program}: {score:.1f}%\n"

        prompt += """
Please analyze the responses and provide:
1. The recommended program (one of the six listed above)
2. Your AI confidence score (0-100) in this recommendation
3. A detailed reasoning explaining why this program is the best fit, considering both the mathematical similarity scores and the qualitative aspects of the student's responses

Respond in JSON format:
{
    "recommendation": "program name",
    "ai_confidence": 85,
    "reasoning": "detailed explanation mentioning both quantitative (similarity scores) and qualitative factors"
}
"""

        try:
            # Use Gemini 2.0 Flash for generation
            model = genai.GenerativeModel('gemini-2.0-flash-exp')

            response = model.generate_content(
                prompt,
                generation_config=genai.types.GenerationConfig(
                    temperature=0.1,
                    max_output_tokens=1000,
                )
            )

            # Extract JSON from response
            response_text = response.text.strip()

            # Handle markdown code blocks if present
            if response_text.startswith('```'):
                # Remove markdown code block markers
                response_text = response_text.split('```')[1]
                if response_text.startswith('json'):
                    response_text = response_text[4:]
                response_text = response_text.strip()

            ai_result = json.loads(response_text)

            # Step 3: Combine AI and similarity scores
            # Weight: 60% similarity score + 40% AI confidence
            recommended_program = ai_result['recommendation']
            ai_confidence = ai_result.get('ai_confidence', 70)
            program_similarity = similarity_scores.get(recommended_program, 50)

            # Calculate combined confidence score
            combined_confidence = int(0.6 * program_similarity + 0.4 * ai_confidence)

            return {
                "recommendation": recommended_program,
                "confidence_score": combined_confidence,
                "similarity_score": round(program_similarity, 2),
                "ai_confidence": ai_confidence,
                "similarity_scores": similarity_scores,  # All program scores for transparency
                "reasoning": ai_result.get('reasoning', 'Recommendation based on your interests and aptitudes.')
            }

        except Exception as e:
            # Fallback to rule-based + similarity if AI fails
            print(f"Google Gemini AI service error: {e}")
            return AIService._fallback_recommendation(answers, similarity_scores)

    @staticmethod
    def _fallback_recommendation(
        answers: List[Dict[str, Any]],
        similarity_scores: Dict[str, float] = None
    ) -> Dict[str, Any]:
        """
        Fallback rule-based recommendation if AI fails.
        Uses TF-IDF similarity scores if available, otherwise pure rule-based.

        Args:
            answers: List of quiz answers
            similarity_scores: Pre-calculated similarity scores (optional)

        Returns:
            Dictionary with recommendation details
        """
        # If similarity scores provided, use them
        if similarity_scores:
            recommendation = max(similarity_scores, key=similarity_scores.get)
            confidence = int(similarity_scores[recommendation])

            return {
                "recommendation": recommendation,
                "confidence_score": confidence,
                "similarity_score": confidence,
                "ai_confidence": confidence,
                "similarity_scores": similarity_scores,
                "reasoning": f"Based on TF-IDF similarity analysis, {recommendation} matches your profile with {confidence}% similarity. This program aligns well with your interests and subject preferences."
            }

        # Pure rule-based fallback (original logic)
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
            "similarity_score": confidence,
            "ai_confidence": confidence,
            "reasoning": f"Based on your subject ratings and interests, {recommendation} appears to be the best fit for your skills and preferences."
        }

    @staticmethod
    def chat_response(
        message: str,
        user_context: Dict[str, Any] = None,
        conversation_history: List[Dict[str, str]] = None
    ) -> str:
        """
        Generate AI chatbot response using Google Gemini 2.0 Flash with conversation memory.

        Enhanced features:
        - Conversation memory (remembers last 10 messages)
        - User context awareness (quiz results, recommended program)
        - Better error handling with detailed messages

        Args:
            message: User's current message
            user_context: Optional user data (name, recommended_program, quiz_results, etc.)
            conversation_history: List of recent messages [{"role": "user"/"bot", "message": "..."}]

        Returns:
            AI-generated response string
        """
        system_prompt = """You are EduPath AI, a friendly and supportive career guidance counselor for Ghanaian students.

Your personality:
- Warm, empathetic, and encouraging
- Professional but approachable
- Patient and understanding
- Culturally aware of Ghanaian education system

You help students with:
- Career planning and SHS program selection
- Study tips and academic advice
- Mental health and stress management
- Understanding their interests and strengths
- Subject-specific guidance
- Exam preparation strategies

Guidelines:
- Keep responses concise but helpful (2-4 paragraphs maximum)
- Use the student's name if you know it
- Reference their quiz results or recommended program when relevant
- Provide practical, actionable advice
- Be supportive during stressful times
- Ask follow-up questions to better understand their needs"""

        try:
            # Build context-aware conversation
            messages = []

            # Add user context if available
            context_info = ""
            if user_context:
                if user_context.get('name'):
                    context_info += f"Student Name: {user_context['name']}\n"
                if user_context.get('recommended_program'):
                    context_info += f"Recommended SHS Program: {user_context['recommended_program']}\n"
                if user_context.get('confidence_score'):
                    context_info += f"Recommendation Confidence: {user_context['confidence_score']}%\n"
                if user_context.get('reasoning'):
                    context_info += f"Recommendation Reasoning: {user_context['reasoning']}\n"

                if context_info:
                    context_info = f"\n--- Student Profile ---\n{context_info}--- End Profile ---\n"

            # Add conversation history (last 10 messages for context)
            conversation_context = ""
            if conversation_history and len(conversation_history) > 0:
                conversation_context = "\n--- Recent Conversation ---\n"
                # Limit to last 10 messages to avoid token limit
                recent_history = conversation_history[-10:]
                for msg in recent_history:
                    role = "Student" if msg['role'] == 'user' else "EduPath AI"
                    conversation_context += f"{role}: {msg['message']}\n"
                conversation_context += "--- End Conversation ---\n\n"

            # Combine everything into the prompt
            full_prompt = system_prompt + context_info + conversation_context
            full_prompt += f"\nStudent: {message}\n\nEduPath AI:"

            # Use Gemini 2.0 Flash
            model = genai.GenerativeModel('gemini-2.0-flash-exp')

            response = model.generate_content(
                full_prompt,
                generation_config=genai.types.GenerationConfig(
                    temperature=0.8,  # Creative but focused
                    max_output_tokens=600,  # Increased for better responses
                    top_p=0.95,
                    top_k=40,
                )
            )

            # Extract and return response
            if response and response.text:
                return response.text.strip()
            else:
                raise ValueError("Empty response from Gemini API")

        except Exception as e:
            # Detailed error logging
            error_type = type(e).__name__
            error_message = str(e)
            print(f"Google Gemini chat error [{error_type}]: {error_message}")

            # More informative fallback
            return AIService._fallback_chat_response(message, error_details=f"{error_type}: {error_message}")

    @staticmethod
    def chat_response_stream(
        message: str,
        user_context: Dict[str, Any] = None,
        conversation_history: List[Dict[str, str]] = None
    ):
        """
        Generate streaming AI chatbot response using Google Gemini 2.0 Flash.

        This allows real-time message streaming for better UX.

        Args:
            message: User's current message
            user_context: Optional user data
            conversation_history: List of recent messages

        Yields:
            Chunks of the response text as they're generated
        """
        system_prompt = """You are EduPath AI, a friendly and supportive career guidance counselor for Ghanaian students.

Your personality:
- Warm, empathetic, and encouraging
- Professional but approachable
- Patient and understanding
- Culturally aware of Ghanaian education system

You help students with:
- Career planning and SHS program selection
- Study tips and academic advice
- Mental health and stress management
- Understanding their interests and strengths

Guidelines:
- Keep responses concise but helpful (2-4 paragraphs maximum)
- Use the student's name if you know it
- Reference their quiz results when relevant
- Provide practical, actionable advice"""

        try:
            # Build context (same as non-streaming version)
            context_info = ""
            if user_context:
                if user_context.get('name'):
                    context_info += f"Student Name: {user_context['name']}\n"
                if user_context.get('recommended_program'):
                    context_info += f"Recommended Program: {user_context['recommended_program']}\n"

                if context_info:
                    context_info = f"\n--- Student Profile ---\n{context_info}--- End Profile ---\n"

            # Add conversation history
            conversation_context = ""
            if conversation_history and len(conversation_history) > 0:
                conversation_context = "\n--- Recent Conversation ---\n"
                recent_history = conversation_history[-10:]
                for msg in recent_history:
                    role = "Student" if msg['role'] == 'user' else "EduPath AI"
                    conversation_context += f"{role}: {msg['message']}\n"
                conversation_context += "--- End Conversation ---\n\n"

            full_prompt = system_prompt + context_info + conversation_context
            full_prompt += f"\nStudent: {message}\n\nEduPath AI:"

            # Use Gemini 2.0 Flash with streaming
            model = genai.GenerativeModel('gemini-2.0-flash-exp')

            response = model.generate_content(
                full_prompt,
                generation_config=genai.types.GenerationConfig(
                    temperature=0.8,
                    max_output_tokens=600,
                    top_p=0.95,
                    top_k=40,
                ),
                stream=True  # Enable streaming
            )

            # Stream chunks as they arrive
            for chunk in response:
                if chunk.text:
                    yield chunk.text

        except Exception as e:
            error_type = type(e).__name__
            error_message = str(e)
            print(f"Google Gemini streaming error [{error_type}]: {error_message}")

            # Yield fallback response
            yield AIService._fallback_chat_response(message, error_details=f"{error_type}: {error_message}")

    @staticmethod
    def _fallback_chat_response(message: str, error_details: str = None) -> str:
        """
        Fallback rule-based chat response if AI fails.

        Args:
            message: User's message
            error_details: Optional error information for logging

        Returns:
            Rule-based response string
        """
        message_lower = message.lower()

        if any(word in message_lower for word in ['stress', 'anxiety', 'mental health', 'worried', 'depressed']):
            return "I understand you're feeling stressed. It's completely normal to feel this way. Remember to take breaks, talk to someone you trust, and practice self-care. Would you like some specific study tips or stress management techniques?"

        elif any(word in message_lower for word in ['program', 'science', 'arts', 'business']):
            return "Choosing the right SHS program is an important decision! I can help you explore different options. Have you taken our career assessment quiz yet? It can provide personalized recommendations based on your interests and strengths."

        elif any(word in message_lower for word in ['study', 'exam', 'learn', 'prepare']):
            return "Great that you're focused on your studies! Some effective study techniques include: creating a study schedule, using active recall, teaching concepts to others, and taking regular breaks. What subject are you working on?"

        else:
            return "I'm here to help you with career guidance, study tips, and support. Feel free to ask me about SHS programs, study strategies, or anything related to your education and future!"
