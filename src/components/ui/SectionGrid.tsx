export function SectionGrid({ fadeTop = true }: { fadeTop?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-grid pointer-events-none absolute inset-0 -z-10 ${
        fadeTop
          ? "[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]"
          : "[mask-image:linear-gradient(to_bottom,black,black_88%,transparent)]"
      }`}
    />
  );
}
