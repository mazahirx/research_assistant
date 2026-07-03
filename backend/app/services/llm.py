from google import genai
from app.core.config import GEMINI_API_KEY

# Initialize the new client
client = genai.Client(api_key=GEMINI_API_KEY)

def generate_answer(query, chunks):
    context = "\n".join(chunks)

    prompt = f"""
    Answer ONLY using the context below.

    Add citations like [1], [2].

    If the answer is not found in context,
    say "I don't know."

    Context:
    {context}

    Question:
    {query}
    """

    # New generation syntax
    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text