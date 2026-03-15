"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function MainNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-center space-x-4 lg:space-x-6">
      <Link href="/" className="mr-6 flex items-center space-x-2">
        <span>Home</span>
        <span className="sr-only">Navigate to the home page</span>
      </Link>
      <Link
        href="/one"
        className={cn(
          "text-sm font-medium transition-colors hover:text-primary",
          pathname === "/one" ? "text-foreground" : "text-foreground/60"
        )}
      >
        <span>One</span>
      </Link>
      <Link
        href="/two"
        className={cn(
          "text-sm font-medium transition-colors hover:text-primary",
          pathname === "/two" ? "text-foreground" : "text-foreground/60"
        )}
      >
        <span>Two</span>
      </Link>
      <Link
        href="/three"
        className={cn(
          "text-sm font-medium transition-colors hover:text-primary",
          pathname === "/three" ? "text-foreground" : "text-foreground/60"
        )}
      >
        <span>Three</span>
      </Link>
    </nav>
  );
}
