"use client";

import { use } from "react";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, MessageSquare } from "lucide-react";
import { getCurrentMonthRange } from "@/lib/utils/date";
import type { Book, Reader } from "@/db/schema";

interface BookWithReader {
  book: Book;
  reader: Reader;
}

interface BookStatus {
  isCurrentlyReading: boolean;
  isCompleted: boolean;
  isDropped: boolean;
}

interface BookStats {
  readerCountMap: Map<string, number>;
  commentCountMap: Map<string, number>;
}

interface BookshelfGridProps {
  booksPromise: Promise<Book[]>;
  currentlyReadingPromise: Promise<BookWithReader[]>;
  completedBooksPromise: Promise<BookWithReader[]>;
  droppedBooksPromise: Promise<BookWithReader[]>;
  bookStatsPromise: Promise<BookStats>;
}

interface BookItemProps {
  book: Book;
  status: BookStatus;
  isFeatured: boolean;
  bookStats: BookStats;
}

function BookItem({
  book,
  status,
  isFeatured,
  bookStats,
}: BookItemProps) {
  return (
    <div className="flex flex-col">
      <Link href={`/books/${book.id}`}>
        <Card className="relative aspect-[3/4] hover:shadow-lg transition-shadow cursor-pointer overflow-hidden rounded-none bg-card">
          {/* Featured Badge */}
          {isFeatured && (
            <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground z-10 rounded-none">
              Featured
            </Badge>
          )}
          
          {/* Reading Status Badge */}
          {status.isCurrentlyReading && (
            <Badge className="absolute top-2 left-2 bg-blue-500 text-white z-10 rounded-none">
              Reading
            </Badge>
          )}
          
          {status.isCompleted && (
            <Badge className="absolute top-2 left-2 bg-gray-500 text-white z-10 rounded-none">
              Finished
            </Badge>
          )}

          {/* Title and Author - positioned at bottom left */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-semibold text-card-foreground text-sm leading-tight line-clamp-2 mb-1">
              {book.title}
            </h3>
            <p className="text-card-foreground text-xs uppercase tracking-wide">
              {book.author}
            </p>
          </div>
        </Card>
      </Link>
      
      {/* Book Stats - underneath the card */}
      <div className="flex items-center space-x-3 text-xs text-muted-foreground mt-2">
        <div className="flex items-center space-x-1">
          <Users className="h-3 w-3" />
          <span>{bookStats.readerCountMap.get(book.id) || 0} reading</span>
        </div>
        <div className="flex items-center space-x-1">
          <MessageSquare className="h-3 w-3" />
          <span>{bookStats.commentCountMap.get(book.id) || 0} comments</span>
        </div>
      </div>
    </div>
  );
}

function BookshelfGrid({
  booksPromise,
  currentlyReadingPromise,
  completedBooksPromise,
  droppedBooksPromise,
  bookStatsPromise,
}: BookshelfGridProps) {
  const books = use(booksPromise);
  const currentlyReading = use(currentlyReadingPromise);
  const completedBooks = use(completedBooksPromise);
  const droppedBooks = use(droppedBooksPromise);
  const bookStats = use(bookStatsPromise);

  // Create lookup maps for O(1) status checking
  const currentlyReadingMap = new Map(
    currentlyReading.map((item) => [item.book.id, item])
  );
  const completedBooksMap = new Map(
    completedBooks.map((item) => [item.book.id, item])
  );
  const droppedBooksMap = new Map(
    droppedBooks.map((item) => [item.book.id, item])
  );

  const getBookStatus = (bookId: string): BookStatus => {
    return {
      isCurrentlyReading: currentlyReadingMap.has(bookId),
      isCompleted: completedBooksMap.has(bookId),
      isDropped: droppedBooksMap.has(bookId),
    };
  };

  const isFeaturedThisMonth = (book: Book): boolean => {
    if (!book.featuredMonth) return false;

    const { firstOfMonth, lastOfMonth } = getCurrentMonthRange();
    const featuredDate = new Date(book.featuredMonth);

    return featuredDate >= firstOfMonth && featuredDate <= lastOfMonth;
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {books.map((book) => {
        const status = getBookStatus(book.id);
        const isFeatured = isFeaturedThisMonth(book);

        return (
          <BookItem
            key={book.id}
            book={book}
            status={status}
            isFeatured={isFeatured}
            bookStats={bookStats}
          />
        );
      })}
    </div>
  );
}

function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex flex-col">
          <Skeleton className="aspect-[3/4] rounded-none animate-pulse" />
          <div className="flex items-center space-x-3 mt-2">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      ))}
    </div>
  );
}

export { BookshelfGrid, Loading };
