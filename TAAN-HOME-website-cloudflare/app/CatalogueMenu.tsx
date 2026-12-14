"use client";

import { useEffect, useRef } from "react";

export default function CatalogueMenu({ current }: { current?: string }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const element = menu.current;
    if (!element) return;
    function dismiss(event: Event) {
      if (element?.open && !element.contains(event.target as Node)) element.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && element?.open) {
        element.open = false;
        element.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <details ref={menu} className="catalogue-menu">
      <summary>Catalogue</summary>
      <div className="catalogue-options">
        <a href="/collections/sofa" aria-current={current === "sofa" ? "page" : undefined}>Sofa</a>
        <a href="/collections/dining-table-chair" aria-current={current === "dining-table-chair" ? "page" : undefined}>Dining Table &amp; Chairs</a>
        <a href="/collections/coffee-table" aria-current={current === "coffee-table" ? "page" : undefined}>Coffee Table</a>
        <a href="/collections/lounge-chair" aria-current={current === "lounge-chair" ? "page" : undefined}>Arm Chair</a>
        <a href="/collections/bed" aria-current={current === "bed" ? "page" : undefined}>Bed</a>
        <a href="/collections/cabinet-console" aria-current={current === "cabinet-console" ? "page" : undefined}>Cabinet &amp; Console</a>
      </div>
    </details>
  );
}
