
import os
from pathlib import Path

from dotenv import load_dotenv
from groq import Groq

from app.rag.retriever import retrieve_relevant_schemes


# Load environment variables from backend/.env
ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(ENV_PATH)

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-20b")


def generate_answer(question: str, language: str = "English"):

    # Validate language
    if language not in ["English", "Telugu", "Hindi"]:
        language = "English"

    # Validate API key
    if not GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is missing from backend/.env")

    # Validate question
    if not question or not question.strip():
        raise ValueError("Please enter a question.")

    # Step 1: Retrieve relevant schemes
    schemes = retrieve_relevant_schemes(question)

    if not schemes:
        return {
            "answer": "I could not find relevant information in the available government scheme database.",
            "sources": [],
            "schemes_used": []
        }

    # Step 2: Prepare scheme information
    context = ""

    for scheme in schemes:
        context += f"""
Scheme: {scheme.get('scheme_name', 'Not available')}
Description: {scheme.get('description', 'Not available')}
Eligibility: {scheme.get('eligibility', {})}
Beneficiary Categories: {scheme.get('beneficiary_categories', [])}
Required Documents: {scheme.get('required_documents', [])}
Application Process: {scheme.get('application_process', 'Not available')}
Verification Status: {scheme.get('verification_status', 'Not available')}
Official Sources: {scheme.get('official_sources', [])}
"""

    # Step 3: Connect to Groq
    client = Groq(api_key=GROQ_API_KEY)

    # Step 4: Generate an answer
    response = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[
            {
                "role": "system",
                "content": f"""
You are SARKAR SAHAYAK, an assistant for Andhra Pradesh government schemes.

Answer using only the supplied government scheme information.

Rules:
Rules:
1. Reply only in the selected language: {language}.
2. Use natural, grammatically correct Telugu or Hindi.
3. Preserve official scheme names and translate beneficiary categories accurately.
4. Use only facts explicitly available in the supplied government scheme information.
5. Never invent eligibility rules, pension amounts, benefits, deadlines or documents.
6. Never invent application procedures or claim that online applications are available unless the context confirms this.
7. If information is missing, clearly state that it is not available in the database.
8. Clearly distinguish verified information from provisional information.
9. Never claim that a user is officially eligible.
10. Include only official source links supplied in the context.
11. Explain the information in simple language.
"""
            },
            {
                "role": "user",
                "content": f"""
Selected language: {language}

User question:
{question}

Available government scheme information:
{context}

Answer the user's question based on this information.
"""
            }
        ],
        temperature=0.2
    )

    # Step 5: Extract the AI-generated answer
    answer = response.choices[0].message.content

    if not answer:
        answer = "Sorry, I could not generate an answer. Please try again."

    # Step 6: Collect official sources
    sources = []

    for scheme in schemes:
        official_sources = scheme.get("official_sources", [])

        if isinstance(official_sources, list):
            sources.extend(official_sources)
        elif official_sources:
            sources.append(official_sources)

    # Step 7: Return the result to chat.py
    return {
        "answer": answer,
        "sources": sources,
        "schemes_used": [
            scheme.get("scheme_name", "Unknown scheme")
            for scheme in schemes
        ]
    }
