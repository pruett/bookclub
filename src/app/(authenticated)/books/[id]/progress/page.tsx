import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getBookById } from "@/data/books";
import { notFound } from "next/navigation";

interface BookProgressPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookProgressPage({ params }: BookProgressPageProps) {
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
        <h1 className="text-3xl font-bold">Reading Progress</h1>
        <p className="text-gray-600 mt-2">Track your progress through {book.title}</p>
      </div>

      <div className="flex flex-col items-center justify-center py-16">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Coming Soon</h2>
          <p className="text-gray-500 max-w-md">
            Reading progress tracking is currently in development. 
            Soon you&apos;ll be able to update your reading status, set goals, and track completion.
          </p>
        </div>
      </div>
    </>
  );
}