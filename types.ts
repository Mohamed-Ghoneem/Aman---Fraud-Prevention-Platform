export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ReportCategory {
  FOOD = 'أغذية',
  DRUG = 'أدوية',
  FERTILIZER = 'أسمدة',
  OTHER = 'أخرى'
}

export interface VerificationResult {
  isValid: boolean;
  productName?: string;
  manufacturer?: string;
  message: string;
}