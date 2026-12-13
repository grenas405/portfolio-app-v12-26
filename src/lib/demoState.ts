/**
 * Pure, immutable state reducer for the interactive Field-to-Office / Nonprofit Check-In demo.
 * Separated from DOM & transport so it can be paired with either local simulation
 * or a Cloudflare Durable Object WebSocket without changing UI rendering logic.
 */

export type DemoMode = 'trades' | 'nonprofit';

export interface DemoFeedEntry {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly timestamp: string;
}

export interface DemoMetrics {
  readonly metric1: number;
  readonly metric2: number;
  readonly metric3: number;
}

export interface DemoState {
  readonly mode: DemoMode;
  readonly metrics: DemoMetrics;
  readonly feed: readonly DemoFeedEntry[];
}

export interface DemoActionEvent {
  readonly actionId: string;
  readonly label: string;
  readonly detail: string;
  readonly timestamp: string;
}

const MAX_FEED_ENTRIES = 5;

export function createInitialDemoState(mode: DemoMode): DemoState {
  if (mode === 'nonprofit') {
    return {
      mode: 'nonprofit',
      metrics: { metric1: 42, metric2: 9, metric3: 3 },
      feed: [],
    };
  }

  return {
    mode: 'trades',
    metrics: { metric1: 4, metric2: 7, metric3: 2 },
    feed: [],
  };
}

export function applyDemoEvent(state: DemoState, event: DemoActionEvent): DemoState {
  const { metric1, metric2, metric3 } = state.metrics;

  let nextMetrics: DemoMetrics = state.metrics;

  if (state.mode === 'trades') {
    switch (event.actionId) {
      case 'arrive':
        nextMetrics = { metric1: metric1 + 1, metric2, metric3 };
        break;
      case 'quote':
        nextMetrics = { metric1, metric2: metric2 + 1, metric3 };
        break;
      case 'complete':
        nextMetrics = {
          metric1: Math.max(0, metric1 - 1),
          metric2,
          metric3: metric3 + 1,
        };
        break;
      default:
        break;
    }
  } else {
    switch (event.actionId) {
      case 'checkin':
        nextMetrics = { metric1: metric1 + 3, metric2, metric3 };
        break;
      case 'volunteer':
        nextMetrics = { metric1, metric2: metric2 + 1, metric3 };
        break;
      case 'prayer':
        nextMetrics = { metric1, metric2, metric3: metric3 + 1 };
        break;
      default:
        break;
    }
  }

  const nextEntry: DemoFeedEntry = {
    id: `${event.actionId}-${state.feed.length + 1}`,
    label: event.label,
    detail: event.detail,
    timestamp: event.timestamp,
  };

  return {
    mode: state.mode,
    metrics: nextMetrics,
    feed: [nextEntry, ...state.feed].slice(0, MAX_FEED_ENTRIES),
  };
}

export function formatTimeLabel(date: Date, lang: 'en' | 'es'): string {
  return date.toLocaleTimeString(lang === 'es' ? 'es-MX' : 'en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
}

/**
 * Composable transport contract.
 * Today uses pure local pub/sub; later can swap in a Cloudflare Durable Object WebSocket
 * with identical send/subscribe signatures.
 */
export interface DemoTransport {
  readonly dispatch: (event: DemoActionEvent) => void;
  readonly subscribe: (listener: (event: DemoActionEvent) => void) => () => void;
}

export function createLocalDemoTransport(): DemoTransport {
  const listeners = new Set<(event: DemoActionEvent) => void>();

  return {
    dispatch(event) {
      for (const listener of listeners) {
        listener(event);
      }
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
