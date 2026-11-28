export default function Loading() {
  return (
    <div className="flex animate-pulse flex-col gap-4" aria-busy="true" aria-label="Caricamento">
      <div className="h-9 w-2/3 rounded-xl bg-line" />
      <div className="h-16 rounded-2xl bg-line" />
      <div className="h-16 rounded-2xl bg-line" />
      <div className="h-16 rounded-2xl bg-line" />
    </div>
  );
}
