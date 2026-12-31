import { useState, useEffect, useRef, useCallback } from 'react';
import PinKeypad from './PinKeypad';
import { PASSWORD_CONTENT, LOCKED_SIDE_IMAGES, SECRET_PIN } from '../config/content';
import '../styles/password.css';

/** Delicate botanical corner sprig SVG matching the watercolor stationery */
function CornerSprig({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
    >
      {/* Soft sage stems */}
      <path
        d="M8 92 C 18 58, 42 28, 86 14"
        stroke="#9DB695"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M16 42 C 28 32, 46 28, 60 32"
        stroke="#9DB695"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Pastel leaves */}
      <ellipse cx="44" cy="24" rx="10" ry="4.5" transform="rotate(-32 44 24)" fill="#CFE0C9" />
      <ellipse cx="64" cy="18" rx="9" ry="4" transform="rotate(-18 64 18)" fill="#C3D8BC" />
      <ellipse cx="22" cy="56" rx="9" ry="4.2" transform="rotate(-58 22 56)" fill="#CFE0C9" />
      <ellipse cx="30" cy="40" rx="8" ry="3.8" transform="rotate(14 30 40)" fill="#D9E7D4" />
      {/* Lavender & blush blossoms */}
      <g transform="translate(24 22)">
        <circle cx="0" cy="-7" r="5" fill="#DCCCEB" />
        <circle cx="6.6" cy="-2.2" r="5" fill="#E8DAF4" />
        <circle cx="4.1" cy="5.7" r="5" fill="#DCCCEB" />
        <circle cx="-4.1" cy="5.7" r="5" fill="#F3D6DF" />
        <circle cx="-6.6" cy="-2.2" r="5" fill="#E8DAF4" />
        <circle cx="0" cy="0" r="3" fill="#FFF3C8" />
      </g>
      <g transform="translate(48 36) scale(0.72)">
        <circle cx="0" cy="-7" r="5" fill="#F3D6DF" />
        <circle cx="6.6" cy="-2.2" r="5" fill="#F9E8EE" />
        <circle cx="4.1" cy="5.7" r="5" fill="#F3D6DF" />
        <circle cx="-4.1" cy="5.7" r="5" fill="#DCCCEB" />
        <circle cx="-6.6" cy="-2.2" r="5" fill="#F9E8EE" />
        <circle cx="0" cy="0" r="2.8" fill="#FFF3C8" />
      </g>
      <circle cx="72" cy="28" r="2.5" fill="#DCCCEB" opacity="0.7" />
      <circle cx="16" cy="70" r="2.2" fill="#F3D6DF" opacity="0.7" />
    </svg>
  );
}

/** Sealed love letter envelope with subtle bunny-ear heart seal */
function EnvelopeIllustration() {
  return (
    <svg
      className="envelope-svg"
      viewBox="0 0 112 88"
      fill="none"
      aria-hidden="true"
    >
      {/* Cute tiny bunny ears peeking softly behind the envelope */}
      <g opacity="0.92">
        <ellipse cx="42" cy="18" rx="6.5" ry="15" transform="rotate(-14 42 18)" fill="#FFF9F5" stroke="#DFC9CC" strokeWidth="1.2" />
        <ellipse cx="42.5" cy="18.5" rx="3.2" ry="9" transform="rotate(-14 42.5 18.5)" fill="#F6DCE4" />
        <ellipse cx="70" cy="18" rx="6.5" ry="15" transform="rotate(14 70 18)" fill="#FFF9F5" stroke="#DFC9CC" strokeWidth="1.2" />
        <ellipse cx="69.5" cy="18.5" rx="3.2" ry="9" transform="rotate(14 69.5 18.5)" fill="#F6DCE4" />
      </g>

      {/* Envelope body */}
      <rect
        x="10"
        y="25"
        width="92"
        height="57"
        rx="10"
        fill="#FFFBF4"
        stroke="#C9B8D8"
        strokeWidth="1.5"
      />

      {/* Side folds */}
      <path d="M12 27 L56 56 L100 27" stroke="#DFD2EB" strokeWidth="1.2" fill="none" />
      <path d="M12 80 L44 53" stroke="#E8DFEF" strokeWidth="1.1" fill="none" />
      <path d="M100 80 L68 53" stroke="#E8DFEF" strokeWidth="1.1" fill="none" />

      {/* Animated top flap */}
      <g className="envelope-flap">
        <path
          d="M11 28 C11 26.2 12.6 25 14.5 25 H97.5 C99.4 25 101 26.2 101 28 L59 56.5 C57.2 57.7 54.8 57.7 53 56.5 L11 28Z"
          fill="#F4EBF8"
          stroke="#C9B8D8"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Wax heart seal */}
      <g className="envelope-heart-seal">
        <circle cx="56" cy="50" r="11" fill="#F3D0DC" stroke="#FFFFFF" strokeWidth="1.6" />
        <path
          d="M56 55.2 C56 55.2 49.5 51.4 49.5 47.4 C49.5 45.4 51.1 44 53 44 C54.3 44 55.4 44.7 56 45.8 C56.6 44.7 57.7 44 59 44 C60.9 44 62.5 45.4 62.5 47.4 C62.5 51.4 56 55.2 56 55.2Z"
          fill="#FFFDFB"
        />
      </g>

      {/* Tiny sparkle accents */}
      <path d="M98 15 L99.4 18.6 L103 20 L99.4 21.4 L98 25 L96.6 21.4 L93 20 L96.6 18.6Z" fill="#DCCCEB" />
      <path d="M16 14 L17 16.5 L19.5 17.5 L17 18.5 L16 21 L15 18.5 L12.5 17.5 L15 16.5Z" fill="#F3D6DF" />
    </svg>
  );
}

const PIN_LENGTH = SECRET_PIN.length;

export default function PasswordScreen({ onUnlock, isUnlocking }) {
  const [pin, setPin] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'success'
  const [shakeKey, setShakeKey] = useState(0);
  const clearTimerRef = useRef(null);
  const unlockTimerRef = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    return () => {
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    };
  }, []);

  const validatePin = useCallback(
    (candidate) => {
      busyRef.current = true;

      if (candidate === SECRET_PIN) {
        setStatus('success');
        unlockTimerRef.current = setTimeout(() => {
          onUnlock();
        }, 420);
      } else {
        setStatus('error');
        setShakeKey((k) => k + 1);
        clearTimerRef.current = setTimeout(() => {
          setPin('');
          setStatus('idle');
          busyRef.current = false;
        }, 1050);
      }
    },
    [onUnlock]
  );

  const handleDigit = useCallback(
    (digit) => {
      if (busyRef.current || isUnlocking) return;

      setPin((prev) => {
        if (prev.length >= PIN_LENGTH) return prev;
        const next = prev + digit;
        if (next.length === PIN_LENGTH) {
          // Validate immediately after the fourth digit
          setTimeout(() => validatePin(next), 120);
        }
        return next;
      });
    },
    [isUnlocking, validatePin]
  );

  const handleBackspace = useCallback(() => {
    if (busyRef.current || isUnlocking) return;
    setPin((prev) => prev.slice(0, -1));
  }, [isUnlocking]);

  // Convenient desktop keyboard support (0-9 and Backspace)
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        handleDigit(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        handleBackspace();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, handleBackspace]);

  const isLocked = status === 'error' || status === 'success' || isUnlocking;

  return (
    <main
      className={`screen-layer password-screen ${isUnlocking ? 'is-unlocking' : ''}`}
      aria-label="Secret passcode screen"
    >
      <div className="password-stage">
        <section className={`password-card ${isUnlocking || status === 'success' ? 'is-unlocking' : ''}`}>
          <CornerSprig className="card-sprig card-sprig--tl" />
          <CornerSprig className="card-sprig card-sprig--tr" />
          <CornerSprig className="card-sprig card-sprig--bl" />
          <CornerSprig className="card-sprig card-sprig--br" />

          <div className="password-card-inner">
            <div className="envelope-stage">
              <EnvelopeIllustration />
            </div>

            <h1 className="password-heading">{PASSWORD_CONTENT.heading}</h1>
            <p className="password-subtitle">{PASSWORD_CONTENT.subtitle}</p>

            <div className="mini-divider" aria-hidden="true">
              <span>✿</span>
            </div>

            {/* 4 circular PIN indicators */}
            <div
              key={shakeKey}
              className={`pin-indicators ${status === 'error' ? 'is-shaking' : ''}`}
              role="status"
              aria-live="polite"
              aria-label={`${pin.length} of ${PIN_LENGTH} digits entered`}
            >
              {Array.from({ length: PIN_LENGTH }).map((_, index) => {
                const filled = index < pin.length;
                const dotClasses = [
                  'pin-dot',
                  filled ? 'is-filled' : '',
                  status === 'error' ? 'is-error' : '',
                  status === 'success' ? 'is-success' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return <span key={index} className={dotClasses} aria-hidden="true" />;
              })}
            </div>

            <div
              className={`pin-status ${
                status === 'error'
                  ? 'pin-status--error'
                  : status === 'success'
                    ? 'pin-status--success'
                    : ''
              }`}
              aria-live="assertive"
            >
              {status === 'error' && PASSWORD_CONTENT.errorMessage}
              {status === 'success' && PASSWORD_CONTENT.unlockedMessage}
            </div>

            <PinKeypad
              onDigit={handleDigit}
              onBackspace={handleBackspace}
              disabled={isLocked}
              canBackspace={pin.length > 0}
            />

            {PASSWORD_CONTENT.hint && (
              <p className="pin-hint">{PASSWORD_CONTENT.hint}</p>
            )}

            <p className="card-footer-note">sealed gently with love</p>
          </div>
        </section>

        {/* Cute sorry sticker keepsakes flanking the locked card */}
        <figure className="sorry-sticker sorry-sticker--left">
          <img
            src={LOCKED_SIDE_IMAGES.left.src}
            alt={LOCKED_SIDE_IMAGES.left.alt}
            className="sorry-sticker-img"
            decoding="async"
          />
        </figure>

        <figure className="sorry-sticker sorry-sticker--right">
          <img
            src={LOCKED_SIDE_IMAGES.right.src}
            alt={LOCKED_SIDE_IMAGES.right.alt}
            className="sorry-sticker-img"
            decoding="async"
          />
        </figure>
      </div>
    </main>
  );
}
