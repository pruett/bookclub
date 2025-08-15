import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { stripe } from "@better-auth/stripe";
import Stripe from "stripe";
import { db } from "@/db";
import {
  user,
  session,
  account,
  verification,
  subscription,
} from "@/db/schema";
import { SUBSCRIPTION_PLANS } from "@/lib/plans";

if (!process.env.BETTER_AUTH_SECRET) {
  throw new Error("BETTER_AUTH_SECRET environment variable is required");
}

const stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-07-30.basil",
});

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user,
      session,
      account,
      verification,
      subscription,
    },
  }),
  emailAndPassword: {
    enabled: false,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },
  plugins: [
    stripe({
      stripeClient,
      stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,
      createCustomerOnSignUp: true,
      onCustomerCreate: async (
        { customer, stripeCustomer, user }
      ) => {
        // Do something with the newly created customer
        console.log(
          `Customer ${customer.id} created for user ${user.id}. Stripe customer id: ${stripeCustomer.id}`
        );
      },
      subscription: {
        enabled: true,
        plans: SUBSCRIPTION_PLANS,
      },
      onEvent: async (event) => {
        // Handle any Stripe event
        console.log(`Event ${event.type} received for user ${user.id}`);
      },
      onSubscriptionComplete: async ({
        subscription,
        plan,
      }: {
        event: unknown;
        subscription: { id: string; referenceId: string };
        stripeSubscription: unknown;
        plan: { name: string };
      }) => {
        // Called when a subscription is successfully created
        console.log(
          `Subscription ${subscription.id} completed`,
          plan
        );
        // await sendWelcomeEmail(subscription.referenceId, plan.name);
      },
      onSubscriptionUpdate: async ({ subscription }: {
        event: unknown;
        subscription: { id: string };
      }) => {
        // Called when a subscription is updated
        console.log(`Subscription ${subscription.id} updated`);
      },
      onSubscriptionCancel: async ({ }: {
        event: unknown;
        subscription: { referenceId: string };
        stripeSubscription: unknown;
        cancellationDetails: unknown;
      }) => {
        // Called when a subscription is canceled
        // await sendCancellationEmail(subscription.referenceId);
      },
      onSubscriptionDeleted: async ({ subscription }: {
        event: unknown;
        subscription: { id: string };
        stripeSubscription: unknown;
      }) => {
        // Called when a subscription is deleted
        console.log(`Subscription ${subscription.id} deleted`);
      },
    }),
  ],
  secret: process.env.BETTER_AUTH_SECRET,
  // baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
  // trustedOrigins: ["http://localhost:3000"],
});

export type Session = typeof auth.$Infer.Session;
