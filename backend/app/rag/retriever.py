
import re

from app.database.connection import get_database


def retrieve_relevant_schemes(question: str, limit: int = 3):
    """
    Retrieve schemes by prioritizing an explicitly mentioned
    scheme name, then falling back to MongoDB text search.
    """

    db = get_database()

    if db is None:
        raise RuntimeError("Database is not connected.")

    if not question or not question.strip():
        return []

    collection = db.government_schemes

    projection = {
        "_id": 0,
        "scheme_id": 1,
        "scheme_name": 1,
        "description": 1,
        "eligibility": 1,
        "beneficiary_categories": 1,
        "beneficiary_types": 1,
        "required_documents": 1,
        "application_process": 1,
        "official_sources": 1,
        "verification_status": 1,
        "state": 1,
        "department": 1
    }

    try:
        # Normalize question for explicit scheme-name matching
        normalized_question = re.sub(
            r"[^a-z0-9]+",
            " ",
            question.lower()
        ).strip()

        # First: check whether the user explicitly named a scheme
        all_schemes = list(
            collection.find({}, projection)
        )

        for scheme in all_schemes:
            scheme_name = scheme.get("scheme_name", "")

            normalized_name = re.sub(
                r"[^a-z0-9]+",
                " ",
                scheme_name.lower()
            ).strip()

            if normalized_name and normalized_name in normalized_question:
                print(f"Exact scheme match: {scheme_name}")
                return [scheme]

        # Second: use MongoDB text search if no explicit name matches
        search_question = re.sub(
            r"[^\w\s]",
            " ",
            question
        )

        results = list(
            collection.find(
                {"$text": {"$search": search_question}},
                {
                    **projection,
                    "score": {"$meta": "textScore"}
                }
            )
            .sort([
                ("score", {"$meta": "textScore"})
            ])
            .limit(limit)
        )

        for scheme in results:
            scheme.pop("score", None)

        print(f"Retrieved {len(results)} relevant schemes.")

        return results

    except Exception as error:
        print(f"Scheme retrieval error: {error}")
        raise RuntimeError(
            f"Unable to retrieve schemes: {error}"
        ) from error
