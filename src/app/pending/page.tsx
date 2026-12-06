"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function PendingPage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      void update().catch((error: unknown) => {
        console.error("Pending approval session refresh failed:", error);
      });
    }, 15_000);

    return () => window.clearInterval(intervalId);
  }, [update]);

  useEffect(() => {
    if (!session?.user?.id) {
      if (status === "unauthenticated") router.replace("/login");
      return;
    }

    if (session.user.role === "ADMIN") {
      router.replace("/admin/dashboard");
    } else if (session.user.status === "APPROVED") {
      router.replace("/dashboard");
    }
  }, [router, session, status]);

  if (status === "loading") {
    return (
      <main className="flex min-h-dvh items-center justify-center">
        <div className="text-center">Loading...</div>
      </main>
    );
  }

  if (!session?.user?.id || session.user.status === "APPROVED" || session.user.role === "ADMIN") {
    return null;
  }

  return (
    <main className="flex min-h-dvh items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-3xl font-bold">Account Pending Approval</h1>
        <p className="text-slate-400">
          Your account is currently under review. You will receive a notification once your account has been approved.
        </p>
        <p className="text-sm text-slate-500">
          Current status: <span className="font-semibold">{session.user.status}</span>
        </p>
        <Button 
          variant="outline" 
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </main>
  );
}