import Link from "next/link";

export default function Home() {
  return (
    <div>
      <p>homepage</p>
      <Link href="/login">Login</Link>
    </div>
  );
}
