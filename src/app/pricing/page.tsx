import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/components/utils";
import { SUBSCRIPTION_PLANS, PLAN_NAMES } from "@/lib/plans";
import { Crown, Shield } from "lucide-react";

export default function PricingPage() {
  // UI metadata for plans (kept local to component)
  const PLAN_UI_DATA = {
    [PLAN_NAMES.JOURNEYMAN]: {
      displayName: "Journeyman",
      description: "Essential features for growing projects",
      price: { monthly: 9, yearly: 90 },
      features: [
        "Up to 10 projects",
        "Advanced features",
        "Email support",
        "Premium templates",
        "Advanced analytics",
        "Export capabilities",
      ],
      limits: {
        projects: 10,
        storage: 10,
        users: 3,
      },
      popular: false,
      icon: Shield,
    },
    [PLAN_NAMES.MASTER]: {
      displayName: "Master",
      description: "Professional features with advanced capabilities",
      price: { monthly: 29, yearly: 290 },
      features: [
        "Unlimited projects",
        "Premium features",
        "Priority support",
        "Custom integrations",
        "Advanced analytics",
        "Team collaboration",
        "Custom branding",
        "API access",
      ],
      limits: {
        projects: -1,
        storage: 100,
        users: 10,
      },
      popular: true,
      icon: Crown,
    },
  };

  // Combine core plan data with UI metadata
  const plansWithUIData = SUBSCRIPTION_PLANS.map((plan) => ({
    ...plan,
    ...PLAN_UI_DATA[plan.name as keyof typeof PLAN_UI_DATA],
    hasFreeTrial: !!plan.freeTrial,
    trialDays: plan.freeTrial?.days || 0,
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold">
              Canon
            </Link>
            <div className="space-x-4">
              <Link href="/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            Simple, transparent pricing
          </h1>
          <p className="text-xl text-muted-foreground">
            Choose the plan that fits your needs. Always know what you&apos;ll
            pay.
          </p>
          <div className="flex items-center justify-center space-x-1 text-sm text-muted-foreground">
            <span>✓ 14-day free trial</span>
            <span>•</span>
            <span>✓ No setup fees</span>
            <span>•</span>
            <span>✓ Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plansWithUIData.map((plan) => {
            const monthlyPrice = plan.price.monthly;
            const yearlyPrice = plan.price.yearly || plan.price.monthly * 10;
            const savings = yearlyPrice
              ? Math.round(
                  ((monthlyPrice * 12 - yearlyPrice) / (monthlyPrice * 12)) *
                    100
                )
              : 0;

            return (
              <Card
                key={plan.name}
                className={cn(
                  "relative p-8 border-2 transition-all duration-200",
                  plan.popular
                    ? "border-primary shadow-lg scale-105"
                    : "border-border hover:border-primary/50"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="space-y-6">
                  {/* Plan Header */}
                  <div className="text-center">
                    <h3 className="text-2xl font-bold">{plan.displayName}</h3>
                    <p className="text-muted-foreground mt-2">
                      {plan.description}
                    </p>
                  </div>

                  {/* Pricing */}
                  <div className="text-center space-y-2">
                    <div className="space-y-1">
                      <div className="flex items-baseline justify-center space-x-1">
                        <span className="text-4xl font-bold">
                          ${monthlyPrice}
                        </span>
                        <span className="text-muted-foreground">/month</span>
                      </div>
                      {yearlyPrice && (
                        <div className="text-sm text-muted-foreground">
                          or ${yearlyPrice}/year (save {savings}%)
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Billed monthly
                      {plan.hasFreeTrial &&
                        ` • Free ${plan.trialDays}-day trial`}
                    </p>
                  </div>

                  {/* CTA Button */}
                  <Link href="/register" className="block">
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                      size="lg"
                    >
                      {plan.hasFreeTrial
                        ? `Start ${plan.trialDays}-Day Trial`
                        : "Get Started"}
                    </Button>
                  </Link>

                  {/* Features */}
                  <div className="space-y-4">
                    <p className="font-semibold text-center">
                      Everything included:
                    </p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <span className="text-green-500 mt-0.5 flex-shrink-0">
                            ✓
                          </span>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Limits Display */}
                  {plan.limits && (
                    <div className="pt-4 border-t space-y-2">
                      <p className="font-semibold text-sm">Plan Limits:</p>
                      <div className="grid grid-cols-1 gap-1 text-sm text-muted-foreground">
                        {plan.limits.projects &&
                          plan.limits.projects !== -1 && (
                            <div>• {plan.limits.projects} projects</div>
                          )}
                        {plan.limits.storage && plan.limits.storage !== -1 && (
                          <div>• {plan.limits.storage}GB storage</div>
                        )}
                        {plan.limits.users && plan.limits.users !== -1 && (
                          <div>
                            • {plan.limits.users}{" "}
                            {plan.limits.users === 1 ? "user" : "users"}
                          </div>
                        )}
                        {plan.limits.projects === -1 && (
                          <div>• Unlimited everything</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Can I change plans at any time?
                </h3>
                <p className="text-muted-foreground">
                  Yes! You can upgrade or downgrade your plan at any time.
                  Changes take effect immediately, and we&apos;ll prorate any
                  billing differences.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  What happens if I exceed my plan limits?
                </h3>
                <p className="text-muted-foreground">
                  We&apos;ll notify you when you&apos;re approaching your
                  limits. You can upgrade your plan or we&apos;ll help you
                  manage your usage to stay within limits.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Is there a free trial?
                </h3>
                <p className="text-muted-foreground">
                  Yes! Our Pro plan comes with a 14-day free trial. No credit
                  card required to start.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  How does billing work?
                </h3>
                <p className="text-muted-foreground">
                  We bill monthly or annually based on your preference. All
                  payments are processed securely through Stripe.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Ready to get started?</h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of users who trust Gospel for their projects.
            </p>
            <div className="space-x-4">
              <Link href="/register">
                <Button size="lg">Start Free Trial</Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              © 2024 Gospel. All rights reserved.
            </p>
            <div className="space-x-6 text-sm">
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground"
              >
                Terms
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground"
              >
                Privacy
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground"
              >
                Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
