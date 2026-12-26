"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layers, HelpCircle, MessageSquare, ArrowUpRight } from "lucide-react";

const ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Services", href: "/services", icon: Layers },
  { label: "FAQ", href: "/faq", icon: HelpCircle },
  { label: "Contact", href: "/contact", icon: MessageSquare },
] as const;

export function MobileQuickDock() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const pastTop = window.scrollY > 240;
      const notNearBottom =
        window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 140;
      setVisible(pastTop && notNearBottom);
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Quick mobile navigation"
      className={`fixed inset-x-3 bottom-2.5 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-1 rounded-[10px] border border-[#111318]/18 bg-[#FAF8F3]/96 p-1 text-[#111318] shadow-[0_18px_40px_-12px_rgba(17,19,24,0.28)] backdrop-blur-md">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-[6px] py-1.5 text-[11px] font-semibold transition-all active:scale-95 ${
                active ? "bg-[#111318] text-[#FAF8F3]" : "text-[#474C59] hover:text-[#111318]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <Link
          href="/quote"
          className="btn-studio inline-flex min-h-[40px] items-center justify-center gap-1 rounded-[6px] bg-[#2447F9] px-4 text-[12.5px] font-bold text-white"
        >
          Quote
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
}
