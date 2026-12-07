import Link from "next/link";
import { BottomNav } from "@/components/bottom-nav";
import { basePath } from "@/lib/base-path";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="app-bar rounded-b-3xl pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-16 max-w-md items-center gap-2.5 px-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Menga Cook, vai a Oggi">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, plain img is fine */}
            <img
              src={`${basePath}/logo-128.png`}
              alt=""
              width={44}
              height={44}
              className="size-11 rounded-xl ring-2 ring-white/70"
            />
            <span className="flex items-baseline gap-1 leading-none">
              <span className="font-display text-[26px] font-extrabold text-white">menga</span>
              <span className="font-script text-[24px] text-sun drop-shadow-[0_1px_0_rgb(168_41_27_/_0.6)]">Cook</span>
            </span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-md px-5 pt-5 pb-28">{children}</main>
      <BottomNav />
    </>
  );
}
