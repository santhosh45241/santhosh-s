import { Monitor, Moon, Sun } from "lucide-react";

const MODES = [
  { id: "light", label: "Light theme", Icon: Sun },
  { id: "dark", label: "Dark theme", Icon: Moon },
  { id: "system", label: "System theme", Icon: Monitor },
];

export function ThemeToggle({ theme, setTheme }) {
  return (
    <div
      role="group"
      aria-label="Theme preference"
      className="inline-flex items-center rounded-sm border border-border bg-surface p-0.5"
    >
      {MODES.map(({ id, label, Icon }) => {
        const active = theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            aria-label={label}
            aria-pressed={active}
            title={label}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-[6px] transition-colors duration-150 ${
              active
                ? "bg-surface-muted text-accent"
                : "text-ink-subtle hover:text-ink"
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
