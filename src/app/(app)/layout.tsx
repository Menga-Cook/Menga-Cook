import { BottomNav } from "@/components/bottom-nav";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <main className="mx-auto max-w-md px-5 pt-7 pb-28">{children}</main>
      <BottomNav />
    </>
  );
}
