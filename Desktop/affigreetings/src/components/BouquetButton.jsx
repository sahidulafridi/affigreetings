import { BOUQUET_ANIMATION_URL, BOUQUET_CONTENT } from '../config/content';

/**
 * Screen 03 — Bouquet surprise CTA link.
 * Safely opens the centralized BOUQUET_ANIMATION_URL in a new browser tab.
 */
export default function BouquetButton() {
  return (
    <section className="bouquet-section" aria-label="Additional surprise">
      <div className="bouquet-divider" aria-hidden="true">
        <span>❀</span>
      </div>

      <a
        href={BOUQUET_ANIMATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="bouquet-btn"
      >
        <svg
          className="bouquet-btn-icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="7.5" r="3" fill="currentColor" fillOpacity="0.6" />
          <circle cx="16.3" cy="10.6" r="3" fill="#DCCCEB" />
          <circle cx="14.6" cy="15.7" r="3" fill="currentColor" fillOpacity="0.45" />
          <circle cx="9.4" cy="15.7" r="3" fill="#DCCCEB" />
          <circle cx="7.7" cy="10.6" r="3" fill="currentColor" fillOpacity="0.6" />
          <circle cx="12" cy="12" r="2.2" fill="#FFF4D2" />
        </svg>
        <span>{BOUQUET_CONTENT.buttonText}</span>
      </a>

      <p className="bouquet-supporting">{BOUQUET_CONTENT.supportingText}</p>
    </section>
  );
}
