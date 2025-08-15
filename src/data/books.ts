import "server-only";

import { db } from "@/db";
import { books, readers, comments } from "@/db/schema";
import { eq, and, count } from "drizzle-orm";
import { cache } from "react";

// All
export const getAllBooks = cache(async () => {
  const allBooks = await db.select().from(books).orderBy(books.createdAt);

  return allBooks;
});

export const getBookById = cache(async (id: string) => {
  const result = await db.select().from(books).where(eq(books.id, id)).limit(1);

  return result[0] || null;
});

// User
export const getUserCurrentlyReading = cache(async (userId: string) => {
  const result = await db
    .select({
      book: books,
      reader: readers,
    })
    .from(readers)
    .innerJoin(books, eq(readers.bookId, books.id))
    .where(and(eq(readers.userId, userId), eq(readers.status, "reading")))
    .orderBy(readers.updatedAt);

  return result;
});

export const getUserCompletedBooks = cache(async (userId: string) => {
  const result = await db
    .select({
      book: books,
      reader: readers,
    })
    .from(readers)
    .innerJoin(books, eq(readers.bookId, books.id))
    .where(and(eq(readers.userId, userId), eq(readers.status, "completed")))
    .orderBy(readers.completedAt);

  return result;
});

export const getUserDroppedBooks = cache(async (userId: string) => {
  const result = await db
    .select({
      book: books,
      reader: readers,
    })
    .from(readers)
    .innerJoin(books, eq(readers.bookId, books.id))
    .where(and(eq(readers.userId, userId), eq(readers.status, "dropped")))
    .orderBy(readers.updatedAt);

  return result;
});

// Stats
export const getAllBookStats = cache(async () => {
  // Get reader counts for all books
  const readerCounts = await db
    .select({
      bookId: readers.bookId,
      totalReaders: count(readers.id),
    })
    .from(readers)
    .where(eq(readers.status, "reading"))
    .groupBy(readers.bookId);

  // Get comment counts for all books
  const commentCounts = await db
    .select({
      bookId: comments.bookId,
      totalComments: count(comments.id),
    })
    .from(comments)
    .groupBy(comments.bookId);

  // Create lookup maps
  const readerCountMap = new Map(
    readerCounts.map((item) => [item.bookId, item.totalReaders])
  );
  const commentCountMap = new Map(
    commentCounts.map((item) => [item.bookId, item.totalComments])
  );

  return {
    readerCountMap,
    commentCountMap,
  };
});
