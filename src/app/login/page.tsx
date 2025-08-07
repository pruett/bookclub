import { GoogleAuthButton } from "@/components/google-auth-button.client";
import Link from "next/link";

export default function Page() {
  return (
    <div>
      <GoogleAuthButton />

      <br />
      <Link href="/">← Back to home</Link>
    </div>
  );
}
