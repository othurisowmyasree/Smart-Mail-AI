import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


# ==========================================
# AI EMAIL ANALYSIS
# ==========================================
def analyze_email(email_text):

    prompt = f"""
You are an Intelligent Email Security Assistant.

Analyze the following email carefully.

Email:
{email_text}

Return ONLY valid JSON.

Format:

{{
    "summary":"Write exactly 3 bullet points using •",
    "purpose":"One line purpose of the email",
    "category":"Choose one: Work, Education, Banking, Shopping, Social, Security, Promotion, Personal, Other",
    "priority":"High, Medium or Low",
    "recommendation":"One short action for the user",

    "spam":"Spam or Not Spam",

    "phishing":"High Risk, Medium Risk or Low Risk",

    "confidence":"A percentage like 95%",

    "reason":"One short sentence explaining why you classified it this way."
}}

Rules:

1. Return ONLY JSON.
2. Do not write explanations outside JSON.
3. Summary should contain exactly 3 bullet points.
4. Confidence should be between 80% and 100%.
"""

    response = model.generate_content(prompt)

    text = response.text.strip()

    if text.startswith("```json"):
        text = text.replace("```json", "").replace("```", "").strip()

    elif text.startswith("```"):
        text = text.replace("```", "").replace("```", "").strip()

    try:
        return json.loads(text)

    except Exception:

        return {
            "summary": "• Unable to analyze this email.\n• AI response was not in JSON format.\n• Please try again.",

            "purpose": "Unknown",

            "category": "Other",

            "priority": "Medium",

            "recommendation": "Review manually.",

            "spam": "Unknown",

            "phishing": "Unknown",

            "confidence": "80%",

            "reason": "AI returned an unexpected response."
        }


# ==========================================
# TRANSLATE AI ANALYSIS
# ==========================================
def translate_text(text, language):

    prompt = f"""
Translate the following text into {language}.

Rules:

1. Keep the meaning exactly the same.
2. Do NOT summarize.
3. Do NOT remove emojis.
4. Return only the translated text.

Text:

{text}
"""

    response = model.generate_content(prompt)

    return response.text.strip()