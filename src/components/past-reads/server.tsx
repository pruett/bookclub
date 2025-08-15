import { Suspense } from "react";
import { PastReads, Loading } from "./client";
import { getUserCompletedBooks, getAllBookStats } from "@/data/books";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function PastReadsSection() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  // Create promises for parallel data fetching
  const completedBooksPromise = getUserCompletedBooks(session.user.id);
  const bookStatsPromise = getAllBookStats();

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Past Reads</h2>
      <Suspense fallback={<Loading />}>
        <PastReads
          completedBooksPromise={completedBooksPromise}
          bookStatsPromise={bookStatsPromise}
        />
      </Suspense>
    </div>
  );
}