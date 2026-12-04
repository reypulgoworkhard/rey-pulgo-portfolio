import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import os
import fitz
from pdf2image import convert_from_path
import matplotlib.pyplot as plt

# Function to load and preprocess images
def load_image(path):
    try:
        img = cv2.imread(path)
        if img is None:
            # Try PIL
            img_pil = Image.open(path).convert('RGB')
            img = np.array(img_pil)
        return cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    except Exception as e:
        print(f"Error loading {path}: {e}")
        return None

# Function to detect text/icon regions using edge detection
def detect_elements(img, threshold=100):
    gray = cv2.cvtColor(img, cv2.COLOR_RGB2GRAY)
    edges = cv2.Canny(gray, threshold, threshold * 1.5)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    elements = []
    for cnt in contours:
        area = cv2.contourArea(cnt)
        if area > 50 and area < 5000:  # Filter by size
            x, y, w, h = cv2.boundingRect(cnt)
            elements.append((x, y, w, h, area))
    return elements

# Function to analyze alignment
def analyze_alignment(images_dir, output_dir):
    # Create output directory if it doesn't exist
    os.makedirs(output_dir, exist_ok=True)

    all_elements = []

    # Process each image
    for i, filename in enumerate(sorted(os.listdir(images_dir))):
        if filename.lower().endswith(('.png', '.jpg', '.jpeg')):
            path = os.path.join(images_dir, filename)
            img = load_image(path)
            if img is None:
                continue

            elements = detect_elements(img)

            # Save original with bounding boxes
            draw_img = Image.fromarray(img)
            draw = ImageDraw.Draw(draw_img)

            for x, y, w, h, area in elements:
                draw.rectangle([x, y, x+w, y+h], outline='red', width=2)

            draw_img.save(os.path.join(output_dir, f'annotated_{filename}'))

            # Store elements for comparison
            all_elements.append({
                'filename': filename,
                'elements': elements,
                'image': img
            })

    return all_elements

# Function to extract PDF text
def extract_pdf_text(pdf_path):
    try:
        doc = fitz.open(pdf_path)
        text = ""
        for page in doc:
            text += page.get_text() + "\n"
        doc.close()
        return text
    except Exception as e:
        print(f"Error extracting PDF: {e}")
        return ""

# Main analysis
def main():
    images_dir = r"C:\Users\Asus\Pictures\Screenshots"
    output_dir = r"C:\Users\Asus\rey-pulgo-portfolio\analysis_output"
    pdf_path = r"C:\Users\Asus\rey-pulgo-portfolio\public\resume\RESUME.pdf"

    print("=== Starting Layout Analysis ===")

    # Analyze images
    elements_list = analyze_alignment(images_dir, output_dir)

    print(f"\nFound {len(elements_list)} images with elements:")
    for item in elements_list:
        print(f"  {item['filename']}: {len(item['elements'])} detected elements")

    # Extract PDF text
    print("\n=== Extracting PDF Content ===")
    pdf_text = extract_pdf_text(pdf_path)
    print(f"PDF extracted: {len(pdf_text)} characters")

    # Show first 2000 chars of PDF
    print("\nPDF preview (first 2000 chars):")
    print(pdf_text[:2000])

    # Generate alignment report
    print("\n=== Alignment Analysis Report ===")
    for item in elements_list:
        img = cv2.imread(os.path.join(images_dir, item['filename']))
        if img is None:
            continue
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

        # Calculate center of mass of elements
        total_x = sum(x + w/2 for x, y, w, h, area in item['elements'])
        total_y = sum(y + h/2 for x, y, w, h, area in item['elements'])
        count = len(item['elements'])

        if count > 0:
            center_x = total_x / count
            center_y = total_y / count
            print(f"\nImage: {item['filename']}")
            print(f"  Element count: {count}")
            print(f"  Average center: ({center_x:.1f}, {center_y:.1f})")

    print("\n=== Analysis Complete ===")
    print(f"Annotated images saved to: {output_dir}")

if __name__ == "__main__":
    main()