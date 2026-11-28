import { BottomNav } from "@/components/bottom-nav";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <div className="gingham" aria-hidden="true" />
      <main className="mx-auto max-w-md px-5 pt-5 pb-28">{children}</main>
      <BottomNav />
    </>
  );
}
