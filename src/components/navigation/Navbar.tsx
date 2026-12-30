"use client";

import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight, ChevronDown } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import BrayonLogo from "../common/BrayonLogo";
import { SERVICE_CATEGORY_GROUPS } from "@/data/servicesData";

const MobileMenu = lazy(() => import("./MobileMenu"));

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/case-studies" },
  { label: "Process", href: "/process" },
  { label: "Engagement", href: "/engagement-models" },
  { label: "Insights", href: "/insights" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
          isScrolled
            ? "bg-[#070a12]/95 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-lg shadow-black/25"
            : "bg-[#070a12]/70 backdrop-blur-sm border-b border-transparent py-4"
        }`}
      >
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg shrink-0 transition-opacity hover:opacity-90"
              aria-label="BRAYON Technologies Home"
            >
              <BrayonLogo size="md" priority />
            </Link>

            <nav
              className="hidden xl:flex items-center gap-0.5 text-[13.5px] font-medium text-slate-300"
              aria-label="Main Navigation"
            >
              {/* Services Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    pathname?.startsWith("/services")
                      ? "text-white bg-white/[0.06]"
                      : "hover:text-white hover:bg-white/[0.04]"
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      servicesOpen ? "rotate-180 text-blue-400" : ""
                    }`}
                  />
                </button>

                {servicesOpen && (
                  <div className="absolute left-0 top-full pt-2 w-[600px] z-50">
                    <div className="rounded-2xl bg-[#0a1020] border border-white/[0.1] shadow-2xl shadow-black/60 p-4">
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08] px-2">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400">
                          IT Services Portfolio (A–L)
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="text-xs font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                        >
                          <span>View All Services</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-1">
                        {SERVICE_CATEGORY_GROUPS.map((group) => (
                          <Link
                            key={group.code}
                            href={`/services/${group.primarySlug}`}
                            onClick={() => setServicesOpen(false)}
                            className="p-2.5 rounded-xl hover:bg-white/[0.05] transition-colors flex items-start gap-2.5 group/item"
                          >
                            <span className="font-mono text-[11px] font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                              {group.code}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-white group-hover/item:text-blue-300 truncate">
                                {group.shortTitle}
                              </div>
                              <div className="text-[10.5px] text-slate-400 truncate">
                                {group.deliveryLabel}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {NAV_ITEMS.filter((item) => item.label !== "Services").map((item) => {
                const isActive =
                  item.href === pathname ||
                  (item.href !== "/" && pathname?.startsWith(item.href)) ||
                  (item.href === "/case-studies" && pathname?.startsWith("/portfolio"));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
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
                className="xl:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/[0.06] border border-white/[0.08] transition-colors"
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

      {mobileMenuOpen && (
        <Suspense fallback={null}>
          <MobileMenu
            isOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
            items={NAV_ITEMS}
          />
        </Suspense>
      )}
    </>
  );
}

export default Navbar;
