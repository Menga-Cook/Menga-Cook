"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CameraIcon, FridgeIcon, HomeIcon, SchoolIcon, SearchIcon } from "./icons";

const TABS = [
  { href: "/", label: "Oggi", Icon: HomeIcon },
  { href: "/frigo", label: "Frigo", Icon: FridgeIcon },
  { href: "/cerca", label: "Cerca", Icon: SearchIcon },
  { href: "/scuola", label: "Scuola", Icon: SchoolIcon },
];

export function BottomNav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const tab = ({ href, label, Icon }: (typeof TABS)[number]) => {
    const active = isActive(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`flex w-16 flex-col items-center gap-0.5 pt-1 text-[11px] ${
          active ? "font-bold text-brand" : "text-muted"
        }`}
      >
        <Icon />
        {label}
      </Link>
    );
  };

  return (
    <nav
      aria-label="Navigazione principale"
      className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-card pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto flex h-16 max-w-md items-start justify-around pt-2">
        {TABS.slice(0, 2).map(tab)}
        <Link
          href="/scansiona"
          aria-label="Scansiona il frigo"
          className="-mt-6 flex size-14 items-center justify-center rounded-full bg-brand text-white shadow-md"
        >
          <CameraIcon size={26} />
        </Link>
        {TABS.slice(2).map(tab)}
      </div>
    </nav>
  );
}
