import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { ChatWrapper } from "@/components/chat/chat-wrapper";
import { DocType } from "@prisma/client";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tableau de bord",
  description: "Gérez vos documents, inscriptions et activités SAMUEL ET'00.",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    redirect("/login");
  }

  if (session.user.role === "ADMIN") {
    redirect("/admin/dashboard");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      documents: { orderBy: { createdAt: "desc" } },
      notifications: { orderBy: { createdAt: "desc" }, take: 10 },
      customRequests: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!user) {
    redirect("/login");
  }

  if (user.status !== "APPROVED") {
    redirect("/pending");
  }

  let transactionRecords: Awaited<ReturnType<typeof prisma.transaction.findMany>> = [];
  try {
    transactionRecords = await prisma.transaction.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    if ((error as { code?: string }).code !== "P2021") throw error;
    console.warn("Transaction table is unavailable; transaction history will be empty.");
  }

  const otherDocs = user.documents.filter((d) => d.type === DocType.OTHER).map((d) => ({
    id: d.id,
    label: d.fileName,
    status: d.status,
  }));
  const signedReceipt = user.documents.find((d) => d.type === DocType.RECEIPT);
  const certificate = user.documents.find((d) => d.type === DocType.CERTIFICATE);
  const customRequests = user.customRequests.map((r) => ({
    id: r.id,
    name: r.name,
    status: r.status,
  }));
  const transactions = transactionRecords.map((t) => ({
    id: t.id,
    reference: t.reference,
    type: t.type,
    amount: t.amount.toString(),
    currency: t.currency,
    status: t.status,
    description: t.description,
    createdAt: t.createdAt,
  }));

  return (
    <>
      <DashboardContent
        user={user}
        otherDocs={otherDocs}
        signedReceipt={signedReceipt ? { id: signedReceipt.id, label: signedReceipt.fileName, status: signedReceipt.status } : null}
        certificate={certificate ? { id: certificate.id, label: certificate.fileName, status: certificate.status } : null}
        customRequests={customRequests}
        transactions={transactions}
      />
      <ChatWrapper userId={user.id} userRole={user.role} />
    </>
  );
}
