
from datetime import datetime, timezone
from app.database.connection import connect_db

db = connect_db()

scheme = {
    "scheme_id": "AP_POST_MATRIC_001",
    "scheme_name": "Andhra Pradesh Post-Matric Scholarship (RTF/MTF)",
    "state": "Andhra Pradesh",
    "department": "Social Welfare Department and concerned welfare departments",
    "category": "Education and Scholarship",
    "description": (
        "Post-Matric Scholarship providing eligible students "
        "with tuition fee reimbursement and maintenance support."
    ),
    "beneficiary_categories": [
        "SC",
        "ST",
        "BC",
        "EBC",
        "Kapu",
        "Minority",
        "Differently Abled"
    ],
    "eligibility": {
        "common_conditions": [
            "Student must belong to an eligible social category.",
            "Student must pursue ITI, Polytechnic, Degree or higher studies.",
            "Family annual income must not exceed Rs. 2.50 lakh.",
            "Minimum 75 percent aggregate attendance is required for scholarship release.",
            "Private or deemed university students are excluded.",
            "Correspondence and distance education students are excluded.",
            "Management and spot quota admissions are excluded."
        ],
        "additional_conditions": [
            "Family landholding and property restrictions apply.",
            "Government employee and pensioner restrictions apply, with the stated sanitary-worker exception.",
            "Four-wheeler ownership restrictions apply, with stated taxi, tractor and auto exceptions.",
            "Income-tax payer restrictions apply."
        ],
        "assessment_rules": {
            "supported_categories": [
                "SC",
                "ST",
                "BC",
                "EBC",
                "Kapu",
                "Minority",
                "Differently Abled"
            ],
            "maximum_annual_family_income": 250000,
            "minimum_attendance_percentage": 75,
            "eligible_course_levels": [
                "ITI",
                "Polytechnic",
                "Degree",
                "Postgraduate",
                "Other eligible higher studies"
            ],
            "excluded_institutions": [
                "Private University",
                "Deemed University"
            ],
            "excluded_study_modes": [
                "Correspondence",
                "Distance Education"
            ],
            "excluded_admission_quotas": [
                "Management",
                "Spot"
            ],
            "verification_status": "Provisional - verify current rules and applicable category-specific GOs"
        }
    },
    "benefits": {
        "description": "Tuition fee reimbursement (RTF) and maintenance support (MTF).",
        "amount": None,
        "amount_verification": "Refer to current official guidelines"
    },
    "required_documents": [
        "Caste certificate",
        "Income certificate",
        "Aadhaar card",
        "Nativity certificate",
        "Qualifying examination certificate",
        "Bank account details"
    ],
    "application_process": "Apply through the official JnanaBhumi portal, subject to current application rules.",
    "official_sources": [
        {
            "title": "Andhra Pradesh JnanaBhumi Portal",
            "url": "https://jnanabhumi.ap.gov.in/",
            "source_type": "Official Government Portal"
        }
    ],
    "verification_status": "Provisional - current rules require verification",
    "last_verified": datetime.now(timezone.utc)
}

result = db.government_schemes.update_one(
    {"scheme_id": scheme["scheme_id"]},
    {"$set": scheme},
    upsert=True
)

print("Post-Matric Scholarship record saved successfully!")
print("Matched:", result.matched_count)
print("Inserted:", result.upserted_id is not None)
