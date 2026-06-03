"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import Image from "next/image";
import Link from "next/link";
import siteLogo from "@/app/_private/assets/site-mark-7f3a9c.png";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "#events", label: "Events" },
  { href: "#analytics", label: "Analytics" },
  { href: "#team", label: "About" },
];

export default function NavigationBar() {
  return (
    <header className="border-b border-purple-500/15 px-4 md:px-6 bg-[#0f0a1e]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex h-16 items-center justify-between gap-2 sm:gap-4 max-w-6xl mx-auto">
        {/* Left: hamburger + logo + desktop nav */}
        <div className="flex items-center gap-2 sm:gap-4 min-w-0">
          {/* Mobile menu */}
          <Popover>
            <PopoverTrigger asChild>
              <Button className="group size-8 md:hidden" variant="ghost" size="icon">
                <svg
                  className="pointer-events-none"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                  />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                  />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="w-44 p-2 border-purple-500/20 bg-[#0f0a1e] text-[#e8e2f8]"
            >
              <nav className="flex flex-col gap-0.5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="block px-3 py-2 text-sm rounded-md text-[#e8e2f8]/70 hover:text-purple-300 hover:bg-purple-900/30 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </PopoverContent>
          </Popover>

          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src={siteLogo}
              alt="EmpowerBros"
              width={240}
              height={64}
              className="h-10 w-32 sm:h-14 sm:w-52 object-contain brightness-110 contrast-110 saturate-110 drop-shadow-[0_0_16px_rgba(124,58,237,0.45)]"
              priority
              quality={100}
            />
          </Link>

          {/* Desktop nav links */}
          <NavigationMenu className="max-md:hidden">
            <NavigationMenuList className="gap-0">
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink
                    href={link.href}
                    className="px-3 py-1.5 text-sm font-medium text-[#e8e2f8]/60 hover:text-purple-300 hover:bg-purple-900/20 rounded-md transition-colors inline-block"
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right: auth buttons */}
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden sm:inline-flex text-sm text-[#e8e2f8]/70 hover:text-[#e8e2f8] hover:bg-purple-900/20"
          >
            <Link href="/login">Sign In</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="text-xs sm:text-sm bg-purple-700 hover:bg-purple-600 text-white font-bold px-3 sm:px-4"
          >
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
