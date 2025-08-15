"use server";

import { db } from "@/db";
import { readers } from "@/db/schema";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { nanoid } from "nanoid";
import { redirect } from "next/navigation";
import { eq, and } from "drizzle-orm";

export async function joinAsReader(bookId: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  try {
    // Check if user is already a reader
    const existingReader = await db
      .select()
      .from(readers)
      .where(
        and(
          eq(readers.userId, session.user.id),
          eq(readers.bookId, bookId)
        )
      )
      .limit(1);

    if (existingReader.length > 0) {
      return { success: false, message: "You are already a reader of this book" };
    }

    // Add user as a reader
    await db.insert(readers).values({
      id: nanoid(),
      userId: session.user.id,
      bookId: bookId,
      status: "reading",
      currentPage: 0,
      startedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    revalidatePath("/overview");
    return { success: true, message: "Successfully joined as a reader!" };
  } catch (error) {
    console.error("Error joining as reader:", error);
    return { success: false, message: "Failed to join as reader" };
  }
}

export async function updateReadingStatus(bookId: string, status: "reading" | "completed" | "dropped") {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  try {
    const updateData: {
      status: "reading" | "completed" | "dropped";
      updatedAt: Date;
      completedAt?: Date;
    } = {
      status,
      updatedAt: new Date(),
    };

    if (status === "completed") {
      updateData.completedAt = new Date();
    }

    await db
      .update(readers)
      .set(updateData)
      .where(
        and(
          eq(readers.userId, session.user.id),
          eq(readers.bookId, bookId)
        )
      );

    revalidatePath("/overview");
    return { success: true, message: `Book status updated to ${status}!` };
  } catch (error) {
    console.error("Error updating reading status:", error);
    return { success: false, message: "Failed to update reading status" };
  }
}

export async function updateReadingProgress(bookId: string, currentPage: number, currentChapter?: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  try {
    const updateData: {
      currentPage: number;
      updatedAt: Date;
      currentChapter?: string;
    } = {
      currentPage,
      updatedAt: new Date(),
    };

    if (currentChapter) {
      updateData.currentChapter = currentChapter;
    }

    await db
      .update(readers)
      .set(updateData)
      .where(
        and(
          eq(readers.userId, session.user.id),
          eq(readers.bookId, bookId)
        )
      );

    revalidatePath("/overview");
    return { success: true, message: "Reading progress updated!" };
  } catch (error) {
    console.error("Error updating reading progress:", error);
    return { success: false, message: "Failed to update reading progress" };
  }
}