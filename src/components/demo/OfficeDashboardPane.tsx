import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  Code2,
  FileSpreadsheet,
  Heart,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import {
  getJobProgressPercent,
  type DemoFeedIcon,
  type DemoState,
} from '@lib/demoState';
import type { Copy } from '@i18n/en';

interface OfficeDashboardPaneProps {
  readonly state: DemoState;
  readonly copy: Copy['demo'];
  readonly onSelectJob: (jobId: string) => void;
}

function renderFeedIcon(icon: DemoFeedIcon) {
  switch (icon) {
    case 'truck':
      return <Truck size={14} aria-hidden="true" />;
    case 'quote':
      return <FileSpreadsheet size={14} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 size={14} aria-hidden="true" />;
    case 'users':
      return <Users size={14} aria-hidden="true" />;
    case 'heart':
      return <Heart size={14} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={14} aria-hidden="true" />;
  }
}

export function OfficeDashboardPane({
  state,
  copy,
  onSelectJob,
}: OfficeDashboardPaneProps) {
  const [showJson, setShowJson] = useState(false);

  const isTrades = state.mode === 'trades';
  const kpiValues: readonly [string, string, string] = isTrades
    ? [
        String(state.trades.activeJobs),
        `$${state.trades.quotesValueUsd.toLocaleString('en-US')}`,
        String(state.trades.completedToday),
      ]
    : [
        String(state.nonprofit.checkedIn),
        String(state.nonprofit.activeVolunteers),
        String(state.nonprofit.careRequests),
      ];

  const kpiLabels = isTrades ? copy.tradesMetrics : copy.nonprofitMetrics;
  const capacityPct = Math.min(
    100,
    Math.round((state.nonprofit.checkedIn / state.nonprofit.capacity) * 100),
  );

  return (
    <div className="dash-window">
      <div className="dash-chrome">
        <div className="dash-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="dash-chrome-title">
          <strong>{isTrades ? copy.tradesDashboardName : copy.nonprofitDashboardName}</strong>
          <span>{isTrades ? copy.tradesDashboardSub : copy.nonprofitDashboardSub}</span>
        </div>
      </div>

      <div className="dash-body">
        <div className="dash-kpis">
          {([1, 2, 3] as const).map((slot, index) => {
            const hasDelta = state.lastDelta?.slot === slot;
            return (
              <div key={slot} className="kpi-card">
                <motion.span
                  key={`${state.mode}-${slot}-${kpiValues[index]}`}
                  className="kpi-val"
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                >
                  {kpiValues[index]}
                </motion.span>
                <span className="kpi-lbl">{kpiLabels[index]}</span>

                <AnimatePresence>
                  {hasDelta && state.lastDelta && (
                    <motion.span
                      key={`delta-${state.lastDelta.seq}`}
                      className="kpi-delta"
                      initial={{ opacity: 0, y: 6, scale: 0.85 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                    >
                      {state.lastDelta.deltaText}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="dash-panel">
          {isTrades ? (
            <>
              <div className="dash-panel-title">
                <span>{copy.tradesPipelineTitle}</span>
                <span>{state.trades.jobs.length} OKC</span>
              </div>
              <div className="pipeline-list">
                {state.trades.jobs.map((job) => {
                  const doneCount = job.checklist.filter((c) => c.done).length;
                  const pct = getJobProgressPercent(job.status);
                  return (
                    <button
                      key={job.id}
                      type="button"
                      className={`pipeline-card${job.id === state.trades.selectedJobId ? ' is-selected' : ''}`}
                      onClick={() => onSelectJob(job.id)}
                    >
                      <div className="pipeline-top">
                        <strong>
                          {job.code} · {job.title}
                        </strong>
                        <span className={`status-chip status-chip--${job.status}`}>
                          {copy.tradesStatusLabels[job.status]}
                        </span>
                      </div>
                      <div className="pipeline-meta">
                        <span>
                          {job.area} · {job.crew}
                        </span>
                        <span>
                          ✓ {doneCount}/{job.checklist.length}
                        </span>
                      </div>
                      <div className="progress-track">
                        <motion.div
                          className={`progress-fill${job.status === 'completed' ? ' progress-fill--green' : ''}`}
                          initial={false}
                          animate={{ width: `${pct}%` }}
                          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="dash-panel-title">
                <span>{copy.nonprofitCapacityLabel}</span>
                <span>
                  {state.nonprofit.checkedIn} / {state.nonprofit.capacity} ({capacityPct}%)
                </span>
              </div>
              <div className="progress-track">
                <motion.div
                  className="progress-fill progress-fill--green"
                  initial={false}
                  animate={{ width: `${capacityPct}%` }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                />
              </div>

              <div className="dash-panel-title" style={{ marginTop: '0.35rem' }}>
                <span>{copy.nonprofitRosterTitle}</span>
              </div>
              <div className="pipeline-list">
                {state.nonprofit.shifts.map((shift) => {
                  const pct = Math.round((shift.filled / shift.capacity) * 100);
                  const isFull = shift.filled >= shift.capacity;
                  return (
                    <div key={shift.id} className="pipeline-card">
                      <div className="pipeline-top">
                        <strong>{shift.role}</strong>
                        <span
                          className={`status-chip ${isFull ? 'status-chip--completed' : 'status-chip--on_site'}`}
                        >
                          {shift.filled}/{shift.capacity}
                          {isFull ? ` · ${copy.nonprofitShiftFull}` : ''}
                        </span>
                      </div>
                      <div className="progress-track">
                        <motion.div
                          className={`progress-fill${isFull ? ' progress-fill--green' : ''}`}
                          initial={false}
                          animate={{ width: `${pct}%` }}
                          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        <div className="dash-panel">
          <div className="dash-panel-title">
            <span>{copy.feedTitle}</span>
            <span>{state.feed.length}</span>
          </div>

          <ul className="dash-feed" aria-live="polite">
            <AnimatePresence initial={false}>
              {state.feed.length === 0 ? (
                <li key="empty" className="dash-feed-empty">
                  {copy.emptyFeed}
                </li>
              ) : (
                state.feed.map((entry) => (
                  <motion.li
                    key={entry.id}
                    layout
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="dash-feed-item"
                  >
                    <span className="feed-icon-box">{renderFeedIcon(entry.icon)}</span>
                    <div className="feed-content">
                      <div className="feed-top-row">
                        <strong>
                          {entry.title}
                          <span className="feed-lang-chip">{entry.lang}</span>
                        </strong>
                        <time>{entry.timestamp}</time>
                      </div>
                      <p>{entry.detail}</p>
                    </div>
                  </motion.li>
                ))
              )}
            </AnimatePresence>
          </ul>
        </div>

        <div>
          <button
            type="button"
            className="json-toggle-btn"
            aria-expanded={showJson}
            onClick={() => setShowJson((prev) => !prev)}
          >
            <Code2 size={14} aria-hidden="true" />
            <span>{showJson ? copy.inspectJsonHide : copy.inspectJsonShow}</span>
          </button>

          <AnimatePresence>
            {showJson && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                style={{ overflow: 'hidden' }}
              >
                <div className="json-drawer">
                  <pre>
                    {state.lastTelemetry
                      ? JSON.stringify(state.lastTelemetry, null, 2)
                      : copy.inspectJsonEmpty}
                  </pre>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
