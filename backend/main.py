import os
import json

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List
from dotenv import load_dotenv
from google import genai


# ---------------------------------------
# Load environment variables
# ---------------------------------------

load_dotenv()


# ---------------------------------------
# Request model
# ---------------------------------------

class PromptRequest(BaseModel):
    prompt: str


# ---------------------------------------
# Teaching game schema (enforced on Gemini's output)
# ---------------------------------------

class GameTheme(BaseModel):
    mascot_emoji: str = Field(description="A single emoji that fits the topic, e.g. a leaf for plants")
    primary_color: str = Field(description="Hex color, e.g. #4F46E5")
    accent_color: str = Field(description="Hex color, e.g. #FBBF24")
    tagline: str = Field(description="Short exciting one-liner for the game's title screen")


class QuizQuestion(BaseModel):
    question_number: int
    question: str
    options: List[str]
    correct_answer: str
    explanation: str
    hint: str = Field(description="A gentle nudge that doesn't give away the answer")
    points: int


class TeachingGame(BaseModel):
    game_title: str
    subject: str
    topic: str
    education_level: str
    class_name: str
    instructions: str
    theme: GameTheme
    questions: List[QuizQuestion]


# ---------------------------------------
# Create FastAPI application
# ---------------------------------------

app = FastAPI(
    title="EduLead AI API",
    description="Backend API for the EduLead AI prototype",
    version="1.0.0"
)


# ---------------------------------------
# Allow React frontend to communicate
# ---------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------
# Gemini API configuration
# ---------------------------------------

gemini_api_key = os.getenv("GEMINI_API_KEY")


if not gemini_api_key:
    print("WARNING: GEMINI_API_KEY is not configured.")


client = (
    genai.Client(api_key=gemini_api_key)
    if gemini_api_key
    else None
)


# ---------------------------------------
# Home endpoint
# ---------------------------------------

@app.get("/")
def home():
    return {
        "message": "EduLead AI backend is running!",
        "status": "success"
    }


# ---------------------------------------
# Health check
# ---------------------------------------

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


# ---------------------------------------
# Generate Lesson Plan
# ---------------------------------------

@app.post("/generate-lesson-plan")
def generate_lesson_plan(request: PromptRequest):

    if not client:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured."
        )

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=request.prompt,
            config={
                "response_mime_type": "application/json"
            }
        )

        return {
            "success": True,
            "lesson_plan": response.text
        }

    except Exception as error:
        print("ERROR GENERATING LESSON PLAN:")
        print(repr(error))
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


# ---------------------------------------
# Generate School Notice
# ---------------------------------------

@app.post("/generate-notice")
def generate_notice(request: PromptRequest):

    if not client:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured."
        )

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=request.prompt,
            config={
                "response_mime_type": "application/json"
            }
        )

        response_text = response.text.strip()

        if response_text.startswith("```"):
            response_text = response_text.replace("```json", "")
            response_text = response_text.replace("```", "")
            response_text = response_text.strip()

        notice_data = json.loads(response_text)

        return {
            "success": True,
            "notice": notice_data
        }

    except Exception as error:
        print("ERROR GENERATING NOTICE:")
        print(repr(error))
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


# ---------------------------------------
# Generate Meeting Agenda
# ---------------------------------------

@app.post("/generate-meeting-agenda")
def generate_meeting_agenda(request: PromptRequest):

    if not client:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured."
        )

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=request.prompt,
            config={
                "response_mime_type": "application/json"
            }
        )

        response_text = response.text.strip()

        if response_text.startswith("```"):
            response_text = response_text.replace("```json", "")
            response_text = response_text.replace("```", "")
            response_text = response_text.strip()

        agenda_data = json.loads(response_text)

        return {
            "success": True,
            "agenda": agenda_data
        }

    except Exception as error:
        print("ERROR GENERATING MEETING AGENDA:")
        print(repr(error))
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


# ---------------------------------------
# Generate Teaching Game
# ---------------------------------------

@app.post("/generate-teaching-game")
def generate_teaching_game(request: PromptRequest):

    if not client:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured."
        )

    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=request.prompt,
            config={
                "response_mime_type": "application/json",
                "response_schema": TeachingGame
            }
        )

        response_text = response.text.strip()

        # Safety net — response_schema should already return clean JSON
        if response_text.startswith("```"):
            response_text = response_text.replace("```json", "")
            response_text = response_text.replace("```", "")
            response_text = response_text.strip()

        game_data = json.loads(response_text)

        return {
            "success": True,
            "game": game_data
        }

    except Exception as error:
        print("ERROR GENERATING TEACHING GAME:")
        print(repr(error))
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
# ---------------------------------------
# Generate Test Questions
# ---------------------------------------

@app.post("/generate-test-questions")
def generate_test_questions(request: PromptRequest):

    if not client:

        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured."
        )

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=request.prompt,
            config={
                "response_mime_type": "application/json"
            }
        )

        response_text = response.text.strip()


        # ---------------------------------------
        # Remove Markdown code fences if Gemini
        # returns them
        # ---------------------------------------

        if response_text.startswith("```"):

            response_text = response_text.replace(
                "```json",
                ""
            )

            response_text = response_text.replace(
                "```",
                ""
            )

            response_text = response_text.strip()


        # ---------------------------------------
        # Convert Gemini JSON response
        # into Python dictionary
        # ---------------------------------------

        test_data = json.loads(response_text)


        # ---------------------------------------
        # Send test back to React
        # ---------------------------------------

        return {
            "success": True,
            "test": test_data
        }


    except Exception as error:

        print("ERROR GENERATING TEST QUESTIONS:")
        print(repr(error))

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

@app.post("/generate-staff-duty-roster")
def generate_staff_duty_roster(request: PromptRequest):
    if not client:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured."
        )
    try:
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=request.prompt,
            config={
                "response_mime_type": "application/json"
            }
        )
        response_text = response.text.strip()

        if response_text.startswith("```"):
            response_text = response_text.replace("```json", "")
            response_text = response_text.replace("```", "")
            response_text = response_text.strip()

        roster_data = json.loads(response_text)

        return {
            "success": True,
            "roster": roster_data
        }
    except Exception as error:
        print("ERROR GENERATING STAFF DUTY ROSTER:")
        print(repr(error))
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )