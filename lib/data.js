"use client";

const STORAGE_KEY = 'nova.bank.data.v1';

export function getInitialData() {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try { return JSON.parse(raw); } catch {}
  }
  const now = new Date();
  const data = {
    user: { name: 'Alex Morgan' },
    accounts: [
      { id: 'chk', name: 'Checking', type: 'checking', balance: 3250.42, currency: 'USD' },
      { id: 'svg', name: 'Savings', type: 'savings', balance: 12840.12, currency: 'USD' },
      { id: 'cc', name: 'Credit Card', type: 'credit', balance: -420.55, limit: 5000, currency: 'USD' },
    ],
    transactions: [
      { id: 't1', accountId: 'chk', date: now.toISOString(), description: 'Coffee Shop', amount: -4.75 },
      { id: 't2', accountId: 'chk', date: now.toISOString(), description: 'Salary', amount: 2400.00 },
      { id: 't3', accountId: 'svg', date: now.toISOString(), description: 'Interest', amount: 3.12 },
      { id: 't4', accountId: 'cc', date: now.toISOString(), description: 'Online Store', amount: -58.90 },
    ],
    payees: [
      { id: 'p1', name: 'City Utilities' },
      { id: 'p2', name: 'Mobile Carrier' },
      { id: 'p3', name: 'Internet Provider' },
    ],
    budgets: [
      { id: 'b1', category: 'Groceries', limit: 400, spent: 120 },
      { id: 'b2', category: 'Dining', limit: 200, spent: 86 },
      { id: 'b3', category: 'Transport', limit: 150, spent: 45 },
    ],
    cards: [
      { id: 'card1', last4: '1234', type: 'Visa', status: 'Active' },
      { id: 'card2', last4: '9876', type: 'Mastercard', status: 'Active' },
    ],
    settings: {
      notifications: true,
      dailySummary: true,
    },
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data;
}

export function saveData(data) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD' }).format(amount);
}
