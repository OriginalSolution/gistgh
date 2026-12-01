import Link from "next/link";

export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Primary">
      <Link href="/">Home</Link>
      <Link href="/#filters">Search</Link>
      <Link href="/settings">Topics</Link>
      <Link href="/settings">You</Link>
    </nav>
  );
}
