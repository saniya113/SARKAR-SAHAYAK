
from app.database.connection import connect_db

db = connect_db()

rules = {
    "supported_categories": [
        "Old Age",
        "Widow",
        "Disabled Persons",
        "Weavers",
        "Fishermen",
        "Single Women",
        "Toddy Tappers",
        "Transgender Persons",
        "Traditional Cobblers",
        "Dappu Artists"
    ],
    "requires_white_ration_card": True,
    "requires_local_residency": True,
    "disallow_other_pension": True,
    "age_rule": "Not yet verified",
    "verification_status": "Provisional - verify current government orders"
}

result = db.government_schemes.update_one(
    {"scheme_id": "AP_NTR_BHAROSA_001"},
    {
        "$set": {
            "eligibility.assessment_rules": rules
        }
    }
)

if result.matched_count:
    print("Structured eligibility rules added successfully!")
else:
    print("NTR Bharosa scheme record not found!")

