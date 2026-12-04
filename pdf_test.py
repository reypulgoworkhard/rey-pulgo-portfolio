import pdfplumber
import os

doc_path = r"C:\Users\Asus\rey-pulgo-portfolio\public\resume\RESUME.pdf"
print(f"Testing PDF at: {doc_path}")
print(f"File exists: {os.path.exists(doc_path)}")
if os.path.exists(doc_path):
    with pdfplumber.open(doc_path) as pdf:
        print(f"Pages: {len(pdf.pages)}")
        for i, page in enumerate(pdf.pages):
            text = page.extract_text()
            print(f"\n=== Page {i+1} ===")
            print(text)
else:
    print("File not found")