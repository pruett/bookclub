"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function GoogleAuthButton({ children }: { children?: React.ReactNode }) {
  const handleSignIn = async () => {
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/dashboard",
      newUserCallbackURL: process.env.NEXT_PUBLIC_ONBOARDING_URL,
    });
  };

  return (
    <Button onClick={handleSignIn}>
      {children ? children : <span>Sign in with Google</span>}
    </Button>
  );
}
