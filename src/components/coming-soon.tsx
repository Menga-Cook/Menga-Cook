export function ComingSoon({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <div className="rounded-md border border-line bg-card p-6 text-muted shadow-[0_2px_0_var(--color-line)]">
        <p className="text-xs font-extrabold tracking-[0.2em] text-basil uppercase">In arrivo</p>
        <div className="mt-2 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
