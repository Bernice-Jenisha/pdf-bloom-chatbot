import sys

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_chroma import Chroma

# -------------------------
# Get PDF path from server.js
# -------------------------
if len(sys.argv) < 2:
    print("No PDF file provided.")
    sys.exit(1)

pdf_path = sys.argv[1]

print("Reading PDF:", pdf_path)

# -------------------------
# Load PDF
# -------------------------
loader = PyPDFLoader(pdf_path)
docs = loader.load()

print("Pages loaded:", len(docs))

# -------------------------
# Split into chunks
# -------------------------
splitter = RecursiveCharacterTextSplitter(
    chunk_size=500,
    chunk_overlap=50
)

chunks = splitter.split_documents(docs)

print("Number of chunks:", len(chunks))

# -------------------------
# Create embeddings
# -------------------------
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# -------------------------
# Store in ChromaDB
# -------------------------
db = Chroma.from_documents(
    documents=chunks,
    embedding=embeddings,
    persist_directory="./chroma_db"
)

print("Embeddings stored successfully!")