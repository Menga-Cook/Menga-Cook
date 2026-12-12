import type { DietWarning } from "@/lib/diet";

export function WarningList({ warnings, compact = false }: { warnings: DietWarning[]; compact?: boolean }) {
  if (warnings.length === 0) return null;
  return (
    <ul className="flex flex-col gap-2">
      {warnings.map((w) => (
        <li
          key={w.text}
          role="alert"
          className={`flex gap-2 rounded-xl ${compact ? "text-sm" : "px-3 py-2.5 text-sm"} ${
            w.level === "stop" ? "bg-alert-soft text-alert" : compact ? "text-warn" : "bg-warn-soft text-warn"
          }`}
        >
          <span aria-hidden="true">⚠️</span>
          <span>{w.text}</span>
        </li>
      ))}
    </ul>
  );
}
