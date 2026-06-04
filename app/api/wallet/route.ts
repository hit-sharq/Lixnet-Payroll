import { getCurrentDbUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const dbUser = await getCurrentDbUser();
    if (!dbUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // All authenticated users can view their own wallet.
    // SUPER_ADMIN / HR_ADMIN / FINANCE see everybody's too.
    const isAdmin = ["SUPER_ADMIN", "HR_ADMIN", "FINANCE"].includes(dbUser.role);

    let wallets = isAdmin
      ? await prisma.wallet.findMany({
          include: {
            employee: {
              select: { id: true, firstName: true, lastName: true, employeeId: true },
            },
          },
          orderBy: { updatedAt: "desc" },
        })
      : await prisma.wallet.findMany({
          where: {
            employee: { email: dbUser.email },
          },
          include: {
            employee: {
              select: { id: true, firstName: true, lastName: true, employeeId: true },
            },
          },
          orderBy: { updatedAt: "desc" },
        });

    return NextResponse.json({ wallets });
  } catch (error) {
    console.error("[Wallet List] Error:", error);
    return NextResponse.json({ error: "Failed to fetch wallets" }, { status: 500 });
  }
}
