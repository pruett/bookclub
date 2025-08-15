"use client";

import { use } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Crown, Settings, LogOut, CreditCard } from "lucide-react";
import type { Session } from "@/lib/auth";
import type { Subscription } from "@/db/schema";
import { PLAN_NAMES } from "@/lib/plans";

interface NavigationLink {
  href: string;
  label: string;
}

interface AuthenticatedNavProps {
  session: Session;
  subscriptionsPromise: Promise<Subscription[]>;
  bookTitle?: string;
  navigationLinks?: NavigationLink[];
}

const defaultNavigationLinks: NavigationLink[] = [
  { href: "/overview", label: "Overview" },
  { href: "/bookshelf", label: "Bookshelf" },
  { href: "/discussions", label: "Discussions" },
];

function AuthenticatedNav({
  session,
  subscriptionsPromise,
  bookTitle,
  navigationLinks,
}: AuthenticatedNavProps) {
  const subscriptions = use(subscriptionsPromise);
  console.log({ subscriptions });
  const links = navigationLinks || defaultNavigationLinks;

  // Get current subscription for plan display
  const currentSubscription = subscriptions.find(
    (subscription) =>
      subscription.status === "active" || subscription.status === "trialing"
  );

  // Helper function to get plan display name
  const getPlanDisplayName = (planName: string) => {
    const displayNames = {
      [PLAN_NAMES.JOURNEYMAN]: "Journeyman",
      [PLAN_NAMES.MASTER]: "Master",
    };
    return displayNames[planName as keyof typeof displayNames] || planName;
  };

  const planName = currentSubscription
    ? getPlanDisplayName(currentSubscription.plan)
    : "Free";

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="w-full border-b bg-white">
      {/* Top bar with logo and user avatar */}
      <div className="px-6 py-4 flex justify-between items-center">
        <Link href="/overview" className="flex items-center">
          <div className="flex items-center">
            <h1 className="text-xl tracking-widest font-normal before:content-[] before:border-l-10 before:mr-2">
              bk
            </h1>
            {bookTitle && (
              <>
                <span className="mx-2 text-gray-400">•</span>
                <span className="text-lg font-medium text-gray-700">
                  {bookTitle}
                </span>
              </>
            )}
          </div>
        </Link>

        {/* User Avatar Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center space-x-2 rounded-full p-1 hover:bg-gray-100 transition-colors">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={session.user.image || undefined}
                  alt={session.user.name || ""}
                />
                <AvatarFallback className="text-xs">
                  {getInitials(session.user.name || session.user.email || "U")}
                </AvatarFallback>
              </Avatar>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {session.user.name}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {session.user.email}
                </p>
                <div className="flex items-center space-x-1 mt-2">
                  <Crown className="h-3 w-3 text-primary" />
                  <span className="text-xs font-medium text-primary">
                    {planName} Plan
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/billing" className="flex items-center">
                <CreditCard className="mr-2 h-4 w-4" />
                <span>Billing & Subscription</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <form
                action="/api/auth/sign-out"
                method="POST"
                className="w-full"
              >
                <button
                  type="submit"
                  className="w-full flex items-center justify-start p-0 h-auto font-normal text-left"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </button>
              </form>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Navigation links */}
      <div className="px-6">
        <nav className="flex space-x-8">
          {links.map((link) => (
            <NavigationLinkComponent
              key={link.href}
              href={link.href}
              label={link.label}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}

function NavigationLinkComponent({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/overview" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      className={`inline-flex items-center px-1 pt-1 pb-4 border-b-2 text-sm font-medium transition-colors ${
        isActive
          ? "border-black text-gray-900"
          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
      }`}
    >
      {label}
    </Link>
  );
}

function Loading() {
  return (
    <div className="w-full border-b bg-white animate-pulse">
      {/* Top bar skeleton */}
      <div className="px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Skeleton className="h-6 w-8" />
        </div>
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>

      {/* Navigation links skeleton */}
      <div className="px-6">
        <nav className="flex space-x-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-4 w-16 mb-2" />
          ))}
        </nav>
      </div>
    </div>
  );
}

export { AuthenticatedNav, Loading };
