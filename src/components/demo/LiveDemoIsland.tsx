import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Info } from 'lucide-react';
import {
  createInitialDemoState,
  createLocalDemoTransport,
  formatTimeLabel,
  reduceDemoState,
  type DemoAction,
  type DemoLang,
  type DemoMode,
  type DemoRuleError,
  type DemoState,
} from '@lib/demoState';
import type { Copy } from '@i18n/en';
import { DemoToolbar } from './DemoToolbar';
import { AndroidDevicePane } from './AndroidDevicePane';
import { EdgeSyncBridge } from './EdgeSyncBridge';
import { OfficeDashboardPane } from './OfficeDashboardPane';

interface LiveDemoIslandProps {
  readonly locale: DemoLang;
  readonly copy: Copy['demo'];
}

function formatRuleError(error: DemoRuleError, copy: Copy['demo']): string {
  switch (error.kind) {
    case 'job_already_completed':
      return copy.ruleErrors.job_already_completed;
    case 'shift_full':
      return copy.ruleErrors.shift_full;
    case 'text_too_long':
      return copy.ruleErrors.text_too_long;
    default:
      return copy.ruleErrors.generic;
  }
}

function buildTourSteps(mode: DemoMode, locale: DemoLang): readonly DemoAction[] {
  const stamp = (): string => formatTimeLabel(new Date(), locale);

  if (mode === 'nonprofit') {
    return [
      {
        type: 'checkin_family',
        guestName: locale === 'es' ? 'Familia García' : 'Garcia Family',
        partySize: 4,
        guestLang: 'es',
        timestamp: stamp(),
      },
      {
        type: 'claim_shift',
        shiftId: 'shift-welcome',
        timestamp: stamp(),
      },
      {
        type: 'submit_care',
        topic: 'prayer',
        guestLang: 'es',
        note:
          locale === 'es'
            ? 'Petición por salud familiar · Newcastle'
            : 'Family health prayer request · Newcastle',
        timestamp: stamp(),
      },
    ];
  }

  return [
    {
      type: 'advance_job',
      jobId: 'job-1042',
      timestamp: stamp(),
    },
    {
      type: 'toggle_checklist',
      jobId: 'job-1042',
      itemId: 'photo',
      timestamp: stamp(),
    },
    {
      type: 'send_quote',
      service: 'trim',
      area: 'South OKC',
      amountUsd: 1450,
      customerLang: 'es',
      customerName: 'Elena Morales',
      timestamp: stamp(),
    },
  ];
}

export default function LiveDemoIsland({ locale, copy }: LiveDemoIslandProps) {
  const [state, setState] = useState<DemoState>(() => createInitialDemoState('trades', locale));
  const [notice, setNotice] = useState<string | null>(null);
  const [tourRunning, setTourRunning] = useState<boolean>(false);

  const transport = useMemo(() => createLocalDemoTransport(), []);
  const tourTimersRef = useRef<number[]>([]);
  const noticeTimerRef = useRef<number | null>(null);

  const clearTourTimers = useCallback((): void => {
    for (const id of tourTimersRef.current) {
      window.clearTimeout(id);
    }
    tourTimersRef.current = [];
    setTourRunning(false);
  }, []);

  const showTransientNotice = useCallback((message: string): void => {
    setNotice(message);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
      noticeTimerRef.current = null;
    }, 3600);
  }, []);

  useEffect(() => {
    const unsubscribe = transport.subscribe((action) => {
      setState((prev) => {
        const result = reduceDemoState(prev, action);
        if (!result.ok) {
          showTransientNotice(formatRuleError(result.error, copy));
          return prev;
        }
        return result.value;
      });
    });

    return () => {
      unsubscribe();
      clearTourTimers();
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, [transport, copy, clearTourTimers, showTransientNotice]);

  const handleManualDispatch = useCallback(
    (action: DemoAction): void => {
      if (tourRunning) clearTourTimers();
      setNotice(null);
      transport.dispatch(action);
    },
    [tourRunning, clearTourTimers, transport],
  );

  const handleSelectMode = useCallback(
    (nextMode: DemoMode): void => {
      clearTourTimers();
      setNotice(null);
      setState(createInitialDemoState(nextMode, locale));
    },
    [clearTourTimers, locale],
  );

  const handleReset = useCallback((): void => {
    clearTourTimers();
    setNotice(null);
    setState((prev) => createInitialDemoState(prev.mode, locale));
  }, [clearTourTimers, locale]);

  const handleToggleTour = useCallback((): void => {
    if (tourRunning) {
      clearTourTimers();
      return;
    }

    clearTourTimers();
    setNotice(null);
    const activeMode = state.mode;
    setState(createInitialDemoState(activeMode, locale));
    setTourRunning(true);

    const steps = buildTourSteps(activeMode, locale);
    const delays = [500, 2900, 5400];

    steps.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        const stampedStep: DemoAction =
          'timestamp' in step
            ? { ...step, timestamp: formatTimeLabel(new Date(), locale) }
            : step;
        transport.dispatch(stampedStep);
        if (idx === steps.length - 1) {
          setTourRunning(false);
          tourTimersRef.current = [];
        }
      }, delays[idx] ?? idx * 2400);
      tourTimersRef.current.push(id);
    });
  }, [tourRunning, clearTourTimers, state.mode, locale, transport]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="demo-island">
        <DemoToolbar
          mode={state.mode}
          copy={copy}
          tourRunning={tourRunning}
          onSelectMode={handleSelectMode}
          onToggleTour={handleToggleTour}
          onReset={handleReset}
        />

        <AnimatePresence>
          {notice && (
            <motion.div
              className="demo-notice"
              role="status"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
            >
              <Info size={16} aria-hidden="true" />
              <span>{notice}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="demo-grid">
          <AndroidDevicePane
            state={state}
            copy={copy}
            onDispatch={handleManualDispatch}
          />

          <EdgeSyncBridge
            copy={copy}
            pulseSeq={state.seq}
            latencyMs={state.lastTelemetry?.latencyMs ?? null}
          />

          <OfficeDashboardPane
            state={state}
            copy={copy}
            onSelectJob={(jobId) => handleManualDispatch({ type: 'select_job', jobId })}
          />
        </div>

        <p className="demo-footnote">{copy.footnote}</p>
      </div>
    </MotionConfig>
  );
}
