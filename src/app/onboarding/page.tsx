import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { UserProfile } from "@/components/user-profile";
import { Suspense } from "react";

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-gray-900">BookClub</h1>
            </div>
            <Suspense
              fallback={
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
                  <div className="flex flex-col gap-1">
                    <div className="w-24 h-4 bg-gray-200 rounded animate-pulse" />
                    <div className="w-32 h-3 bg-gray-200 rounded animate-pulse" />
                  </div>
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse" />
                }
              >
                <UserProfile session={session} />
              </Suspense>
            </Suspense>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome page
          </h2>
          <p className="text-gray-600">
            Do stuff for first user visit like update settings, prompt to join
            current book club of the month, etc.
          </p>
        </div>
      </main>
    </div>
  );
}
