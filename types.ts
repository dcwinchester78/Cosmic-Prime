export interface PrimeResult {
  isPrime: boolean;
  number: string;
  factor?: string; // Smallest factor if found quickly
  explanation?: string; // AI generated explanation
}

export enum CalculationStatus {
  IDLE = 'IDLE',
  CALCULATING = 'CALCULATING',
  ANALYZING = 'ANALYZING', // AI Step
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}