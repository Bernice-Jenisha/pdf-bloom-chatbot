import sys

sys.stdout.reconfigure(encoding="utf-8")
import google.generativeai as genai

from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings

# --------------------------
# Gemini API Key
# --------------------------
import os

genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
model = genai.GenerativeModel("gemini-3.5-flash")

# --------------------------
# Load embedding model
# --------------------------
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# --------------------------
# Load Chroma DB
# --------------------------
db = Chroma(
    persist_directory="./chroma_db",
    embedding_function=embeddings
)

# --------------------------
# Retrieve relevant content
# --------------------------
results = db.similarity_search(
    "Generate Bloom Taxonomy Questions",
    k=5
)

content = ""

for doc in results:
    content += doc.page_content + "\n\n"

# --------------------------
# Prompt Gemini
# --------------------------

prompt = f"""
You are an educational assistant.

Using ONLY the study material below, generate Bloom's Taxonomy questions.

Generate EXACTLY 2 questions for each level.

Return your answer in this format.

Remember
1.
2.

Understand
1.
2.

Apply
1.
2.

Analyze
1.
2.

Evaluate
1.
2.

Create
1.
2.

Study Material:

{content}
"""

response = model.generate_content(prompt)

print(response.text)