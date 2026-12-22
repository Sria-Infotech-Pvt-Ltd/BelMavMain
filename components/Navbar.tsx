"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { mainNav, utilityNav } from "@/lib/nav";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import { PrimaryButton } from "./buttons";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveItem(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          !isHome
            ? "bg-belmav-white shadow-sm"
            : scrolled
            ? "bg-belmav-white/95 backdrop-blur shadow-sm"
            : "bg-belmav-white/0"
        }`}
      >
        <div className="container-xl flex items-center justify-between h-20">
          <Link href="/" className="flex items-center" aria-label="BelMav Info Tech — home">
            <Image
              src="/logo-t.png"
              alt="BelMav Info Tech — IT Consulting and Services"
              width={1647}
              height={955}
              priority
              className="h-14 w-auto sm:h-16"
            />
          </Link>

          <nav
            className="hidden xl:flex self-stretch items-stretch gap-1"
            onMouseLeave={() => setActiveItem(null)}
          >
            {mainNav.map((item) => (
              <div
                key={item.label}
                className="relative flex items-center"
                onMouseEnter={() => setActiveItem(item.label)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center px-4 py-2 text-sm font-semibold text-belmav-black hover:text-belmav-red transition-colors ${
                    activeItem === item.label ? "text-belmav-red" : ""
                  }`}
                >
                  {item.label}
                </Link>
                <AnimatePresence>
                  {activeItem === item.label && <MegaMenu item={item} />}
                </AnimatePresence>
              </div>
            ))}
            {utilityNav.map((item) => (
              <Link
                key={item.href}
                onMouseEnter={() => setActiveItem(null)}
                href={item.href}
                className="flex items-center px-4 py-2 text-sm font-semibold text-belmav-black hover:text-belmav-red transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <PrimaryButton href="/contact" className="hidden md:inline-flex" icon={false}>
              Talk to an SAP Expert
            </PrimaryButton>
            <button
              className="xl:hidden p-2 text-belmav-black"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
