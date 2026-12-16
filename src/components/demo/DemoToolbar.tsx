import { motion } from 'motion/react';
import { Hammer, HeartHandshake, Play, RotateCcw, Square } from 'lucide-react';
import type { DemoMode } from '@lib/demoTypes';
import type { Copy } from '@i18n/en';

interface DemoToolbarProps {
  readonly mode: DemoMode;
  readonly copy: Copy['demo'];
  readonly tourRunning: boolean;
  readonly onSelectMode: (mode: DemoMode) => void;
  readonly onToggleTour: () => void;
  readonly onReset: () => void;
}

export function DemoToolbar({
  mode,
  copy,
  tourRunning,
  onSelectMode,
  onToggleTour,
  onReset,
}: DemoToolbarProps) {
  return (
    <div className="demo-bar">
      <div className="demo-segmented" role="group" aria-label={copy.eyebrow}>
        <button
          type="button"
          className={`demo-seg-btn${mode === 'trades' ? ' is-active' : ''}`}
          aria-pressed={mode === 'trades'}
          onClick={() => onSelectMode('trades')}
        >
          {mode === 'trades' && (
            <motion.span
              layoutId="demo-mode-pill"
              className="demo-seg-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <Hammer size={15} aria-hidden="true" />
          <span>{copy.modeTrades}</span>
        </button>

        <button
          type="button"
          className={`demo-seg-btn${mode === 'nonprofit' ? ' is-active' : ''}`}
          aria-pressed={mode === 'nonprofit'}
          onClick={() => onSelectMode('nonprofit')}
        >
          {mode === 'nonprofit' && (
            <motion.span
              layoutId="demo-mode-pill"
              className="demo-seg-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <HeartHandshake size={15} aria-hidden="true" />
          <span>{copy.modeNonprofit}</span>
        </button>
      </div>

      <div className="demo-bar-actions">
        <button
          type="button"
          className={`demo-tour-btn${tourRunning ? ' is-running' : ''}`}
          onClick={onToggleTour}
        >
          {tourRunning ? (
            <>
              <Square size={13} aria-hidden="true" />
              <span>{copy.tourStop}</span>
            </>
          ) : (
            <>
              <Play size={13} aria-hidden="true" />
              <span>{copy.tourPlay}</span>
            </>
          )}
        </button>

        <span className="demo-live-badge">
          <span className="demo-pulse-dot" aria-hidden="true" />
          {copy.statusConnected}
        </span>

        <button type="button" className="demo-reset-btn" onClick={onReset}>
          <RotateCcw size={13} aria-hidden="true" />
          <span>{copy.resetBtn}</span>
        </button>
      </div>
    </div>
  );
}
