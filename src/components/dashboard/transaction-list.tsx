"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/language-context";
import type { TranslationKey } from "@/lib/language-context";

type Transaction = {
  id: string;
  reference: string;
  type: string;
  amount: string | number;
  currency: string;
  status: string;
  description: string | null;
  createdAt: Date | string;
};

export function TransactionList({ initialTransactions }: { initialTransactions: Transaction[] }) {
  const { t } = useLanguage();
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);

  useEffect(() => {
    const timer = setInterval(async () => {
      try {
        const res = await fetch("/api/transactions", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { transactions: Transaction[] };
        setTransactions(data.transactions);
      } catch {
        // Best-effort polling; keep existing UI state on transient failures.
      }
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const typeLabels: Record<string, TranslationKey> = {
    DISBURSEMENT: "typeDisbursement",
    GRANT: "typeGrant",
    LOAN: "typeLoan",
    REIMBURSEMENT: "typeReimbursement",
  };

  const statusLabels: Record<string, TranslationKey> = {
    PENDING: "transactionPending",
    COMPLETED: "transactionCompleted",
    REJECTED: "transactionRejected",
    CANCELLED: "transactionCancelled",
  };

  const statusColors: Record<string, string> = {
    PENDING: "text-yellow-600",
    COMPLETED: "text-green-600",
    REJECTED: "text-red-600",
    CANCELLED: "text-slate-500",
  };

  const formatAmount = (amount: string | number, currency: string) => {
    const value = typeof amount === "number" ? amount : Number.parseFloat(amount);
    const safeValue = Number.isFinite(value) ? value : 0;
    return `${safeValue.toFixed(2)} ${currency}`;
  };

  if (transactions.length === 0) {
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-8 text-center shadow-sm">
        <p className="text-sm text-black/50">{t("noTransactions")}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f6e900] hover:shadow-xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-black">{t("transactions")}</h2>
        <p className="text-sm text-black/55">{t("transactionList")}</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-black/10">
              <th className="pb-3 text-xs font-bold text-black/50 uppercase tracking-wider">{t("transactionDate")}</th>
              <th className="pb-3 text-xs font-bold text-black/50 uppercase tracking-wider">{t("transactionReference")}</th>
              <th className="pb-3 text-xs font-bold text-black/50 uppercase tracking-wider">{t("transactionType")}</th>
              <th className="pb-3 text-xs font-bold text-black/50 uppercase tracking-wider text-right">{t("transactionAmount")}</th>
              <th className="pb-3 text-xs font-bold text-black/50 uppercase tracking-wider">{t("transactionStatus")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/10">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-[#fbfbf8] transition-colors">
                <td className="py-4 text-sm text-black/60">
                  {new Date(tx.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </td>
                <td className="py-4 text-sm font-medium text-[#171717]">{tx.reference}</td>
                <td className="py-4 text-sm text-black/60">
                  {typeLabels[tx.type] ? t(typeLabels[tx.type]) : tx.type}
                </td>
                <td className="py-4 text-sm font-semibold text-right text-[#171717]">
                  {formatAmount(tx.amount, tx.currency)}
                </td>
                <td className="py-4 text-sm">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[tx.status] || "text-slate-500"}`}>
                    {statusLabels[tx.status] ? t(statusLabels[tx.status]) : tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {transactions.some((tx) => tx.description) && (
        <div className="mt-4 p-4 rounded-xl bg-[#f7f8f8]">
          <p className="text-xs font-bold text-black/50 uppercase">{t("transactionDescription")}</p>
          <ul className="mt-2 space-y-2 text-sm text-black/60">
            {transactions
              .filter((tx) => tx.description)
              .map((tx) => (
                <li key={tx.id} className="flex justify-between">
                  <span>{tx.reference}</span>
                  <span className="text-left max-w-[60%]">{tx.description}</span>
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}