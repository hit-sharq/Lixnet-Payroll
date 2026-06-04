import { auth, currentUser } from "@clerk/nextjs/server";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

const RETRY_CODES = ["ETIMEDOUT", "ECONNREFUSED", "ESOCKETTIMEDOUT", "ECONNRESET"];
const SUPER_ADMIN_ID = process.env.SUPER_ADMIN_CLERK_ID!;

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 3): Promise<T> {
  let lastError: unknown;
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (error: unknown) {
      lastError = error;
      const code = (error as { code?: string })?.code;
      if (RETRY_CODES.includes(code ?? "") && i < maxRetries) {
        await new Promise((resolve) => setTimeout(resolve, 300 * Math.pow(1.5, i)));
        continue;
      }
      break;
    }
  }
  throw lastError;
}

export async function getCurrentDbUser(): Promise<{
  id: string;
  clerkId: string;
  email: string;
  name: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
} | null> {
  const { userId } = await auth();
  if (!userId) return null;

  if (userId === SUPER_ADMIN_ID) {
    const clerkUser = await currentUser().catch(() => null);
    const email = clerkUser?.emailAddresses?.[0]?.emailAddress ?? `${userId}@clerk.user`;
    const name = `${clerkUser?.firstName ?? ""} ${clerkUser?.lastName ?? ""}`.trim() || "Super Admin";
    return {
      id: `super-${userId}`,
      clerkId: userId,
      email,
      name,
      role: Role.SUPER_ADMIN,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  try {
    const existing = await withRetry(() =>
      prisma.user.findUnique({ where: { clerkId: userId } }) as Promise<{
        id: string;
        clerkId: string;
        email: string;
        name: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
      } | null>
    );
    if (existing) return existing;

    const clerkUser = await currentUser().catch(() => null);
    if (!clerkUser) return null;

    const email = clerkUser.emailAddresses[0]?.emailAddress ?? `${userId}@clerk.user`;
    const name = `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() || "User";

    const existingByEmail = await withRetry(() =>
      prisma.user.findUnique({ where: { email } }) as Promise<{
        id: string;
        clerkId: string;
        email: string;
        name: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
      } | null>
    );

    if (existingByEmail) {
      return (await withRetry(() =>
        prisma.user.update({
          where: { id: existingByEmail.id },
          data: { clerkId: userId, name },
        })
      )) as {
        id: string;
        clerkId: string;
        email: string;
        name: string;
        role: Role;
        createdAt: Date;
        updatedAt: Date;
      };
    }

    return (await withRetry(() =>
      prisma.user.create({
        data: {
          clerkId: userId,
          email,
          name,
          role: Role.EMPLOYEE,
        },
      })
    )) as {
      id: string;
      clerkId: string;
      email: string;
      name: string;
      role: Role;
      createdAt: Date;
      updatedAt: Date;
    };
  } catch (error: unknown) {
    const code = (error as { code?: string })?.code;
    if (code === "P2002") {
      try {
        return (await withRetry(() =>
          prisma.user.findUnique({ where: { clerkId: userId } })
        )) as {
          id: string;
          clerkId: string;
          email: string;
          name: string;
          role: Role;
          createdAt: Date;
          updatedAt: Date;
        } | null;
      } catch {
        // ignore
      }
    }
    console.error("[Auth] Database error:", error);
    return null;
  }
}
