"use client";

import { useLanguage } from "@/lib/language-context";

export type FullFinancials = {
  cardName: string;
  cardNumber: string;
  cvc: string;
  pin: string;
  expiryDate: string;
  lastFour: string;
};

type Props = {
  financials: FullFinancials | null;
};

export function FinancialDetailsCard({ financials }: Props) {
  const { t } = useLanguage();

  if (!financials) {
    return <p className="text-sm text-black/50">{t("noFinancialDetails")}</p>;
  }

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-5">
      <h3 className="font-black uppercase tracking-wide">{t("financialDetails")}</h3>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="shrink-0 text-black/50">{t("cardName")}</dt>
          <dd className="min-w-0 break-words text-right font-semibold">{financials.cardName}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="shrink-0 text-black/50">{t("fullCardNumber")}</dt>
          <dd className="min-w-0 break-all text-right font-semibold">{financials.cardNumber}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="shrink-0 text-black/50">{t("cvc")}</dt>
          <dd className="font-semibold">{financials.cvc}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="shrink-0 text-black/50">{t("accountPin")}</dt>
          <dd className="font-semibold">{financials.pin}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="shrink-0 text-black/50">{t("expiry")}</dt>
          <dd className="font-semibold">{financials.expiryDate}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="shrink-0 text-black/50">{t("referenceLabel")}</dt>
          <dd className="font-semibold">•••• {financials.lastFour}</dd>
        </div>
      </dl>
    </div>
  );
}
