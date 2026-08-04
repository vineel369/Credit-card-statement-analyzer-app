import { describe, it, expect } from 'vitest';
import { sanitizePII, extractMonthYear } from '../src/utils/pii';

describe('CardPulse AI — PII Guardrails & Date Extraction Evaluation', () => {

  describe('1. PII Redaction & Privacy Guardrails Evaluation', () => {
    it('Redacts 16-digit credit card numbers while retaining only last 4 digits', () => {
      const input = "Customer Card Number: 4532 1234 5678 9012 processed at merchant";
      const sanitized = sanitizePII(input);
      expect(sanitized).not.toContain('4532 1234 5678 9012');
      expect(sanitized).toContain('XXXX-XXXX-XXXX-9012');
    });

    it('Redacts 15-digit Amex / formatted card numbers with dashes', () => {
      const input = "Card: 3782-822456-71001";
      const sanitized = sanitizePII(input);
      expect(sanitized).not.toContain('3782-822456-71001');
      expect(sanitized).toContain('XXXX-XXXX-XXXX-1001');
    });

    it('Redacts Indian GSTIN numbers from statement headers', () => {
      const input = "GSTIN of SBI Card : 06AAECS5981K1ZV\nSINDIRI VINEEL KUMAR";
      const sanitized = sanitizePII(input);
      expect(sanitized).not.toContain('06AAECS5981K1ZV');
      expect(sanitized).toContain('[GSTIN REDACTED]');
    });

    it('Redacts PAN numbers from tax invoices', () => {
      const input = "PAN: ABCDE1234F - Account Statement";
      const sanitized = sanitizePII(input);
      expect(sanitized).not.toContain('ABCDE1234F');
      expect(sanitized).toContain('[PAN REDACTED]');
    });

    it('Redacts user email addresses', () => {
      const input = "Send e-statement to vineel.kumar@gmail.com for reference";
      const sanitized = sanitizePII(input);
      expect(sanitized).not.toContain('vineel.kumar@gmail.com');
      expect(sanitized).toContain('[EMAIL REDACTED]');
    });

    it('Redacts mobile phone numbers', () => {
      const input = "Registered Mobile: +91 9876543210 for OTP alerts";
      const sanitized = sanitizePII(input);
      expect(sanitized).not.toContain('9876543210');
      expect(sanitized).toContain('[PHONE REDACTED]');
    });

    it('Redacts place of supply and statement account numbers', () => {
      const input = "PLACE OF SUPPLY : KTK/29/KARNATAKA\nSTMT No. : I24011021651";
      const sanitized = sanitizePII(input);
      expect(sanitized).toContain('PLACE OF SUPPLY : [REDACTED]');
      expect(sanitized).toContain('STMT No. : [REDACTED]');
    });

    it('Redacts cardholder names from statement headers', () => {
      const input = "Cardholder Name: SINDIRI VINEEL KUMAR\nGSTIN of SBI Card : 06AAECS5981K1ZV";
      const sanitized = sanitizePII(input);
      expect(sanitized).not.toContain('SINDIRI VINEEL KUMAR');
      expect(sanitized).toContain('[NAME REDACTED]');
    });
  });

  describe('2. Statement Closing Date vs Cycle Start Evaluation', () => {
    it('Extracts Jan 2024 for SimplyCLICK SBI Card statement period 14 Dec 2023 - 13 Jan 2024 (instead of Dec 2023)', () => {
      const periodStr = "14 Dec 2023 - 13 Jan 2024";
      const monthYear = extractMonthYear(periodStr);
      expect(monthYear).toBe('Jan 2024');
    });

    it('Extracts Jan 2024 when period is given as single statement date 13 Jan 2024', () => {
      const periodStr = "Statement Date: 13 Jan 2024";
      const monthYear = extractMonthYear(periodStr);
      expect(monthYear).toBe('Jan 2024');
    });

    it('Extracts Jul 2024 for statement date 25 Jul 2024 excluding Payment Due date', () => {
      const periodStr = "25 Jul 2024 (Due: 14 Aug 2024)";
      const monthYear = extractMonthYear(periodStr);
      expect(monthYear).toBe('Jul 2024');
    });

    it('Extracts Oct 2026 for single month period range Oct 01, 2026 - Oct 31, 2026', () => {
      const periodStr = "Oct 01, 2026 - Oct 31, 2026";
      const monthYear = extractMonthYear(periodStr);
      expect(monthYear).toBe('Oct 2026');
    });
  });

  describe('3. PyMuPDF Python Sidecar Script Evaluation', () => {
    it('scripts/parse_statement.py is present and executable via Python', () => {
      const fs = require('fs');
      const path = require('path');
      const { execSync } = require('child_process');

      const scriptPath = path.resolve(process.cwd(), 'scripts', 'parse_statement.py');
      expect(fs.existsSync(scriptPath)).toBe(true);

      // Verify python can import fitz and execute script --help or no args
      const output = execSync(`python "${scriptPath}"`, { encoding: 'utf-8' });
      expect(output).toContain('No PDF path provided');
    });
  });

});
