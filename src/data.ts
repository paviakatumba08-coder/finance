/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Transaction, ExchangeRate, BankAccount } from "./types";

// 1. DYNAMIC COUNTRIES & CURRENCIES FOR EXCHANGE QUOTATIONS
export const EXCHANGE_RATES: ExchangeRate[] = [
  { code: "USD", name: "US Dollar", rate: 1.0, symbol: "$", flag: "🇺🇸", country: "United States" },
  { code: "EUR", name: "Euro", rate: 0.92, symbol: "€", flag: "🇪🇺", country: "Eurozone" },
  { code: "GBP", name: "British Pound", rate: 0.79, symbol: "£", flag: "🇬🇧", country: "United Kingdom" },
  { code: "CAD", name: "Canadian Dollar", rate: 1.37, symbol: "CA$", flag: "🇨🇦", country: "Canada" },
  { code: "AUD", name: "Australian Dollar", rate: 1.51, symbol: "A$", flag: "🇦🇺", country: "Australia" },
  { code: "JPY", name: "Japanese Yen", rate: 157.30, symbol: "¥", flag: "🇯🇵", country: "Japan" },
  { code: "INR", name: "Indian Rupee", rate: 83.45, symbol: "₹", flag: "🇮🇳", country: "India" },
  { code: "CHF", name: "Swiss Franc", rate: 0.89, symbol: "CHF", flag: "🇨🇭", country: "Switzerland" },
  { code: "CNY", name: "Chinese Yuan", rate: 7.25, symbol: "¥", flag: "🇨🇳", country: "China" },
  { code: "ZAR", name: "South African Rand", rate: 18.25, symbol: "R", flag: "🇿🇦", country: "South Africa" },
  { code: "NGN", name: "Nigerian Naira", rate: 1540.00, symbol: "₦", flag: "🇳🇬", country: "Nigeria" },
  { code: "KES", name: "Kenyan Shilling", rate: 129.50, symbol: "KSh", flag: "🇰🇪", country: "Kenya" },
  { code: "EGP", name: "Egyptian Pound", rate: 47.90, symbol: "E£", flag: "🇪🇬", country: "Egypt" },
  { code: "GHS", name: "Ghanaian Cedi", rate: 15.10, symbol: "GH₵", flag: "🇬🇭", country: "Ghana" },
  { code: "MAD", name: "Moroccan Dirham", rate: 9.95, symbol: "DH", flag: "🇲🇦", country: "Morocco" },
  { code: "XOF", name: "West African CFA Franc", rate: 605.50, symbol: "CFA", flag: "🇸🇳", country: "Senegal/WAEMU" },
  { code: "BRL", name: "Brazilian Real", rate: 5.41, symbol: "R$", flag: "🇧🇷", country: "Brazil" },
  { code: "AED", name: "UAE Dirham", rate: 3.67, symbol: "AED", flag: "🇦🇪", country: "United Arab Emirates" },
  { code: "SGD", name: "Singapore Dollar", rate: 1.35, symbol: "S$", flag: "🇸🇬", country: "Singapore" },
  { code: "ZWG", name: "Zimbabwe Gold", rate: 13.56, symbol: "ZiG", flag: "🇿🇼", country: "Zimbabwe" }
];

// 2. MOCK BANK ACCOUNTS INTEGRATION METRICS
export const MAJOR_BANKS: BankAccount[] = [
  { id: "b1", name: "Premium Checking", type: "Checking", balance: 5420.50, accountNumber: "•••• 4351", linked: false, institution: "Chase Bank" },
  { id: "b2", name: "High-Yield Savings", type: "Savings", balance: 24650.00, accountNumber: "•••• 9820", linked: false, institution: "Bank of America" },
  { id: "b3", name: "Wealth Brokerage", type: "Investment", balance: 12500.00, accountNumber: "•••• 3326", linked: false, institution: "Fidelity Investments" },
  { id: "b4", name: "Active Rewards", type: "Credit Card", balance: -842.10, accountNumber: "•••• 1150", linked: false, institution: "American Express" },
  { id: "b-ecocash", name: "EcoCash Zimbabwe Wallet", type: "Mobile Wallet", balance: 1450.00, accountNumber: "0777593423", linked: true, institution: "EcoCash Mobile Money" }
];

// 3. SAMPLE HISTORIC REVENUE AND SPENDING TRANSFERS
export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-h1",
    merchant: "Whole Foods Market",
    date: "2026-03-12",
    amount: 142.50,
    category: "Food",
    items: [
      { name: "Organic Salmon Fillet", price: 32.00 },
      { name: "Avocado Organic Bag", price: 8.50 },
      { name: "Artisanal Olive Oil", price: 24.00 },
      { name: "Assorted Vegetables", price: 78.00 }
    ],
    currency: "USD"
  },
  {
    id: "tx-h2",
    merchant: "Shell Gasoline",
    date: "2026-03-22",
    amount: 58.00,
    category: "Transport",
    currency: "USD"
  },
  {
    id: "tx-h3",
    merchant: "Cloud Services Corp",
    date: "2026-04-05",
    amount: 49.00,
    category: "Utilities",
    currency: "USD"
  },
  {
    id: "tx-h4",
    merchant: "Steam Games LLC",
    date: "2026-04-18",
    amount: 89.90,
    category: "Entertainment",
    items: [
      { name: "Grand RPG Edition", price: 59.99 },
      { name: "Expansion Pack Gold", price: 29.91 }
    ],
    currency: "USD"
  },
  {
    id: "tx-h5",
    merchant: "Target Stores",
    date: "2026-05-02",
    amount: 210.45,
    category: "Shopping",
    currency: "USD"
  },
  {
    id: "tx-h6",
    merchant: "State Hospital Pharmacy",
    date: "2026-05-14",
    amount: 45.00,
    category: "Health",
    currency: "USD"
  },
  {
    id: "tx-h7",
    merchant: "Uber Trips",
    date: "2026-05-28",
    amount: 32.50,
    category: "Transport",
    currency: "USD"
  },
  {
    id: "tx-h8",
    merchant: "Blue Bottle Coffee",
    date: "2026-06-02",
    amount: 12.80,
    category: "Food",
    currency: "USD"
  },
  {
    id: "tx-h9",
    merchant: "Amazon Retail",
    date: "2026-06-10",
    amount: 118.50,
    category: "Shopping",
    currency: "USD"
  },
  {
    id: "tx-h10",
    merchant: "Tokyo Sushi Inn",
    date: "2026-06-12",
    amount: 85.00,
    category: "Food",
    items: [
      { name: "Premium Omakase Set", price: 75.00 },
      { name: "Matcha Ice Cream", price: 10.00 }
    ],
    currency: "USD"
  }
];

// Helper to convert rate
export function convertCurrency(amount: number, fromRate: number, toRate: number): number {
  if (fromRate === 0) return 0;
  // Standardize to USD first, then convert to target
  const inUSD = amount / fromRate;
  return Number((inUSD * toRate).toFixed(2));
}

// Linear forecasting calculator based on history
export function generateBudgetForecast(transactions: Transaction[], limit: number) {
  // Aggregate by month (YYYY-MM)
  const monthlyTotals: { [key: string]: number } = {
    "2026-03": 200.50, // base seed added to trigger standard progression
    "2026-04": 138.90,
    "2026-05": 287.95,
  };

  transactions.forEach(tx => {
    const month = tx.date.substring(0, 7); // YYYY-MM
    monthlyTotals[month] = (monthlyTotals[month] || 0) + tx.amount;
  });

  const months = Object.keys(monthlyTotals).sort();
  const spendingList = months.map(m => monthlyTotals[m]);

  // Compute standard baseline
  const averageSpending = spendingList.reduce((sum, val) => sum + val, 0) / spendingList.length;

  // Let's add standard multiplier forecast
  const lowProjected = averageSpending * 0.85;
  const expectedProjected = averageSpending * 1.05;
  const highProjected = averageSpending * 1.25;

  return {
    low: Number(lowProjected.toFixed(2)),
    expected: Number(expectedProjected.toFixed(2)),
    high: Number(highProjected.toFixed(2)),
    isExceeded: expectedProjected > limit,
    average: Number(averageSpending.toFixed(2))
  };
}
