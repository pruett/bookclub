import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to Canon
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A modern Next.js application with authentication and subscription
            management
          </p>
          <div className="flex gap-4 justify-center mb-8">
            <Button asChild>
              <Link href="/register">Start Free Trial</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
          <div className="text-center">
            <Link
              href="/pricing"
              className="text-sm text-gray-500 hover:text-gray-700 underline"
            >
              View Pricing Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
