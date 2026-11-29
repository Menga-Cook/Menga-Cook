import Link from "next/link";
import { BackIcon } from "@/components/icons";

export function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-1 text-sm font-bold text-muted">
      <BackIcon size={18} />
      {label}
    </Link>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] font-extrabold tracking-[0.2em] text-basil uppercase">{children}</p>;
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-md border border-line bg-card p-5 shadow-[0_2px_0_var(--color-line)] ${className}`}>
      {children}
    </section>
  );
}

export function BulletList({ items, tone = "basil" }: { items: string[]; tone?: "basil" | "brand" }) {
  return (
    <ul className="flex flex-col gap-2 text-[15px] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span
            aria-hidden="true"
            className={`mt-2.5 size-1.5 shrink-0 rounded-full ${tone === "basil" ? "bg-basil" : "bg-brand"}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
