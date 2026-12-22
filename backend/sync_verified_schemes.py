"""Idempotently upsert the three verified scheme records.

This script uses stable scheme IDs, so rerunning it updates the existing record
instead of creating duplicates. Values marked provisional or pending require
confirmation against the latest government notification before being treated as
final eligibility rules.
"""

from datetime import datetime, timezone

from app.database.connection import connect_db


NOW = datetime.now(timezone.utc)

SCHEMES = [
    {
        "scheme_id": "AP_NTR_BHAROSA_001",
        "scheme_name": "NTR Bharosa Pension Scheme",
        "state": "Andhra Pradesh",
        "department": "Panchayat Raj and Rural Development Department",
        "category": "Social Security and Pension",
        "description": (
            "Andhra Pradesh social security pensions for eligible persons in "
            "the notified pension categories."
        ),
        "beneficiary_categories": [
            "Old Age",
            "Widow",
            "Disabled Persons",
            "Weavers",
            "Fishermen",
            "Single Women",
            "Toddy Tappers",
            "ART (PLHIV) Persons",
            "Traditional Cobblers",
            "Transgender Persons",
            "Dappu Artists",
            "Chronic Disease Pensioners",
        ],
        "eligibility": {
            "common_conditions": [
                "Below Poverty Line (BPL) status is a fundamental eligibility criterion.",
                "Category-specific inclusion and exclusion conditions apply.",
                "Current sanctioning and verification procedures must be confirmed with the official department.",
            ],
            "assessment_rules": {
                "supported_categories": [
                    "Old Age", "Widow", "Disabled Persons", "Weavers", "Fishermen",
                    "Single Women", "Toddy Tappers", "ART (PLHIV) Persons",
                    "Traditional Cobblers", "Transgender Persons", "Dappu Artists",
                    "Chronic Disease Pensioners",
                ],
                "age_rule": "Pending verification against the latest category-specific government orders.",
                "verification_status": "Provisional - category-specific rules require current GO verification",
            },
            "note": "The application must not be treated as an official eligibility decision.",
        },
        "benefits": {
            "description": "Monthly social security pension.",
            "amount": "Category-dependent: Rs. 4,000, Rs. 6,000 or Rs. 10,000 per month under G.O.Ms.No.43 dated 13-06-2024.",
            "amount_verification": "Verify category and later amendments before relying on the amount.",
        },
        "required_documents": [
            "Identity proof",
            "BPL / white ration card or other notified poverty-status record",
            "Residence proof",
            "Category-specific supporting documents",
        ],
        "application_process": "Use the official NTR Bharosa portal or contact the local sanctioning authority. Current application steps require confirmation from the department.",
        "official_sources": [
            {
                "title": "NTR Bharosa Official Portal",
                "url": "https://sspensions.ap.gov.in/ssp/home/about",
                "source_type": "Official Government Portal",
            },
            {
                "title": "G.O.Ms.No.43 dated 13-06-2024",
                "url": "https://sspensions.ap.gov.in/SSP/Documents/GO%20MS%2043%2013.06.2024.pdf",
                "source_type": "Government Order",
            },
        ],
        "verification_status": "Partially verified - category-specific rules and later amendments require review",
        "last_verified": NOW,
    },
    {
        "scheme_id": "AP_POST_MATRIC_001",
        "scheme_name": "Andhra Pradesh Post-Matric Scholarship (RTF/MTF)",
        "state": "Andhra Pradesh",
        "department": "Social Welfare Department and concerned welfare departments",
        "category": "Education and Scholarship",
        "description": "Post-Matric Scholarship support through Reimbursement of Tuition Fee (RTF) and Maintenance Fee (MTF) for eligible students.",
        "beneficiary_categories": ["SC", "ST", "BC", "EBC (other than Kapu)", "Kapu", "Minority", "Differently Abled"],
        "eligibility": {
            "common_conditions": [
                "The student must belong to an eligible notified category.",
                "The student must be enrolled in an eligible post-matric course.",
                "Income, attendance, institution, course, local nativity and exclusion conditions apply under current government orders.",
            ],
            "assessment_rules": {
                "supported_categories": ["SC", "ST", "BC", "EBC", "EBC (other than Kapu)", "Kapu", "Minority", "Differently Abled"],
                "maximum_annual_family_income": 250000,
                "minimum_attendance_percentage": 75,
                "eligible_course_levels": ["ITI", "Polytechnic", "Degree", "Postgraduate", "Other eligible higher studies"],
                "excluded_institutions": ["Private University", "Deemed University"],
                "excluded_study_modes": ["Correspondence", "Distance Education"],
                "excluded_admission_quotas": ["Management", "Spot"],
                "verification_status": "Provisional - verify current rules and applicable category-specific GOs",
            },
            "note": "The listed assessment values are preliminary and do not replace current JnanaBhumi rules or official verification.",
        },
        "benefits": {
            "description": "RTF reimburses eligible fees and MTF provides maintenance support as notified.",
            "amount": None,
            "amount_verification": "Current fee and maintenance amounts vary by course/category and require official verification.",
        },
        "required_documents": [
            "Caste / community certificate",
            "Income certificate or eligible rice-card record",
            "Aadhaar details",
            "Nativity / local status details",
            "Qualifying examination certificate",
            "Bank account details",
        ],
        "application_process": "Collect the JnanaBhumi Scholarship Application Form from the college and apply through the official JnanaBhumi process, subject to current application rules.",
        "official_sources": [
            {
                "title": "JnanaBhumi Official Portal",
                "url": "https://jnanabhumi.ap.gov.in/",
                "source_type": "Official Government Portal",
            },
            {
                "title": "JnanaBhumi Scholarship Application Form",
                "url": "https://jnanabhumi.ap.gov.in/downloads/Jnanabhumi_Application.pdf",
                "source_type": "Official Application Form",
            },
        ],
        "verification_status": "Partially verified - current academic-year rules and category-specific GOs require review",
        "last_verified": NOW,
    },
    {
        "scheme_id": "AP_ANNADATA_SUKHIBHAVA_001",
        "scheme_name": "Annadata Sukhibhava - PM KISAN",
        "state": "Andhra Pradesh",
        "department": "Agriculture and Cooperation Department, Government of Andhra Pradesh",
        "category": "Agriculture and Farmer Income Support",
        "description": "Andhra Pradesh farmer-family financial assistance implemented alongside the PM-KISAN component.",
        "beneficiary_categories": ["Land Owner Farmer Families", "ROFR Land Cultivators", "Landless Tenant Farmer Families"],
        "eligibility": {
            "common_conditions": [
                "The operational guidelines identify land owner farmer families, ROFR land cultivators and landless tenant farmer families as beneficiary groups.",
                "Land, family, verification and exclusion conditions apply under the current operational guidelines.",
                "PM-KISAN eligibility and exclusions apply to its central component.",
            ],
            "assessment_rules": {
                "supported_categories": ["Landowner Farmer", "ROFR Land Cultivator", "Landless Cultivator"],
                "verification_status": "Provisional - verify current operational guidelines and beneficiary validation status",
            },
            "note": "This record does not make an official eligibility determination.",
        },
        "benefits": {
            "description": "Financial assistance of Rs. 20,000 per farmer family per year is stated in the AP operational guidelines, including the Rs. 6,000 PM-KISAN component.",
            "amount": 20000,
            "amount_verification": "Verify the current financial year, instalment schedule and beneficiary status on the official portals.",
        },
        "required_documents": [
            "Identity / Aadhaar details",
            "Cultivable land records, where applicable",
            "ROFR land document, where applicable",
            "Tenant cultivation / CCRC record, where applicable",
            "Bank account details for benefit transfer",
        ],
        "application_process": "Use the official Annadata Sukhibhava portal or seek assistance from the local Agriculture Department / Rythu Seva Kendram. Current enrolment and validation steps require official confirmation.",
        "official_sources": [
            {
                "title": "Annadata Sukhibhava Official Portal",
                "url": "https://annadathasukhibhava.ap.gov.in/",
                "source_type": "Official Government Portal",
            },
            {
                "title": "Tirupati District Agriculture Department - Annadatha Sukhibhava",
                "url": "https://tirupati.ap.gov.in/agriculture/",
                "source_type": "Government of Andhra Pradesh District Portal",
            },
            {
                "title": "PM-KISAN Official Portal",
                "url": "https://pmkisan.gov.in/",
                "source_type": "Government of India Portal",
            },
        ],
        "verification_status": "Partially verified - current state operational guidelines and beneficiary validation require review",
        "last_verified": NOW,
    },
]


def sync_schemes():
    db = connect_db()
    collection = db.government_schemes
    for scheme in SCHEMES:
        result = collection.update_one(
            {"scheme_id": scheme["scheme_id"]},
            {"$set": scheme},
            upsert=True,
        )
        action = "inserted" if result.upserted_id else "updated"
        print(f"{scheme['scheme_id']}: {action}")


if __name__ == "__main__":
    sync_schemes()
