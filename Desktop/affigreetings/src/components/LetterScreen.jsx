import { useRef, useState, useEffect, useCallback } from 'react';
import BouquetButton from './BouquetButton';
import { LETTER_CONTENT, STATIONERY_IMAGE_SRC } from '../config/content';
import '../styles/letter.css';

/**
 * Screen 02 — The unlocked secret letter framed inside the
 * uploaded floral bunny stationery image, followed by the
 * bouquet surprise button.
 */
export default function LetterScreen() {
  const scrollRef = useRef(null);
  const [overflowState, setOverflowState] = useState({
    top: false,
    bottom: false,
  });

  const updateScrollIndicators = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const hasOverflowTop = el.scrollTop > 6;
    const hasOverflowBottom = el.scrollHeight - el.scrollTop - el.clientHeight > 6;
    setOverflowState((prev) =>
      prev.top === hasOverflowTop && prev.bottom === hasOverflowBottom
        ? prev
        : { top: hasOverflowTop, bottom: hasOverflowBottom }
    );
  }, []);

  useEffect(() => {
    updateScrollIndicators();

    // Recalculate after fonts finish loading and on viewport resize
    const resizeObserver = new ResizeObserver(updateScrollIndicators);
    if (scrollRef.current) {
      resizeObserver.observe(scrollRef.current);
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateScrollIndicators);
    }

    window.addEventListener('resize', updateScrollIndicators);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateScrollIndicators);
    };
  }, [updateScrollIndicators]);

  const safeZoneClasses = [
    'letter-safe-zone',
    overflowState.top ? 'has-overflow-top' : '',
    overflowState.bottom ? 'has-overflow-bottom' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <main className="screen-layer letter-screen" aria-label="Your secret letter">
      <div className="stationery-wrapper">
        <article className="stationery-card">
          {/* Actual uploaded floral stationery background — aspect ratio 3:4 preserved */}
          <img
            src={STATIONERY_IMAGE_SRC}
            alt="Pastel mint floral stationery illustrated with lavender and pink flowers, butterflies, and three watercolor bunnies"
            className="stationery-bg"
            decoding="async"
          />

          {/* Strictly positioned inside the central lined writing area */}
          <div className={safeZoneClasses}>
            <div
              ref={scrollRef}
              className="letter-scroll"
              onScroll={updateScrollIndicators}
              tabIndex={0}
              aria-label="Letter text"
            >
              <header className="letter-header">
                <h1 className="letter-heading">{LETTER_CONTENT.heading}</h1>
                {LETTER_CONTENT.dateLabel && (
                  <p className="letter-date-row">
                    <span>{LETTER_CONTENT.dateLabel}</span>
                  </p>
                )}
              </header>

              <div className="letter-body">
                {LETTER_CONTENT.greeting && (
                  <p className="letter-greeting">{LETTER_CONTENT.greeting}</p>
                )}

                {LETTER_CONTENT.paragraphs.map((paragraph, index) => (
                  <p key={index} className="letter-paragraph">
                    {typeof paragraph === 'string' ? (
                      paragraph
                    ) : (
                      <>
                        {paragraph.lead && <strong>{paragraph.lead}</strong>}
                        {paragraph.text}
                      </>
                    )}
                  </p>
                ))}

                {(LETTER_CONTENT.closing || LETTER_CONTENT.signature) && (
                  <footer className="letter-closing-block">
                    {LETTER_CONTENT.closing && (
                      <p className="letter-closing">{LETTER_CONTENT.closing}</p>
                    )}
                    {LETTER_CONTENT.signature && (
                      <p className="letter-signature">{LETTER_CONTENT.signature}</p>
                    )}
                  </footer>
                )}
              </div>
            </div>

            {overflowState.bottom && (
              <div className="scroll-cue" aria-hidden="true">
                scroll to read more ↓
              </div>
            )}
          </div>
        </article>
      </div>

      {/* Screen 03 — Bouquet surprise button at the bottom of the letter */}
      <BouquetButton />
    </main>
  );
}
