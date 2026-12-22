from fastapi import FastAPI, Query
from pydantic import BaseModel, Field
from contextlib import asynccontextmanager

from starlette.middleware.cors import CORSMiddleware

from app.database.connection import connect_db, get_database
from app.routes.chat import router as chat_router
# Request model for scheme-specific eligibility assessment
class SelectedSchemeEligibilityRequest(BaseModel):
    scheme_id: str

    # Common details
    age: int | None = Field(default=None, gt=0, le=120)
    district: str | None = None
    beneficiary_category: str

    # Pension scheme details
    has_white_ration_card: bool | None = None
    is_local_resident: bool | None = None
    receives_other_pension: bool | None = None

    # Scholarship details
    annual_family_income: float | None = Field(default=None, ge=0)
    attendance_percentage: float | None = Field(default=None, ge=0, le=100)
    course_level: str | None = None
    institution_type: str | None = None
    study_mode: str | None = None
    admission_quota: str | None = None

    # Agriculture scheme details - Annadata Sukhibhava
    farmer_type: str | None = None
    has_land_records: bool | None = None
    has_rofr_document: bool | None = None
    has_cultivation_certificate: bool | None = None
    has_e_panta_record: bool | None = None

    # Preliminary exclusion checks
    is_institutional_landholder: bool | None = None
    is_income_tax_payer: bool | None = None
    is_government_employee: bool | None = None
    is_registered_professional: bool | None = None


# Connect to MongoDB when the backend starts
@asynccontextmanager
async def lifespan(app: FastAPI):
    connect_db()
    print("SARKAR SAHAYAK database is ready!")

    yield


# Initialize FastAPI
app = FastAPI(
    title="SARKAR SAHAYAK API",
    description="AI-Powered Multilingual Government Scheme Navigator",
    version="1.0.0",
    lifespan=lifespan
)
# Register AI Chatbot API
app.include_router(chat_router)

# Connect React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# Home API
@app.get("/")
def home():
    return {
        "project": "SARKAR SAHAYAK",
        "message": "Welcome to SARKAR SAHAYAK API",
        "status": "Running"
    }


# Backend health check
@app.get("/api/health")
def health():
    return {
        "project": "SARKAR SAHAYAK",
        "backend": "Online",
        "status": "Healthy"
    }


# Project information
@app.get("/api/info")
def project_info():
    return {
        "name": "SARKAR SAHAYAK",
        "languages": [
            "English",
            "Telugu",
            "Hindi"
        ],
        "modules": [
            "Government Scheme Discovery",
            "Eligibility Assessment",
            "RAG-Based AI Assistant",
            "Multilingual Support",
            "Document Intelligence"
        ]
    }


# MongoDB connection status
@app.get("/api/database")
def database_status():
    db = get_database()

    if db is None:
        return {
            "database": "MongoDB",
            "status": "Not connected"
        }

    return {
        "database": "MongoDB Atlas",
        "database_name": db.name,
        "status": "Connected"
    }

# Andhra Pradesh Government Scheme Search API
@app.get("/api/schemes")
def search_schemes(q: str = Query(default="")):
    db = get_database()

    if db is None:
        return {
            "status": "error",
            "message": "Database not connected",
            "schemes": []
        }

    search_text = q.strip()

    if search_text:
        query = {
            "$text": {
                "$search": search_text
            }
        }
    else:
        query = {}

    schemes = list(
        db.government_schemes.find(
            query,
            {"_id": 0}
        ).limit(50)
    )

    return {
        "status": "success",
        "total": len(schemes),
        "schemes": schemes
    }
# Scheme-specific Eligibility Assessment API
@app.post("/api/eligibility/assess-selected")
def assess_selected_scheme(user: SelectedSchemeEligibilityRequest):

    db = get_database()

    if db is None:
        return {
            "status": "error",
            "message": "Database not connected"
        }

    scheme = db.government_schemes.find_one(
        {"scheme_id": user.scheme_id},
        {"_id": 0}
    )

    if scheme is None:
        return {
            "status": "error",
            "message": "Selected scheme not found"
        }

    rules = scheme.get("eligibility", {}).get("assessment_rules", {})
    categories = rules.get(
        "supported_categories",
        scheme.get("beneficiary_categories", [])
    )

    category_match = any(
        user.beneficiary_category.strip().casefold()
        == category.strip().casefold()
        for category in categories
    )

    failed_conditions = []
    missing_information = []

    if not category_match:
        failed_conditions.append(
            "Beneficiary category does not match this scheme."
        )

    # NTR Bharosa checks
    if user.scheme_id == "AP_NTR_BHAROSA_001":

        if rules.get("requires_white_ration_card") and user.has_white_ration_card is not True:
            if user.has_white_ration_card is None:
                missing_information.append("White ration card information")
            else:
                failed_conditions.append("White ration card condition not satisfied.")

        if rules.get("requires_local_residency") and user.is_local_resident is not True:
            if user.is_local_resident is None:
                missing_information.append("Local residency information")
            else:
                failed_conditions.append("Local residency condition not satisfied.")

        if rules.get("disallow_other_pension") and user.receives_other_pension is not False:
            if user.receives_other_pension is None:
                missing_information.append("Other pension information")
            else:
                failed_conditions.append("Applicant reports receiving another pension.")

    # Post-Matric Scholarship checks
    elif user.scheme_id == "AP_POST_MATRIC_001":

        if user.annual_family_income is None:
            missing_information.append("Annual family income")
        elif user.annual_family_income > rules.get("maximum_annual_family_income", 250000):
            failed_conditions.append(
                "Annual family income exceeds the recorded income limit."
            )

        if user.attendance_percentage is None:
            missing_information.append("Attendance percentage")
        elif user.attendance_percentage < rules.get("minimum_attendance_percentage", 75):
            failed_conditions.append(
                "Attendance is below the recorded minimum."
            )

        if user.course_level is None:
            missing_information.append("Course level")
        elif user.course_level.casefold() not in [
            item.casefold()
            for item in rules.get("eligible_course_levels", [])
        ]:
            failed_conditions.append("Course level is not in the recorded eligible list.")

        if user.institution_type is None:
            missing_information.append("Institution type")
        elif user.institution_type.casefold() in [
            item.casefold()
            for item in rules.get("excluded_institutions", [])
        ]:
            failed_conditions.append("Institution type is excluded.")

        if user.study_mode is None:
            missing_information.append("Study mode")
        elif user.study_mode.casefold() in [
            item.casefold()
            for item in rules.get("excluded_study_modes", [])
        ]:
            failed_conditions.append("Study mode is excluded.")

        if user.admission_quota is None:
            missing_information.append("Admission quota")
        elif user.admission_quota.casefold() in [
            item.casefold()
            for item in rules.get("excluded_admission_quotas", [])
        ]:
            failed_conditions.append("Admission quota is excluded.")

    
    elif user.scheme_id == "AP_ANNADATA_SUKHIBHAVA_001":

        # Check farmer type
        if user.farmer_type is None:
            missing_information.append("Farmer type")

        # Check documents based on farmer type
        elif user.farmer_type == "Landowner Farmer":
            if user.has_land_records is None:
                missing_information.append("Land ownership records")
            elif user.has_land_records is False:
                missing_information.append("Land ownership records need verification")

        elif user.farmer_type == "ROFR Land Cultivator":
            if user.has_rofr_document is None:
                missing_information.append("ROFR land document")
            elif user.has_rofr_document is False:
                missing_information.append("ROFR land document needs verification")

        elif user.farmer_type == "Landless Cultivator":
            if user.has_cultivation_certificate is None:
                missing_information.append("Cultivation certificate")
            elif user.has_cultivation_certificate is False:
                missing_information.append("Cultivation certificate needs verification")

        # Check e-Panta information
        if user.has_e_panta_record is None:
            missing_information.append("e-Panta record information")
        elif user.has_e_panta_record is False:
            missing_information.append("e-Panta record needs verification")

        # Preliminary exclusion checks - manual verification required
        exclusion_checks = [
            (user.is_institutional_landholder, "Institutional landholding status"),
            (user.is_income_tax_payer, "Income tax status"),
            (user.is_government_employee, "Government employment status"),
            (user.is_registered_professional, "Registered professional status")
        ]

        for answer, description in exclusion_checks:
            if answer is None:
                missing_information.append(description)
            elif answer is True:
                missing_information.append(
                    f"Manual official verification required: {description}"
                )

    
    else:
        missing_information.append(
            "This scheme's assessment rules have not yet been implemented."
        )



    if failed_conditions:
        assessment = "Preliminary conditions not matched"
    elif missing_information:
        assessment = "More information required"
    else:
        assessment = "Preliminary conditions satisfied – official verification required."

    return {
        "status": "success",
        "scheme_id": scheme.get("scheme_id"),
        "scheme_name": scheme.get("scheme_name"),
        "assessment": assessment,
        "user_details": user.model_dump(exclude={"scheme_id"}),
        "failed_conditions": failed_conditions,
        "missing_information": missing_information,
        "verification_status": scheme.get("verification_status"),
        "official_sources": scheme.get("official_sources", []),
        "message": (
            "This is a preliminary assessment, not an official eligibility decision."
        )
    }
