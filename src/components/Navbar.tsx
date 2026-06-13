"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import PulseOrb from "@/components/PulseOrb";

const NAV_LINKS = [
  { label: "[01] HOME", href: "/" },
  { label: "[02] FEED", href: "/feed" },
  { label: "[03] LEDGER", href: "/ledger" },
  { label: "[04] VERIFY", href: "/verify" },
  { label: "[05] SCORE", href: "/score" },
  { label: "[06] ACCESS", href: "/access" },
];

function NavLink({
  label,
  href,
  isActive,
}: {
  label: string;
  href: string;
  isActive: boolean;
}) {
  return (
    <Link href={href} className="relative block w-full">
      <span
        className={`block py-3 text-xs tracking-ultra-wide transition-colors duration-300 font-mono ${
          isActive
            ? "text-gold-verified"
            : "text-muted hover:text-text-primary"
        }`}
      >
        {label}
      </span>
      {isActive && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-gold-verified"
          transition={{ type: "spring", stiffness: 350, damping: 30 }}
        />
      )}
    </Link>
  );
}

function BottomNavLink({
  label,
  href,
  isActive,
}: {
  label: string;
  href: string;
  isActive: boolean;
}) {
  const shortLabel = label.replace(/\[\d+\]\s*/, "");
  return (
    <Link href={href} className="flex flex-col items-center gap-0.5 px-2">
      <span
        className={`text-[10px] tracking-wider font-mono transition-colors duration-200 ${
          isActive ? "text-gold-verified" : "text-muted"
        }`}
      >
        {shortLabel}
      </span>
      <span
        className={`w-1 h-1 rounded-full transition-colors duration-200 ${
          isActive ? "bg-gold-verified" : "bg-transparent"
        }`}
      />
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop: Left vertical rail */}
      <nav className="hidden lg:flex fixed left-0 top-0 bottom-0 w-[220px] flex-col border-r border-border-hairline bg-bg-void/80 backdrop-blur-sm z-50">
        {/* Logo area */}
        <div className="flex items-center justify-center h-24 border-b border-border-hairline">
          <div className="relative">
            <PulseOrb confidence={85} size={24} />
            <span className="absolute -bottom-4 left-1/2 -translate-x-2/3 text-[9px] tracking-ultra-wide text-gold-verified font-mono whitespace-nowrap">
              MNEMIS
            </span>
          </div>
        </div>

        {/* Nav links */}
        <div className="flex-1 flex flex-col justify-center gap-1 px-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              label={link.label}
              href={link.href}
              isActive={pathname === link.href}
            />
          ))}
        </div>

        {/* Bottom accent line */}
        <div className="h-12 border-t border-border-hairline flex items-center justify-center">
          <span className="text-[9px] tracking-ultra-wide text-muted font-mono">
            v0.1.α
          </span>
        </div>
      </nav>

      {/* Mobile: Bottom bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-void/90 backdrop-blur-sm border-t border-border-hairline">
        <div className="flex items-center justify-around py-2">
          {NAV_LINKS.map((link) => (
            <BottomNavLink
              key={link.href}
              label={link.label}
              href={link.href}
              isActive={pathname === link.href}
            />
          ))}
        </div>
      </nav>
    </>
  );
}
