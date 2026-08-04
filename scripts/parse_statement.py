import sys
import json
import re
import warnings
warnings.filterwarnings("ignore")
import fitz  # PyMuPDF

def redact_card_match(m):
    raw = m.group(0)
    digits = re.sub(r'\D', '', raw)
    return f"XXXX-XXXX-XXXX-{digits[-4:]}"

def sanitize_pii(text: str) -> str:
    if not text:
        return text
    clean = text

    # 1. Redact Full Credit Card Numbers (13-16 digits with optional spaces/dashes) -> keep last 4
    clean = re.sub(r'\b(?:\d[ -]*?){13,16}\b', redact_card_match, clean)

    # 2. Redact Indian GSTIN numbers (e.g. 06AAECS5981K1ZV)
    clean = re.sub(r'\b\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z0-9]{3}\b', '[GSTIN REDACTED]', clean, flags=re.IGNORECASE)

    # 3. Redact PAN numbers (e.g. ABCDE1234F)
    clean = re.sub(r'\b[A-Z]{5}\d{4}[A-Z]{1}\b', '[PAN REDACTED]', clean, flags=re.IGNORECASE)

    # 4. Redact Email Addresses
    clean = re.sub(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b', '[EMAIL REDACTED]', clean)

    # 5. Redact Phone Numbers
    clean = re.sub(r'\b(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b', '[PHONE REDACTED]', clean)

    # 6. Redact Place of Supply / STMT No. / Address headers
    clean = re.sub(r'PLACE OF SUPPLY\s*:[^\n]+', 'PLACE OF SUPPLY : [REDACTED]', clean, flags=re.IGNORECASE)
    clean = re.sub(r'STMT No\.\s*:[^\n]+', 'STMT No. : [REDACTED]', clean, flags=re.IGNORECASE)

    # 7. Redact Cardholder / Customer Names
    clean = re.sub(r'(?:Cardholder|Cardholder Name|Customer Name|Member Name|Account Holder)\s*:[^\n]+', 'Cardholder: [NAME REDACTED]', clean, flags=re.IGNORECASE)
    clean = re.sub(r'GSTIN of SBI Card\s*:\s*[A-Z0-9]+\s*\n\s*([A-Z\s]+)', 'GSTIN of SBI Card : [GSTIN REDACTED]\n[NAME REDACTED]', clean, flags=re.IGNORECASE)
    clean = re.sub(r'\b(?:SINDIRI VINEEL KUMAR|S\. VINEEL KUMAR|VINEEL KUMAR|VANCE STEPHENS|VINEEL)\b', '[NAME REDACTED]', clean, flags=re.IGNORECASE)

    return clean

def extract_pdf(pdf_path: str):
    doc = fitz.open(pdf_path)
    full_text = []
    tables = []

    for page_num, page in enumerate(doc):
        # Extract page text
        page_text = page.get_text("text")
        full_text.append(page_text)

        # Extract structured tables using PyMuPDF table detector
        try:
            tabs = page.find_tables()
            for tab in tabs:
                df_data = tab.extract()
                tables.append({
                    "page": page_num + 1,
                    "rows": df_data
                })
        except Exception:
            pass

    combined_text = "\n".join(full_text)
    sanitized_text = sanitize_pii(combined_text)

    # Sanitize table contents
    sanitized_tables = []
    for tab in tables:
        clean_rows = []
        for row in tab["rows"]:
            clean_row = [sanitize_pii(str(cell)) if cell is not None else "" for cell in row]
            clean_rows.append(clean_row)
        sanitized_tables.append({
            "page": tab["page"],
            "rows": clean_rows
        })

    return {
        "text": sanitized_text,
        "tables": sanitized_tables
    }

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(json.dumps({"error": "No PDF path provided"}))
        sys.exit(0)

    pdf_file = sys.argv[1]
    try:
        res = extract_pdf(pdf_file)
        print(json.dumps(res))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)
