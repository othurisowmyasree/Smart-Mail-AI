from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from gmail_service import get_emails
from summarizer import analyze_email, translate_text
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==============================
# Request Models
# ==============================

class EmailRequest(BaseModel):
    email: str


class TranslateRequest(BaseModel):
    text: str
    language: str


# ==============================
# Gmail API
# ==============================

@app.get("/emails")
def emails():
    return get_emails()


# ==============================
# AI Email Analysis
# ==============================

@app.post("/summarize")
def summarize(data: EmailRequest):
    return analyze_email(data.email)


# ==============================
# Translation API
# ==============================

@app.post("/translate")
def translate(data: TranslateRequest):

    translated = translate_text(
        data.text,
        data.language
    )

    return {
        "translated_text": translated
    }