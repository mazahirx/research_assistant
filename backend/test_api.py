import os
from dotenv import load_dotenv
from google import genai

load_dotenv(".env")
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("No API key found! Check your .env file.")
else:
    client = genai.Client(api_key=api_key)
    print("Your API key has access to these Flash models:")
    
    # List all available models
    for model in client.models.list():
        if "flash" in model.name.lower():
            print(f" - {model.name}")