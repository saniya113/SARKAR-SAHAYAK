
from app.database.connection import connect_db

# Connect to MongoDB Atlas
db = connect_db()

# Create government_schemes collection
if "government_schemes" not in db.list_collection_names():
    db.create_collection("government_schemes")
    print("government_schemes collection created!")
else:
    print("government_schemes collection already exists!")

# Create a unique index for scheme IDs
db.government_schemes.create_index(
    "scheme_id",
    unique=True
)

# Create a text index for scheme searching
db.government_schemes.create_index([
    ("scheme_name", "text"),
    ("description", "text")
])

print("Scheme database indexes created successfully!")

from datetime import datetime, timezone

# First Andhra Pradesh government scheme record
ntr_bharosa = {
    "scheme_id": "AP_NTR_BHAROSA_001",
    "scheme_name": "NTR Bharosa Pension Scheme",
    "state": "Andhra Pradesh",
    "department": "Department of Rural Development",
    "category": "Social Security and Pension",

    "description": (
        "A social security pension scheme of the "
        "Government of Andhra Pradesh for eligible "
        "senior citizens and vulnerable groups."
    ),

    "beneficiary_categories": [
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

    "eligibility": {
        "common_conditions": [
            "Applicant should belong to a BPL family "
            "holding a white ration card.",
            "Applicant should be a local resident "
            "of the district.",
            "Applicant should not receive another "
            "pension scheme."
        ],
        "note": "Category-specific conditions also apply."
    },

    "benefits": {
        "description": "Monthly social security pension.",
        "amount": None,
        "amount_verification": "Pending current government order"
    },

    "required_documents": [
        "Identity proof",
        "White ration card",
        "Residence proof",
        "Category-specific supporting documents"
    ],

    "application_process": (
        "Refer to the official NTR Bharosa portal "
        "and local sanctioning authority."
    ),

    "official_sources": [
        {
            "title": "NTR Bharosa Official Portal",
            "url": "https://sspensions.ap.gov.in/ssp/home/about",
            "source_type": "Official Government Portal"
        }
    ],

    "verification_status": "Needs current GO verification",

    "last_verified": datetime.now(timezone.utc)
}

# Avoid inserting duplicate records
result = db.government_schemes.update_one(
    {"scheme_id": ntr_bharosa["scheme_id"]},
    {"$set": ntr_bharosa},
    upsert=True
)

print("NTR Bharosa scheme record saved!")
print("Record ID:", result.upserted_id or "Existing record updated")
