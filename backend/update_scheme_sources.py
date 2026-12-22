
from datetime import datetime, timezone
from app.database.connection import connect_db

db = connect_db()

result = db.government_schemes.update_one(
    {"scheme_id": "AP_NTR_BHAROSA_001"},
    {
        "$set": {
            "official_sources": [
                {
                    "title": "NTR Bharosa Official Portal",
                    "url": "https://sspensions.ap.gov.in/SSP/Home/About",
                    "source_type": "Official Government Portal"
                },
                {
                    "title": "G.O.Ms.No.43 dated 13-06-2024",
                    "url": "https://sspensions.ap.gov.in/SSP/Documents/GO%20MS%2043%2013.06.2024.pdf",
                    "source_type": "Government Order"
                }
            ],
            "verification_status": "Partially verified - check for later amendments",
            "last_verified": datetime.now(timezone.utc)
        }
    }
)

if result.matched_count:
    print("Official sources added successfully!")
else:
    print("Scheme record not found!")

