import { Suspense } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getSubscriptions } from "@/data/subscriptions";
import { AuthenticatedNav as AuthenticatedNavClient, Loading } from "./client";

async function AuthenticatedNav({ 
  bookTitle,
  navigationLinks 
}: {
  bookTitle?: string;
  navigationLinks?: Array<{ href: string; label: string }>;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return null;
  }

  // Create promises for data fetching
  const subscriptionsPromise = getSubscriptions(session.user.id);

  return (
    <Suspense fallback={<Loading />}>
      <AuthenticatedNavClient 
        session={session}
        subscriptionsPromise={subscriptionsPromise}
        bookTitle={bookTitle}
        navigationLinks={navigationLinks}
      />
    </Suspense>
  );
}

export { AuthenticatedNav };