"use client";
import { useEffect, useState, useCallback } from 'react';
import { getInitialData, saveData } from './data';

export function useBankData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const init = getInitialData();
    setData(init);
  }, []);

  const update = useCallback((fn) => {
    setData((prev) => {
      const next = typeof fn === 'function' ? fn(structuredClone(prev)) : fn;
      saveData(next);
      return next;
    });
  }, []);

  const transfer = useCallback((fromId, toId, amount, memo = 'Transfer') => {
    update((d) => {
      const from = d.accounts.find(a => a.id === fromId);
      const to = d.accounts.find(a => a.id === toId);
      const amt = Number(amount);
      if (!from || !to || !(amt > 0)) return d;
      from.balance -= amt;
      to.balance += amt;
      const now = new Date().toISOString();
      d.transactions.unshift({ id: crypto.randomUUID(), accountId: fromId, date: now, description: memo, amount: -amt });
      d.transactions.unshift({ id: crypto.randomUUID(), accountId: toId, date: now, description: memo, amount: amt });
      return d;
    });
  }, [update]);

  const payBill = useCallback((fromId, payeeId, amount) => {
    update((d) => {
      const from = d.accounts.find(a => a.id === fromId);
      const payee = d.payees.find(p => p.id === payeeId);
      const amt = Number(amount);
      if (!from || !payee || !(amt > 0)) return d;
      from.balance -= amt;
      const now = new Date().toISOString();
      d.transactions.unshift({ id: crypto.randomUUID(), accountId: fromId, date: now, description: `Payment ? ${payee.name}`, amount: -amt });
      return d;
    });
  }, [update]);

  return { data, setData: update, transfer, payBill };
}
