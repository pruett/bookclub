import { type StripePlan } from "@better-auth/stripe";

// Subscription plans - Single source of truth
// Using StripePlan type from @better-auth/stripe for type safety
export const SUBSCRIPTION_PLANS: StripePlan[] = [
  {
    name: "journeyman",
    priceId: "price_1RtVQCEt28ucZITN3fsv00Mu",
    freeTrial: {
      days: 7,
      onTrialStart: async (_subscription: { referenceId: string }) => {
        console.log("Trial started", JSON.stringify(_subscription, null, 2));
        // Called when a trial starts
        // await sendTrialStartEmail(_subscription.referenceId);
      },
      onTrialEnd: async ({ }: {
        subscription: { referenceId: string };
      }) => {
        // Called when a trial ends
        // await sendTrialEndEmail(subscription.referenceId);
      },
      onTrialExpired: async () => {
        // Called when a trial expires without conversion
        // await sendTrialExpiredEmail(subscription.referenceId);
      },
    },
  },
  {
    name: "master",
    priceId: "price_1RtVQiEt28ucZITNdcPFraJK",
  },
];

// Helper functions for easy access
export const getPlanByName = (name: string): StripePlan | undefined => {
  return SUBSCRIPTION_PLANS.find((plan) => plan.name === name);
};

// Plan constants for type-safe references
export const PLAN_NAMES = {
  JOURNEYMAN: "journeyman",
  MASTER: "master",
} as const;

// Default plan for trials and fallbacks
export const DEFAULT_TRIAL_PLAN = PLAN_NAMES.JOURNEYMAN;
