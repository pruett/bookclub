import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getBookById } from "@/data/books";
import { notFound } from "next/navigation";
import { Book } from "@/components/ui/book";

interface BookOverviewPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookOverviewPage({ params }: BookOverviewPageProps) {
  const { id } = await params;
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Session check and book fetching handled by parent layouts
  if (!session) {
    return null;
  }

  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Book Overview</h1>
        <p className="text-gray-600 mt-2">Detailed information about {book.title}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 py-8">
        {/* Book 3D Render */}
        <div className="flex justify-center lg:justify-start">
          <Book
            title={book.title}
            author={book.author}
          />
        </div>

        {/* Book Details */}
        <div className="flex-1 space-y-6">
          <div>
            <h2 className="text-2xl font-semibold mb-2">{book.title}</h2>
            <p className="text-lg text-gray-600 mb-1">by {book.author}</p>
          </div>

          {book.description && (
            <div>
              <h3 className="text-lg font-medium mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{book.description}</p>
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
    </>
  );
}