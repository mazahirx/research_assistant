import os
from dotenv import load_dotenv


load_dotenv(dotenv_path=".env")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

print(f"--- API KEY LOADED: {bool(GEMINI_API_KEY)} ---")