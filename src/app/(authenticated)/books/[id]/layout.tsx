import { notFound } from "next/navigation";
import { getBookById } from "@/data/books";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";

interface BookLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export default async function BookLayout({ children, params }: BookLayoutProps) {
  const { id } = await params;
  const session = await auth.api.getSession({ headers: await headers() });
  
  // This should never happen since parent layout already checks auth
  if (!session) {
    return null;
  }

  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="border-b bg-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <Link href="/overview" className="text-xl font-bold">
                Bookclub
              </Link>
              <div className="flex space-x-4">
                <Link href={`/books/${id}`} className="text-gray-700 hover:text-gray-900">
                  Overview
                </Link>
                <Link href={`/books/${id}/progress`} className="text-gray-700 hover:text-gray-900">
                  Progress
                </Link>
                <Link href={`/books/${id}/highlights`} className="text-gray-700 hover:text-gray-900">
                  Highlights
                </Link>
                <Link href={`/books/${id}/discussion`} className="text-gray-700 hover:text-gray-900">
                  Discussion
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{book.title}</span>
              <Button variant="outline" size="sm" asChild>
                <Link href="/billing">Billing</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>
      <div className="container mx-auto px-4 py-8 space-y-8">
        {children}
      </div>
    </div>
  );
}