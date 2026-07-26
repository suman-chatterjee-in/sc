export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="magic-border border-border bg-surface text-text-muted duration-base ease-editorial hover:border-border-strong hover:text-text-primary inline-flex items-center rounded-sm border px-3 py-1.5 text-sm transition-all hover:scale-[1.03]">
      {children}
    </span>
  );
}
