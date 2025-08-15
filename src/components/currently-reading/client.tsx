"use client";

import { use } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, MessageSquare } from "lucide-react";
import type { Book, Reader } from "@/db/schema";

interface BookWithReader {
  book: Book;
  reader: Reader;
}

interface BookStats {
  readerCountMap: Map<string, number>;
  commentCountMap: Map<string, number>;
}

interface CurrentlyReadingProps {
  currentlyReadingPromise: Promise<BookWithReader[]>;
  bookStatsPromise: Promise<BookStats>;
}

interface BookItemProps {
  book: Book;
  reader: Reader;
  bookStats: BookStats;
}

function BookItem({ book, reader, bookStats }: BookItemProps) {
  return (
    <div className="flex flex-col">
      <Link href={`/books/${book.id}`}>
        <Card className="relative aspect-[3/4] hover:shadow-lg transition-shadow cursor-pointer overflow-hidden rounded-none bg-card">
          {/* Reading Badge */}
          <Badge className="absolute top-2 left-2 bg-blue-500 text-white z-10 rounded-none">
            Reading
          </Badge>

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

function CurrentlyReading({
  currentlyReadingPromise,
  bookStatsPromise,
}: CurrentlyReadingProps) {
  const currentlyReading = use(currentlyReadingPromise);
  const bookStats = use(bookStatsPromise);

  if (currentlyReading.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No books currently being read</p>
        <Link 
          href="/bookshelf" 
          className="text-primary hover:underline text-sm mt-2 inline-block"
        >
          Browse books to start reading
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {currentlyReading.map(({ book, reader }) => (
        <BookItem
          key={book.id}
          book={book}
          reader={reader}
          bookStats={bookStats}
        />
      ))}
    </div>
  );
}

function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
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

export { CurrentlyReading, Loading };