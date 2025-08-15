"use server";

import { db } from "@/db";
import { readers } from "@/db/schema";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const updateProgressSchema = z.object({
  bookId: z.string().min(1, "Book ID is required"),
  currentPage: z.coerce.number().min(0, "Current page must be 0 or greater"),
  currentChapter: z.string().optional(),
});

export async function updateReadingProgress(
  prevState: { success: boolean; error: string | null },
  formData: FormData
) {
  try {
    // Get session
    const session = await auth.api.getSession({ headers: await headers() });
    
    if (!session?.user) {
      return {
        success: false,
        error: "You must be logged in to update reading progress",
      };
    }

    // Validate form data
    const validatedData = updateProgressSchema.safeParse({
      bookId: formData.get("bookId"),
      currentPage: formData.get("currentPage"),
      currentChapter: formData.get("currentChapter"),
    });

    if (!validatedData.success) {
      return {
        success: false,
        error: validatedData.error.issues[0]?.message || "Invalid input",
      };
    }

    const { bookId, currentPage, currentChapter } = validatedData.data;

    // Check if reader record exists
    const existingReader = await db
      .select()
      .from(readers)
      .where(and(eq(readers.userId, session.user.id), eq(readers.bookId, bookId)))
      .limit(1);

    const now = new Date();

    if (existingReader.length > 0) {
      // Update existing reader record
      await db
        .update(readers)
        .set({
          currentPage,
          currentChapter: currentChapter || null,
          updatedAt: now,
          // Update status based on progress
          status: currentPage === 0 ? "reading" : "reading", // Could add logic for "completed" if currentPage >= pageCount
        })
        .where(and(eq(readers.userId, session.user.id), eq(readers.bookId, bookId)));
    } else {
      // Create new reader record
      await db.insert(readers).values({
        id: crypto.randomUUID(),
        userId: session.user.id,
        bookId,
        currentPage,
        currentChapter: currentChapter || null,
        status: "reading",
        startedAt: now,
        createdAt: now,
        updatedAt: now,
      });
    }

    // Revalidate the book page to show updated progress
    revalidatePath(`/books/${bookId}`);

    return {
      success: true,
      error: null,
    };
  } catch (error) {
    console.error("Error updating reading progress:", error);
    return {
      success: false,
      error: "Failed to update reading progress. Please try again.",
    };
  }
}