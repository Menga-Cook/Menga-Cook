export function Skeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-2" aria-busy="true" aria-label="Caricamento">
      <div className="h-16 rounded-2xl bg-line" />
      <div className="h-16 rounded-2xl bg-line" />
    </div>
  );
}
