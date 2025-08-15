import "server-only";

import { db } from "@/db";
import { subscription, type Subscription } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getSubscriptions(
  userId: string
): Promise<Subscription[]> {
  try {
    return await db
      .select()
      .from(subscription)
      .where(eq(subscription.referenceId, userId));
  } catch (error) {
    console.error("Error fetching user stripe subscriptions:", error);
    return [];
  }
}
