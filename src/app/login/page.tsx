"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/client";

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({
        provider: "google",
      });
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Sign in to your account</h1>
          <p className="text-gray-600 mt-2">Welcome to the book club!</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <Button onClick={handleGoogleLogin} className="w-full">
            Continue with Google
          </Button>
        </div>
      </div>
    </div>
  );
}
