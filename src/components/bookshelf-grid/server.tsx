import { Suspense } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import {
  getAllBooks,
  getUserCurrentlyReading,
  getUserCompletedBooks,
  getUserDroppedBooks,
  getAllBookStats,
} from "@/data/books";
import { BookshelfGrid as BookshelfGridClient, Loading } from "./client";

async function BookshelfGrid() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return null;
  }

  const booksPromise = getAllBooks();
  const currentlyReadingPromise = getUserCurrentlyReading(session.user.id);
  const completedBooksPromise = getUserCompletedBooks(session.user.id);
  const droppedBooksPromise = getUserDroppedBooks(session.user.id);
  const bookStatsPromise = getAllBookStats();

  return (
    <Suspense fallback={<Loading />}>
      <BookshelfGridClient
        booksPromise={booksPromise}
        currentlyReadingPromise={currentlyReadingPromise}
        completedBooksPromise={completedBooksPromise}
        droppedBooksPromise={droppedBooksPromise}
        bookStatsPromise={bookStatsPromise}
      />
    </Suspense>
  );
}

export { BookshelfGrid };
