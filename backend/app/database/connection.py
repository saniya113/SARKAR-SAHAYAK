
import os
from pathlib import Path

from dotenv import load_dotenv
from pymongo import MongoClient

# Locate backend/.env explicitly
BACKEND_DIR = Path(__file__).resolve().parents[2]
ENV_FILE = BACKEND_DIR / ".env"

load_dotenv(ENV_FILE)

MONGODB_URI = os.getenv("MONGODB_URI")
DATABASE_NAME = os.getenv("DATABASE_NAME", "sarkar_sahayak")

client = None
db = None


def connect_db():
    global client, db

    if not MONGODB_URI:
        raise ValueError("MONGODB_URI missing in backend/.env")

    client = MongoClient(
        MONGODB_URI,
        serverSelectionTimeoutMS=15000,
        connectTimeoutMS=15000,
        retryWrites=True
    )

    client.admin.command("ping")
    db = client[DATABASE_NAME]

    print("MongoDB connected successfully!")
    print(f"Database selected: {DATABASE_NAME}")

    return db


def get_database():
    return db


def close_db():
    global client, db

    if client is not None:
        client.close()

    client = None
    db = None
