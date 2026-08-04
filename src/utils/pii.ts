/**
 * PII Privacy Guardrail & Date Sanitization Utilities
 */

/**
 * Sanitizes sensitive personal information (card numbers, tax IDs, addresses, emails, phone numbers)
 * before sending raw text or chat context to cloud LLM endpoints.
 */
export function sanitizePII(text: string): string {
  if (!text) return text;
  let clean = text;

  // 1. Redact Full Credit Card Numbers (13-16 digits with optional spaces/dashes) -> keep last 4 digits
  clean = clean.replace(/\b(?:\d[ -]*?){13,16}\b/g, (match) => {
    const digits = match.replace(/\D/g, '');
    return `XXXX-XXXX-XXXX-${digits.slice(-4)}`;
  });

  // 2. Redact Indian GSTIN numbers (e.g. 06AAECS5981K1ZV)
  clean = clean.replace(/\b\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z0-9]{3}\b/gi, '[GSTIN REDACTED]');

  // 3. Redact PAN numbers (e.g. ABCDE1234F)
  clean = clean.replace(/\b[A-Z]{5}\d{4}[A-Z]{1}\b/gi, '[PAN REDACTED]');

  // 4. Redact Email Addresses
  clean = clean.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, '[EMAIL REDACTED]');

  // 5. Redact Phone Numbers
  clean = clean.replace(/\b(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g, '[PHONE REDACTED]');

  // 6. Redact Place of Supply / STMT No. / Address headers
  clean = clean.replace(/PLACE OF SUPPLY\s*:[^\n]+/gi, 'PLACE OF SUPPLY : [REDACTED]');
  clean = clean.replace(/STMT No\.\s*:[^\n]+/gi, 'STMT No. : [REDACTED]');

  // 7. Redact Cardholder / Customer Names
  clean = clean.replace(/(?:Cardholder|Cardholder Name|Customer Name|Member Name|Account Holder)\s*:[^\n]+/gi, 'Cardholder: [NAME REDACTED]');
  clean = clean.replace(/GSTIN of SBI Card\s*:\s*[A-Z0-9]+\s*\n\s*([A-Z\s]+)/gi, 'GSTIN of SBI Card : [GSTIN REDACTED]\n[NAME REDACTED]');
  clean = clean.replace(/\b(?:SINDIRI VINEEL KUMAR|S\. VINEEL KUMAR|VINEEL KUMAR|VANCE STEPHENS|VINEEL)\b/gi, '[NAME REDACTED]');

  return clean;
}

/**
 * Extracts Statement Month and Year prioritizing statement closing/end of cycle date.
 */
export function extractMonthYear(period: string): string {
  if (!period) return 'Current Cycle';
  
  // If "Due:" or "Payment Due" is present, ignore the due date part for statement month calculation
  const statementPart = period.split(/due:/i)[0] || period;
  
  // Find all month occurrences in the statement period part
  const matches = Array.from(statementPart.matchAll(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[\s,-]*(\d{4})?/gi));
  const yearMatch = Array.from(statementPart.matchAll(/\b(20\d{2})\b/g));

  if (matches.length > 0) {
    // Pick the LAST month in the statement period (closing statement date instead of cycle start date)
    const lastMonthMatch = matches[matches.length - 1];
    const monthStr = lastMonthMatch[1].charAt(0).toUpperCase() + lastMonthMatch[1].slice(1).toLowerCase();
    
    let yearStr = lastMonthMatch[2];
    if (!yearStr && yearMatch.length > 0) {
      yearStr = yearMatch[yearMatch.length - 1][1];
    }
    if (!yearStr) {
      yearStr = new Date().getFullYear().toString();
    }
    
    return `${monthStr} ${yearStr}`;
  }
  
  return period.length > 18 ? period.substring(0, 18) + '...' : period;
}
