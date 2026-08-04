import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { CARD_SAMPLES, SBI_CARD_STATEMENT_DATA, NEXUS_QUANTUM_DATA, APEX_SOLAR_DATA, SPECTER_CRYPTON_DATA } from '../src/data/samples';

describe('CardPulse AI - Smoke Test Suite', () => {

  describe('1. Configuration & Project File Integrity', () => {
    it('config.json exists and contains valid multi-provider AI model specifications', () => {
      const configPath = path.resolve(process.cwd(), 'config.json');
      expect(fs.existsSync(configPath)).toBe(true);

      const rawConfig = fs.readFileSync(configPath, 'utf8');
      const config = JSON.parse(rawConfig);

      expect(config).toHaveProperty('providers');
      expect(config.providers).toHaveProperty('gemini');
      expect(config.providers).toHaveProperty('groq');
      expect(config.providers).toHaveProperty('ollama');

      // Verify Gemini config
      expect(config.providers.gemini.extractionModel).toBeDefined();
      expect(config.providers.gemini.chatModel).toBeDefined();

      // Verify Groq config
      expect(config.providers.groq.extractionModel).toBeDefined();
      expect(config.providers.groq.chatModel).toBeDefined();

      // Verify Ollama config
      expect(config.providers.ollama.defaultBaseUrl).toBe('http://localhost:11434');
    });

    it('.env.example manifest exists and declares non-sensitive env key variables', () => {
      const envPath = path.resolve(process.cwd(), '.env.example');
      expect(fs.existsSync(envPath)).toBe(true);

      const envContent = fs.readFileSync(envPath, 'utf8');
      expect(envContent).toContain('GEMINI_API_KEY');
      expect(envContent).toContain('GROQ_API_KEY');
      expect(envContent).toContain('OLLAMA_BASE_URL');
    });
  });

  describe('2. Sample Financial Data & Vault State Validation', () => {
    it('CARD_SAMPLES exports all 4 standard bank statements (sbi, nexus, solar, specter)', () => {
      expect(Object.keys(CARD_SAMPLES)).toEqual(['sbi', 'nexus', 'solar', 'specter']);
    });

    it('SBI Card statement data adheres to strict schema structure and currency formatting', () => {
      const sbi = SBI_CARD_STATEMENT_DATA;      expect(sbi.summary.cardName).toContain('SBI');
      expect(sbi.summary.currencySymbol).toBe('₹');
      expect(sbi.summary.creditLimit).toBeGreaterThan(0);
      expect(sbi.transactions.length).toBeGreaterThan(0);
      expect(sbi.categories.length).toBeGreaterThan(0);
      expect(sbi.anomalies.length).toBeGreaterThan(0);
      expect(sbi.subscriptions.length).toBeGreaterThan(0);
      expect(sbi.optimization.length).toBeGreaterThan(0);
    });

    it('Nexus Quantum statement has valid transactions and percentage distribution', () => {
      const nexus = NEXUS_QUANTUM_DATA;
      expect(nexus.summary.currencySymbol).toBe('$');
      expect(nexus.transactions.some(tx => tx.category === 'Travel')).toBe(true);
      expect(nexus.categories.reduce((acc, cat) => acc + cat.amount, 0)).toBeGreaterThan(0);
    });

    it('Apex Solar and Specter Crypton statement structures are fully hydrated', () => {
      expect(APEX_SOLAR_DATA.summary.cardName).toBe('Apex Solar Carbon Card');
      expect(SPECTER_CRYPTON_DATA.summary.creditLimit).toBe(100000);
    });
  });

  describe('3. Core Data Transformation & Calculation Logic', () => {
    it('Calculates category amounts and transaction sums consistently', () => {
      const sbi = SBI_CARD_STATEMENT_DATA;
      const totalDebitTx = sbi.transactions
        .filter(t => t.transactionType === 'debit')
        .reduce((sum, t) => sum + t.amount, 0);

      expect(totalDebitTx).toBeGreaterThan(0);
      expect(sbi.summary.totalSpent).toBe(totalDebitTx);
    });

    it('Anomalies have valid severity flags (high, medium, low)', () => {
      const allAnomalies = [
        ...NEXUS_QUANTUM_DATA.anomalies,
        ...APEX_SOLAR_DATA.anomalies,
        ...SPECTER_CRYPTON_DATA.anomalies,
        ...SBI_CARD_STATEMENT_DATA.anomalies
      ];

      allAnomalies.forEach(anomaly => {
        expect(['high', 'medium', 'low']).toContain(anomaly.severity);
        expect(anomaly.amount).toBeGreaterThan(0);
        expect(anomaly.description).toBeTruthy();
      });
    });

    it('Optimization tips contain actionable steps and projected savings', () => {
      const allTips = [
        ...NEXUS_QUANTUM_DATA.optimization,
        ...APEX_SOLAR_DATA.optimization,
        ...SPECTER_CRYPTON_DATA.optimization,
        ...SBI_CARD_STATEMENT_DATA.optimization
      ];

      allTips.forEach(tip => {
        expect(tip.actionableStep).toBeTruthy();
        expect(tip.projectedSavings).toBeTruthy();
        expect(tip.title).toBeTruthy();
      });
    });
  });

});
