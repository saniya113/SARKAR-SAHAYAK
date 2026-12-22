
import logging

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.rag.generator import generate_answer

router = APIRouter(prefix="/api/chat", tags=["AI Chatbot"])
logger = logging.getLogger(__name__)


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=1, max_length=2000)
    language: str = Field(default="English")


@router.post("/")
def chat_with_sarkar_sahayak(request: ChatRequest):
    try:
        result = generate_answer(
            request.question,
            request.language
        )

        return {
            "status": "success",
            "question": request.question,
            "answer": result["answer"],
            "sources": result["sources"],
            "schemes_used": result["schemes_used"]
        }

    except ValueError as exc:
        error_message = str(exc)

        if "GROQ_API_KEY is missing" in error_message:
            logger.error("Chatbot service is unavailable: Groq configuration is missing.")
            raise HTTPException(
                status_code=503,
                detail="The chatbot is temporarily unavailable. Please try again later."
            )

        logger.warning("Chatbot request validation failed: %s", error_message)
        raise HTTPException(
            status_code=400,
            detail="Please provide a valid chatbot question."
        )

    except Exception:
        logger.exception("Unexpected chatbot service failure.")

        raise HTTPException(
            status_code=500,
            detail="The chatbot could not process your request. Please try again later."
        )
