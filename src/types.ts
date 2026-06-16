/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ReceiptItem {
  name: string;
  price: number;
}

export type ExpenseCategory =
  | "Food"
  | "Transport"
  | "Utilities"
  | "Entertainment"
  | "Shopping"
  | "Health"
  | "Travel"
  | "Investment"
  | "Other";

export interface Transaction {
  id: string;
  merchant: string;
  date: string;
  amount: number;
  category: ExpenseCategory;
  items?: ReceiptItem[];
  subtotal?: number;
  tax?: number;
  currency: string;
}

export interface ExchangeRate {
  code: string;
  name: string;
  rate: number; // Conversion rate relative to USD (1 USD = rate units)
  symbol: string;
  flag: string;
  country: string;
}

export interface InvestmentGoal {
  specificGoal: string;
  targetValue: number;
  timeframeYears: number;
  riskTolerance: "conservative" | "moderate" | "aggressive";
}

export interface SavingTip {
  title: string;
  category: string;
  advice: string;
  potentialSavings: number;
}

export interface InvestmentStrategy {
  name: string;
  allocation: Array<{ asset: string; percent: number }>;
  annualizedReturn: number;
  riskScore: "Low" | "Medium" | "High";
  suitability: string;
  actionSteps: string[];
}

export interface BankAccount {
  id: string;
  name: string;
  type: string;
  balance: number;
  accountNumber: string;
  linked: boolean;
  institution: string;
}

export type DarkModeTheme = "midnight" | "ocean" | "emerald";
