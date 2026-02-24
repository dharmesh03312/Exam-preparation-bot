import time
import pdfplumber


def validate_pdf(file_obj):
    if not file_obj.name.lower().endswith('.pdf'):
        raise ValueError('Only PDF files are allowed')
    return True


def extract_text_per_page(file_path):
    start = time.time()
    pages = []
    with pdfplumber.open(file_path) as pdf:
        for i, page in enumerate(pdf.pages, start=1):
            try:
                text = page.extract_text() or ''
            except Exception:
                text = ''
            pages.append({'page_number': i, 'text': text})
    duration_ms = int((time.time() - start) * 1000)
    return pages, duration_ms, len(pages)

