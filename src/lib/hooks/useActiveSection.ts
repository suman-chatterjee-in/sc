"use client";

import { useEffect, useRef, useState } from "react";

export function useActiveSection(sectionIds: readonly string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");
  const intersecting = useRef<Map<string, boolean>>(new Map());

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          intersecting.current.set(entry.target.id, entry.isIntersecting);
        }

        const active = [...sectionIds].reverse().find((id) => intersecting.current.get(id));

        if (active) {
          setActiveId(active);
        }
      },
      // Track which section overlaps a thin band at the vertical center of the
      // viewport, rather than comparing intersectionRatio: ratio is normalized
      // to each section's own height, so a very tall section (e.g. Portfolio)
      // never scores as high as a short one even while filling the screen.
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
