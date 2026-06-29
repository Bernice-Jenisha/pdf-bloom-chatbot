import sys
from pypdf import PdfReader

pdf_path = sys.argv[1]

reader = PdfReader(pdf_path)

print(f"No of pages: {len(reader.pages)}")

text = ""

for page in reader.pages:
    text += page.extract_text() + "\n"

print(text[:3000])