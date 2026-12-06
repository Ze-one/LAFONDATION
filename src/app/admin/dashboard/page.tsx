import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminDashboardContent } from "@/components/admin/admin-dashboard-content";
import { ChatWrapper } from "@/components/chat/chat-wrapper";
import { getRegistrationDetails } from "@/lib/registration-details";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Administration",
  description: "Tableau de bord administrateur SAMUEL ET'00 - Gestion des utilisateurs et documents.",
};

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id || session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const [totalUsers, pendingApprovals, totalDeposits, queriedUsers] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({
      where: { status: { in: ["PENDING", "UNDER_REVIEW"] } },
    }),
    prisma.financialDetail.count(),
    prisma.user.findMany({
      select: {
        id: true,
        fullName: true,
        email: true,
        status: true,
        role: true,
        city: true,
        address: true,
        createdAt: true,
        documents: {
          where: { type: "RECEIPT" },
          select: { adminNote: true },
          orderBy: { createdAt: "desc" },
          take: 1,
        },
        financials: { select: { cardName: true, expiryDate: true, lastFour: true } },
        _count: { select: { documents: true, notifications: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  const users = queriedUsers.map(({ documents, ...user }) => ({
    ...user,
    ...getRegistrationDetails(documents[0]?.adminNote),
  }));

  return (
    <>
      <AdminDashboardContent 
        totalUsers={totalUsers} 
        pendingApprovals={pendingApprovals} 
        totalDeposits={totalDeposits} 
        users={users} 
      />
      <ChatWrapper userId={session.user.id} userRole={session.user.role} />
    </>
  );
}
