import { notFound } from "next/navigation";
import { getBookById } from "@/data/books";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { type Metadata } from "next";

interface BookPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;
  const session = await auth.api.getSession({ headers: await headers() });

  // Session check is handled by parent layouts
  if (!session) {
    return null;
  }

  // Fetch book details
  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{book.title}</h1>
        <p className="text-gray-600 mt-2">by {book.author}</p>
      </div>

      <div className="bg-white p-6 rounded-lg border">
        {book.description && (
          <div className="mb-4">
            <h3 className="text-lg font-medium mb-2">Description</h3>
            <p className="text-gray-700">{book.description}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 text-sm">
          {book.publishedDate && (
            <div>
              <span className="font-medium">Published:</span>
              <span className="ml-2 text-gray-600">
                {new Date(book.publishedDate).getFullYear()}
              </span>
            </div>
          )}
          {book.pageCount && (
            <div>
              <span className="font-medium">Pages:</span>
              <span className="ml-2 text-gray-600">{book.pageCount}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export async function generateMetadata({
  params,
}: BookPageProps): Promise<Metadata> {
  const { id } = await params;
  const book = await getBookById(id);

  if (!book) {
    return {
      title: "Book Not Found",
    };
  }

  return {
    title: `${book.title} by ${book.author} | Book Club`,
    description:
      book.description ||
      `Join the discussion about ${book.title} by ${book.author}`,
  };
}