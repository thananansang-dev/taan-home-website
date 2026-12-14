"use client";

import { useEffect, useRef, useState } from "react";

type CatalogueBookProps = {
  catalogueName?: string;
  pageCount?: number;
  pageDirectory?: string;
  pdfUrl?: string;
};

export default function CatalogueBook({
  catalogueName = "TAAN Collection 2026",
  pageCount = 32,
  pageDirectory = "/catalogue/pages",
  pdfUrl,
}: CatalogueBookProps) {
  const [spread, setSpread] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const touchStart = useRef<number | null>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = viewer.current?.closest("section");
    if (!section?.id) return;
    const triggers = document.querySelectorAll<HTMLAnchorElement>(
      `a[data-open-catalogue][href="#${section.id}"]`
    );
    function open(event: MouseEvent) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      setExpanded(true);
    }
    triggers.forEach(link => link.addEventListener("click", open));
    return () => triggers.forEach(link => link.removeEventListener("click", open));
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const previousFocus = document.activeElement;
    closeButton.current?.focus({ preventScroll: true });
    return () => {
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    };
  }, [expanded]);

  const maxSpread = Math.ceil((pageCount - 1) / 2);
  const leftPage = spread === 0 ? null : spread * 2;
  const rightPage = spread === 0 ? 1 : spread * 2 + 1;
  const pagePath = (page: number) =>
    `${pageDirectory}/page-${String(page).padStart(2, "0")}.webp`;

  const previous = () => setSpread((value) => Math.max(0, value - 1));
  const next = () => setSpread((value) => Math.min(maxSpread, value + 1));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!pdfUrl) {
        if (event.key === "ArrowLeft") previous();
        if (event.key === "ArrowRight") next();
      }
      if (event.key === "Escape") setExpanded(false);
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = expanded ? "hidden" : "";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [expanded, pdfUrl]);

  const renderLivePdf = (fullScreen: boolean) => (
    <div className="book-shell">
      <iframe
        src={`${pdfUrl}#view=FitH&toolbar=1&navpanes=0`}
        title={`${catalogueName} live PDF catalogue`}
        loading="eager"
        style={{
          background: "#f4f1ed",
          border: 0,
          boxShadow: "0 28px 65px rgba(33,22,18,.18)",
          display: "block",
          height: fullScreen ? "calc(100vh - 82px)" : "min(78vh, 900px)",
          margin: "0 auto",
          maxWidth: fullScreen ? "96vw" : "1180px",
          width: "100%",
        }}
      />
    </div>
  );

  const renderBook = (openOnClick: boolean) => (
    <div
      className="book-shell"
      onTouchStart={(event) => {
        touchStart.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const end = event.changedTouches[0]?.clientX ?? touchStart.current;
        const distance = end - touchStart.current;
        if (distance > 55) previous();
        if (distance < -55) next();
        touchStart.current = null;
      }}
    >
      <div
        className="book-spread"
        key={spread}
        onClick={openOnClick ? () => setExpanded(true) : undefined}
        onKeyDown={openOnClick ? (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setExpanded(true);
          }
        } : undefined}
        role={openOnClick ? "button" : undefined}
        tabIndex={openOnClick ? 0 : undefined}
        aria-label={openOnClick ? "Open catalogue full screen" : undefined}
        data-meta-event={openOnClick ? "ViewContent" : undefined}
        data-meta-content={openOnClick ? `${catalogueName} full screen` : undefined}
        data-meta-category={openOnClick ? "Catalogue" : undefined}
      >
        <figure className={`book-page left-page${leftPage ? "" : " blank-page"}`}>
          {leftPage && <img src={pagePath(leftPage)} alt={`TAAN catalogue page ${leftPage}`} />}
        </figure>
        <figure className={`book-page right-page${rightPage <= pageCount ? "" : " blank-page"}`}>
          {rightPage <= pageCount && <img src={pagePath(rightPage)} alt={`TAAN catalogue page ${rightPage}`} />}
        </figure>
      </div>

      <div className="book-controls">
        <button type="button" onClick={previous} disabled={spread === 0} aria-label="Previous two pages">
          <span aria-hidden="true">←</span> Previous
        </button>
        <p aria-live="polite">
          {spread === 0
            ? `Page 1 of ${pageCount}`
            : rightPage <= pageCount
              ? `Pages ${leftPage}–${rightPage} of ${pageCount}`
              : `Page ${leftPage} of ${pageCount}`}
        </p>
        <button type="button" onClick={next} disabled={spread === maxSpread} aria-label="Next two pages">
          Next <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div ref={viewer} className="catalogue-viewer">
        <div className="viewer-topline">
          <p>{pdfUrl ? "Live PDF · scroll pages in real time" : "Click the catalogue for full screen · use arrows or swipe to turn pages"}</p>
          <button type="button" className="expand-book" onClick={() => setExpanded(true)} data-meta-event="ViewContent" data-meta-content={`${catalogueName} full screen`} data-meta-category="Catalogue">
            Open full screen
          </button>
        </div>
        {pdfUrl ? renderLivePdf(false) : renderBook(true)}
      </div>

      {expanded && (
        <div className="book-overlay" role="dialog" aria-modal="true" aria-label={`${catalogueName} full screen viewer`}>
          <button ref={closeButton} type="button" className="close-book" onClick={() => setExpanded(false)} aria-label="Close full screen catalogue">
            Close ×
          </button>
          {pdfUrl ? renderLivePdf(true) : renderBook(false)}
        </div>
      )}
    </>
  );
}
