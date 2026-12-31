import { useState, useRef, useEffect, useCallback } from 'react';
import PasswordScreen from './components/PasswordScreen';
import LetterScreen from './components/LetterScreen';

/** Minimal ambient floating hearts/petals — lightweight CSS only */
const AMBIENT_ITEMS = [
  { top: '8%', left: '7%', size: 15, color: '#DCCCEB', dur: '11s', delay: '0s', driftX: '10px', driftY: '-14px', rot: '12deg', type: 'heart' },
  { top: '18%', right: '8%', size: 13, color: '#F3D6DF', dur: '13s', delay: '1.2s', driftX: '-9px', driftY: '-16px', rot: '-14deg', type: 'petal' },
  { top: '44%', left: '4%', size: 11, color: '#B8CBB2', dur: '14s', delay: '0.6s', driftX: '8px', driftY: '-12px', rot: '18deg', type: 'petal' },
  { top: '62%', right: '5%', size: 14, color: '#DCCCEB', dur: '12s', delay: '2.1s', driftX: '-10px', driftY: '-14px', rot: '-10deg', type: 'heart' },
  { top: '84%', left: '9%', size: 12, color: '#F3D6DF', dur: '15s', delay: '1.6s', driftX: '12px', driftY: '-10px', rot: '15deg', type: 'sparkle' },
  { top: '78%', right: '11%', size: 12, color: '#C6D7C1', dur: '13.5s', delay: '0.4s', driftX: '-8px', driftY: '-12px', rot: '-12deg', type: 'sparkle' },
];

function AmbientDecorations() {
  return (
    <div className="ambient-layer" aria-hidden="true">
      {AMBIENT_ITEMS.map((item, idx) => {
        const style = {
          top: item.top,
          left: item.left,
          right: item.right,
          '--dur': item.dur,
          '--delay': item.delay,
          '--drift-x': item.driftX,
          '--drift-y': item.driftY,
          '--rot': item.rot,
        };

        return (
          <span key={idx} className="ambient-float" style={style}>
            {item.type === 'heart' && (
              <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
                <path d="M12 20.5s-7.5-4.7-9.4-9.1C1.1 7.9 3.4 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.6 0 5.9 3.4 4.4 6.9-1.9 4.4-9.4 9.1-9.4 9.1z" />
              </svg>
            )}
            {item.type === 'petal' && (
              <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
                <ellipse cx="12" cy="12" rx="6" ry="10" transform="rotate(24 12 12)" />
              </svg>
            )}
            {item.type === 'sparkle' && (
              <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
                <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function App() {
  const [phase, setPhase] = useState('locked'); // 'locked' | 'unlocking' | 'unlocked'
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleUnlock = useCallback(() => {
    setPhase('unlocking');
    timerRef.current = setTimeout(() => {
      setPhase('unlocked');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 580);
  }, []);

  return (
    <div className="app-shell">
      <AmbientDecorations />

      {phase !== 'unlocked' ? (
        <PasswordScreen
          onUnlock={handleUnlock}
          isUnlocking={phase === 'unlocking'}
        />
      ) : (
        <LetterScreen />
      )}
    </div>
  );
}
