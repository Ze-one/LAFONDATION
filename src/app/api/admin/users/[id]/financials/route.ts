import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { decryptText } from "@/lib/encryption";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (session.user.role !== "ADMIN")
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: { id },
    include: { financials: true },
  });
  if (!user?.financials) return NextResponse.json({ error: "Not found" }, { status: 404 });

  try {
    return NextResponse.json({
      cardName: user.financials.cardName,
      cardNumber: decryptText(user.financials.cardNumberEnc),
      cvc: decryptText(user.financials.cvcEnc),
      pin: decryptText(user.financials.pinEnc),
      expiryDate: user.financials.expiryDate,
      lastFour: user.financials.lastFour,
    });
  } catch {
    return NextResponse.json({ error: "Unable to decrypt financial details" }, { status: 500 });
  }
}
