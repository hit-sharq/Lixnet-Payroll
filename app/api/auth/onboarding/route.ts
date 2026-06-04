import { auth, currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

const ALLOWED_SELF_ROLES: Role[] = [Role.EMPLOYEE, Role.MANAGER, Role.HR_ADMIN, Role.FINANCE];
const SUPER_ADMIN_ID = process.env.SUPER_ADMIN_CLERK_ID!;

/** GET — check if user has a DB record */
export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { clerkId: userId } });
  return NextResponse.json({ exists: !!user, role: user?.role ?? null });
}

/** POST — create or update the user's DB record with their chosen role */
export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const { role } = body;

  // Super admin is auto-assigned from env — no picker needed
  if (userId === SUPER_ADMIN_ID) {
    const existing = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (existing) return NextResponse.json({ success: true, user: existing, alreadyExists: true });

    const clerkUser = await currentUser();
    if (!clerkUser) return NextResponse.json({ error: "Clerk user not found" }, { status: 404 });

    const user = await prisma.user.create({
      data: {
        clerkId: userId,
        email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
        name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() || "Super Admin",
        role: Role.SUPER_ADMIN,
      },
    });
    return NextResponse.json({ success: true, user });
  }

  // Everyone else picks from ALLOWED_SELF_ROLES
  if (!role || !ALLOWED_SELF_ROLES.includes(role as Role)) {
    return NextResponse.json(
      { error: `Invalid role. Allowed: ${ALLOWED_SELF_ROLES.join(", ")}` },
      { status: 400 },
    );
  }

  const existing = await prisma.user.findUnique({ where: { clerkId: userId } });
  if (existing) {
    if (existing.role !== role) {
      await prisma.user.update({ where: { clerkId: userId }, data: { role } });
    }
    return NextResponse.json({ success: true, user: { ...existing, role }, alreadyExists: true });
  }

  const clerkUser = await currentUser();
  if (!clerkUser) return NextResponse.json({ error: "Clerk user not found" }, { status: 404 });

  const user = await prisma.user.create({
    data: {
      clerkId: userId,
      email: clerkUser.emailAddresses[0]?.emailAddress ?? "",
      name: `${clerkUser.firstName ?? ""} ${clerkUser.lastName ?? ""}`.trim() || "User",
      role: role as Role,
    },
  });

  return NextResponse.json({ success: true, user });
}
