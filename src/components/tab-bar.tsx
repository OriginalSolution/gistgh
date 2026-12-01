import Link from "next/link";
import { Bookmark, House, Search, UserRound } from "lucide-react";

export function TabBar() {
  return (
    <nav className="tabbar" aria-label="Primary">
      <Link href="/">
        <House size={20} strokeWidth={2.25} />
        Home
      </Link>
      <Link href="/#filters">
        <Search size={20} strokeWidth={2.25} />
        Search
      </Link>
      <Link href="/settings">
        <Bookmark size={20} strokeWidth={2.25} />
        Saved
      </Link>
      <Link href="/settings">
        <UserRound size={20} strokeWidth={2.25} />
        Profile
      </Link>
    </nav>
  );
}
