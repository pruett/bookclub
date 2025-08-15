import { Suspense } from "react";
import { CurrentlyReading, Loading } from "./client";
import { getUserCurrentlyReading, getAllBookStats } from "@/data/books";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export async function CurrentlyReadingSection() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  // Create promises for parallel data fetching
  const currentlyReadingPromise = getUserCurrentlyReading(session.user.id);
  const bookStatsPromise = getAllBookStats();

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Currently Reading</h2>
      <Suspense fallback={<Loading />}>
        <CurrentlyReading
          currentlyReadingPromise={currentlyReadingPromise}
          bookStatsPromise={bookStatsPromise}
        />
      </Suspense>
    </div>
  );
}