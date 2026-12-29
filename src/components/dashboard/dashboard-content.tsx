"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadCenter } from "./upload-center";
import { TransactionList } from "./transaction-list";
import { NotificationCenter } from "./notification-center";
import { ProfileMenu } from "@/components/profile-menu";
import { Status, DocStatus } from "@prisma/client";

interface UserDoc {
  id: string;
  fileName: string;
  fileUrl: string;
  type: string;
  status: DocStatus;
  createdAt: Date;
}

interface UserNotification {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

interface User {
  id: string;
  fullName: string;
  email: string;
  status: Status;
  role: string;
  city: string | null;
  address: string | null;
  language: string;
  theme: string;
  createdAt: Date;
  documents: UserDoc[];
  notifications: UserNotification[];
}

interface OtherDoc {
  id: string;
  label: string;
  status: DocStatus;
}

interface CustomRequest {
  id: string;
  name: string;
  status: string;
}

interface Transaction {
  id: string;
  reference: string;
  type: string;
  amount: string | number;
  currency: string;
  status: string;
  description: string | null;
  createdAt: Date;
}

type Tab = "overview" | "documents" | "transactions";

export function DashboardContent({ 
  user, 
  otherDocs, 
  signedReceipt, 
  certificate,
  customRequests = [],
  transactions = []
}: { 
  user: User; 
  otherDocs: OtherDoc[]; 
  signedReceipt: OtherDoc | null; 
  certificate: OtherDoc | null;
  customRequests?: CustomRequest[];
  transactions?: Transaction[];
}) {
  const { t } = useLanguage();
  const [tab, setTab] = useState<Tab>("overview");

  const completedTotal = transactions
    .filter((transaction) => transaction.status === "COMPLETED")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);
  const pendingCount = transactions.filter((transaction) => transaction.status === "PENDING").length;
  const currency = transactions[0]?.currency ?? "USD";

  return (
    <main className="min-h-dvh bg-[#fbfbf8] px-4 py-10 text-[#171717] sm:py-16">
      <div className="mx-auto max-w-4xl space-y-6">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-[#171717] p-6 text-white shadow-xl"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-black">{t("welcome")}, {user.fullName} 👋</h1>
              <NotificationCenter
                initialStatus={user.status}
                initialNotifications={user.notifications.map((n) => ({
                  id: n.id,
                  title: n.title,
                  message: n.message,
                  createdAt: n.createdAt.toISOString(),
                }))}
              />
            </div>
            <ProfileMenu userName={user.fullName} userRole={user.role} />
          </div>
        </motion.header>

        <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-1 shadow-sm">
          <button
            onClick={() => setTab("overview")}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-all duration-300 ${
              tab === "overview"
                ? "bg-[#f6e900] text-[#171717]"
                : "text-black/50 hover:text-black"
            }`}
          >
            {t("downloadReceipt")}
          </button>
          <button
            onClick={() => setTab("documents")}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-all duration-300 ${
              tab === "documents"
                ? "bg-[#f6e900] text-[#171717]"
                : "text-black/50 hover:text-black"
            }`}
          >
            {t("uploadDocumentsTitle")}
          </button>
          <button
            onClick={() => setTab("transactions")}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-all duration-300 ${
              tab === "transactions"
                ? "bg-[#f6e900] text-[#171717]"
                : "text-black/50 hover:text-black"
            }`}
          >
            {t("transactions")}
          </button>
        </div>

        {tab === "overview" ? (
          <div className="grid gap-6">
            <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f6e900] hover:shadow-xl">
              <div className="flex items-start gap-4">
                <div>
                  <h2 className="text-lg font-black">{t("downloadReceipt")}</h2>
                  <p className="mt-1 text-sm text-black/55">{t("generatePdfInfo")}</p>
                </div>
                <Button asChild className="ml-auto bg-[#f6e900] text-[#171717] hover:bg-[#171717] hover:text-white">
                  <a href="/api/receipt" download>
                    {t("download")} (.pdf)
                  </a>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f6e900] hover:shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-black">{t("fundingOverview")}</h2>
                  <p className="mt-1 text-sm text-black/55">{t("fundingOverviewDesc")}</p>
                </div>
                <button
                  onClick={() => setTab("transactions")}
                  className="shrink-0 text-sm font-bold text-[#171717] underline underline-offset-4 hover:text-[#9c9200]"
                >
                  {t("viewTransactions")}
                </button>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl bg-[#f7f8f8] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-black/50">{t("totalReceived")}</p>
                  <p className="mt-1 text-xl font-black">{completedTotal.toFixed(2)} {currency}</p>
                </div>
                <div className="rounded-xl bg-[#f7f8f8] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-black/50">{t("pendingCount")}</p>
                  <p className="mt-1 text-xl font-black">{pendingCount}</p>
                </div>
                <div className="rounded-xl bg-[#f7f8f8] p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-black/50">{t("transactionCount")}</p>
                  <p className="mt-1 text-xl font-black">{transactions.length}</p>
                </div>
              </div>
            </div>

            {customRequests.length > 0 && (
              <div className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f6e900] hover:shadow-xl">
                <h2 className="text-lg font-black">{t("customRequestsTitle")}</h2>
                <p className="mt-1 text-sm text-black/55">{t("customRequestsDesc")}</p>
                <div className="mt-4 space-y-3">
                  {customRequests.map((req) => (
                    <div key={req.id} className="flex justify-between items-center border border-slate-700 rounded p-3">
                      <span className="text-sm font-semibold">{req.name}</span>
                      <span className={`text-sm ${req.status === "COMPLETED" ? "text-green-600" : "text-yellow-600"}`}>
                        {req.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : tab === "transactions" ? (
          <TransactionList initialTransactions={transactions} />
        ) : (
          <Card className="border-black/10 bg-[#fbfbf8] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#f6e900] hover:shadow-xl">
            <CardHeader>
              <CardTitle>{t("uploadDocumentsTitle")}</CardTitle>
              <CardDescription>
                {t("uploadDocumentsDesc")}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <UploadCenter
                signedReceiptStatus={signedReceipt?.status ?? "PENDING"}
                certificateStatus={certificate?.status ?? "PENDING"}
                otherDocs={otherDocs.map((doc) => ({
                  id: doc.id,
                  label: doc.label,
                  status: doc.status,
                }))}
                customRequests={customRequests}
              />
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
