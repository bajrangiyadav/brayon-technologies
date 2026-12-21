"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import MobileMenu from "./MobileMenu";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          isScrolled
            ? "bg-[#070a12]/95 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-lg shadow-black/25"
            : "bg-[#070a12]/60 backdrop-blur-sm border-b border-transparent py-4"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg shrink-0"
              aria-label="BRAYON Technologies Home"
            >
              <div className="relative h-8 sm:h-9 w-36 sm:w-44">
                <Image
                  src="/brayon-logo-vector-dark.svg"
                  alt="BRAYON Technologies"
                  fill
                  priority
                  className="object-contain object-left transition-opacity group-hover:opacity-90"
                />
              </div>
            </Link>

            <nav
              className="hidden lg:flex items-center gap-1.5 text-[14px] font-medium text-slate-300"
              aria-label="Main Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === pathname ||
                  (item.href !== "/" && pathname?.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-white bg-white/[0.06]"
                        : "hover:text-white hover:bg-white/[0.04]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:block">
                <Button
                  variant="primary"
                  size="sm"
                  href="/contact"
                  iconRight={<ArrowRight className="w-3.5 h-3.5" />}
                >
                  Start a Project
                </Button>
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-colors"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        items={NAV_ITEMS}
      />
    </>
  );
}

export default Navbar;
