import { useState, useRef, useEffect } from 'react';

const KEY_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
];

/**
 * Custom delicate 0-9 numeric keypad with backspace button
 * and a tiny floating heart micro-interaction on press.
 */
export default function PinKeypad({ onDigit, onBackspace, disabled, canBackspace }) {
  const [popId, setPopId] = useState(null);
  const popCounterRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleDigitClick = (digit) => {
    if (disabled) return;
    popCounterRef.current += 1;
    const token = `${digit}-${popCounterRef.current}`;
    setPopId(token);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setPopId((current) => (current === token ? null : current));
    }, 560);

    onDigit(digit);
  };

  return (
    <div className="keypad-grid" role="group" aria-label="Secret passcode keypad">
      {KEY_ROWS.flat().map((digit) => {
        const showHeart = popId && popId.startsWith(`${digit}-`);
        return (
          <button
            key={digit}
            type="button"
            className="keypad-btn"
            onClick={() => handleDigitClick(digit)}
            disabled={disabled}
            aria-label={`Enter ${digit}`}
          >
            <span>{digit}</span>
            {showHeart && (
              <span key={popId} className="tap-heart" aria-hidden="true">
                ♡
              </span>
            )}
          </button>
        );
      })}

      {/* Bottom-left delicate floral spacer */}
      <span className="keypad-spacer" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="7.5" r="3" fill="#DCCCEB" fillOpacity="0.8" />
          <circle cx="16.3" cy="10.6" r="3" fill="#F3D6DF" fillOpacity="0.85" />
          <circle cx="14.6" cy="15.7" r="3" fill="#DCCCEB" fillOpacity="0.8" />
          <circle cx="9.4" cy="15.7" r="3" fill="#F3D6DF" fillOpacity="0.85" />
          <circle cx="7.7" cy="10.6" r="3" fill="#DCCCEB" fillOpacity="0.8" />
          <circle cx="12" cy="12" r="2.2" fill="#FFF3C8" />
        </svg>
      </span>

      <button
        type="button"
        className="keypad-btn"
        onClick={() => handleDigitClick('0')}
        disabled={disabled}
        aria-label="Enter 0"
      >
        <span>0</span>
        {popId && popId.startsWith('0-') && (
          <span key={popId} className="tap-heart" aria-hidden="true">
            ♡
          </span>
        )}
      </button>

      <button
        type="button"
        className="keypad-btn keypad-btn--backspace"
        onClick={onBackspace}
        disabled={disabled || !canBackspace}
        aria-label="Delete last digit"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 5H9l-6 7 6 7h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1Z" />
          <path d="M12.5 9.5l5 5M17.5 9.5l-5 5" />
        </svg>
      </button>
    </div>
  );
}
