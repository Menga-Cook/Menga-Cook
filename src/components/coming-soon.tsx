export function ComingSoon({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <div className="rounded-2xl border border-dashed border-line bg-card p-6 text-muted">
        <p className="font-bold text-ink">In arrivo</p>
        <div className="mt-2 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
