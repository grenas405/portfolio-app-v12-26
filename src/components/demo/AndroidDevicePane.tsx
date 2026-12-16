import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BatteryFull,
  Briefcase,
  CheckCircle2,
  Circle,
  FileSpreadsheet,
  Heart,
  Send,
  ShieldCheck,
  Signal,
  UserCheck,
  Users,
  Wifi,
} from 'lucide-react';
import {
  formatTimeLabel,
  getJobProgressPercent,
  getNextJobStatus,
  type CareTopicKey,
  type DemoAction,
  type DemoLang,
  type DemoState,
  type OkcArea,
  type QuoteServiceKey,
} from '@lib/demoState';
import type { Copy } from '@i18n/en';

interface AndroidDevicePaneProps {
  readonly state: DemoState;
  readonly copy: Copy['demo'];
  readonly onDispatch: (action: DemoAction) => void;
}

const OKC_AREAS: readonly OkcArea[] = ['Edmond', 'South OKC', 'Moore', 'Norman'];
const QUOTE_PRESETS: readonly number[] = [650, 1450, 2800];
const PARTY_SIZES: readonly (1 | 2 | 4)[] = [1, 2, 4];

export function AndroidDevicePane({ state, copy, onDispatch }: AndroidDevicePaneProps) {
  const [tradesTab, setTradesTab] = useState<'job' | 'quote'>('job');
  const [nonprofitTab, setNonprofitTab] = useState<'checkin' | 'shifts' | 'care'>('checkin');

  // Trades quote form state
  const [quoteService, setQuoteService] = useState<QuoteServiceKey>('trim');
  const [quoteArea, setQuoteArea] = useState<OkcArea>('Edmond');
  const [quoteAmount, setQuoteAmount] = useState<number>(1450);
  const [quoteLang, setQuoteLang] = useState<DemoLang>('es');
  const [quoteCustomer, setQuoteCustomer] = useState<string>('');
  const [quoteSentFlash, setQuoteSentFlash] = useState<boolean>(false);

  // Nonprofit check-in & care state
  const [guestName, setGuestName] = useState<string>('');
  const [partySize, setPartySize] = useState<1 | 2 | 4>(2);
  const [guestLang, setGuestLang] = useState<DemoLang>('es');
  const [careTopic, setCareTopic] = useState<CareTopicKey>('prayer');
  const [careLang, setCareLang] = useState<DemoLang>('es');
  const [careNote, setCareNote] = useState<string>('');

  const isTrades = state.mode === 'trades';
  const activeJob =
    state.trades.jobs.find((j) => j.id === state.trades.selectedJobId) ?? state.trades.jobs[0];
  const nextStatus = getNextJobStatus(activeJob.status);
  const progressPct = getJobProgressPercent(activeJob.status);

  const nowStamp = (): string => formatTimeLabel(new Date(), state.locale);

  const handleSendQuote = (): void => {
    onDispatch({
      type: 'send_quote',
      service: quoteService,
      area: quoteArea,
      amountUsd: quoteAmount,
      customerLang: quoteLang,
      customerName: quoteCustomer,
      timestamp: nowStamp(),
    });
    setQuoteCustomer('');
    setQuoteSentFlash(true);
    window.setTimeout(() => setQuoteSentFlash(false), 2200);
  };

  const handleCheckin = (): void => {
    onDispatch({
      type: 'checkin_family',
      guestName,
      partySize,
      guestLang,
      timestamp: nowStamp(),
    });
    setGuestName('');
  };

  const handleCareSubmit = (): void => {
    onDispatch({
      type: 'submit_care',
      topic: careTopic,
      guestLang: careLang,
      note: careNote,
      timestamp: nowStamp(),
    });
    setCareNote('');
  };

  return (
    <div className="android-stage">
      <motion.div
        layout
        className={`android-shell${isTrades ? '' : ' android-shell--tablet'}`}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
      >
        <div className="android-screen">
          <div className="android-statusbar" aria-hidden="true">
            <span>9:41</span>
            <span className="android-camera-dot" />
            <span className="android-status-icons">
              <Signal size={12} />
              <Wifi size={12} />
              <BatteryFull size={13} />
            </span>
          </div>

          <div className="android-appbar">
            <div>
              <h3>{isTrades ? copy.tradesAppName : copy.nonprofitAppName}</h3>
              <p>{isTrades ? copy.tradesAppSub : copy.nonprofitAppSub}</p>
            </div>
            <span className="android-pill-tag">{isTrades ? 'ANDROID' : 'TABLET'}</span>
          </div>

          {isTrades ? (
            <>
              <div className="android-subtabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tradesTab === 'job'}
                  className={`android-subtab${tradesTab === 'job' ? ' is-active' : ''}`}
                  onClick={() => setTradesTab('job')}
                >
                  <Briefcase size={13} aria-hidden="true" />
                  <span>{copy.tradesTabJob}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tradesTab === 'quote'}
                  className={`android-subtab${tradesTab === 'quote' ? ' is-active' : ''}`}
                  onClick={() => setTradesTab('quote')}
                >
                  <FileSpreadsheet size={13} aria-hidden="true" />
                  <span>{copy.tradesTabQuote}</span>
                </button>
              </div>

              <div className="android-body">
                <AnimatePresence mode="wait">
                  {tradesTab === 'job' ? (
                    <motion.div
                      key="trades-job"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      style={{ display: 'grid', gap: '0.75rem' }}
                    >
                      <div>
                        <span className="android-label">{copy.tradesSelectJobLabel}</span>
                        <div className="chip-row">
                          {state.trades.jobs.map((job) => (
                            <button
                              key={job.id}
                              type="button"
                              className={`chip-btn${job.id === activeJob.id ? ' is-active' : ''}`}
                              onClick={() => onDispatch({ type: 'select_job', jobId: job.id })}
                            >
                              {job.code} · {job.area}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="job-focus-card">
                        <div className="job-focus-head">
                          <div>
                            <strong>{activeJob.title}</strong>
                            <span>
                              {activeJob.customer} · {activeJob.crew}
                            </span>
                          </div>
                          <span className={`status-chip status-chip--${activeJob.status}`}>
                            {copy.tradesStatusLabels[activeJob.status]}
                          </span>
                        </div>

                        <div className="progress-track">
                          <motion.div
                            className={`progress-fill${activeJob.status === 'completed' ? ' progress-fill--green' : ''}`}
                            initial={false}
                            animate={{ width: `${progressPct}%` }}
                            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                          />
                        </div>

                        <motion.button
                          type="button"
                          className="android-primary-btn"
                          whileTap={{ scale: 0.97 }}
                          disabled={!nextStatus}
                          onClick={() =>
                            onDispatch({
                              type: 'advance_job',
                              jobId: activeJob.id,
                              timestamp: nowStamp(),
                            })
                          }
                        >
                          {nextStatus ? (
                            <>
                              <span>
                                {copy.tradesAdvanceBtn}: {copy.tradesStatusLabels[nextStatus]}
                              </span>
                              <ArrowRight size={15} aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              <CheckCircle2 size={15} aria-hidden="true" />
                              <span>{copy.tradesDoneBadge}</span>
                            </>
                          )}
                        </motion.button>
                      </div>

                      <div>
                        <span className="android-label">{copy.tradesChecklistTitle}</span>
                        <ul className="checklist-list">
                          {activeJob.checklist.map((item) => (
                            <li key={item.id}>
                              <motion.button
                                type="button"
                                whileTap={{ scale: 0.98 }}
                                className={`checklist-btn${item.done ? ' is-done' : ''}`}
                                onClick={() =>
                                  onDispatch({
                                    type: 'toggle_checklist',
                                    jobId: activeJob.id,
                                    itemId: item.id,
                                    timestamp: nowStamp(),
                                  })
                                }
                              >
                                {item.done ? (
                                  <CheckCircle2 size={15} aria-hidden="true" />
                                ) : (
                                  <Circle size={15} aria-hidden="true" />
                                )}
                                <span>{item.label}</span>
                              </motion.button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="trades-quote"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      style={{ display: 'grid', gap: '0.7rem' }}
                    >
                      <div>
                        <span className="android-label">{copy.tradesQuoteServiceLabel}</span>
                        <div className="chip-row">
                          {(['trim', 'roof', 'cabinets'] as const).map((svc) => (
                            <button
                              key={svc}
                              type="button"
                              className={`chip-btn${quoteService === svc ? ' is-active' : ''}`}
                              onClick={() => setQuoteService(svc)}
                            >
                              {copy.tradesServices[svc]}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="android-label">{copy.tradesQuoteAreaLabel}</span>
                        <div className="chip-row">
                          {OKC_AREAS.map((area) => (
                            <button
                              key={area}
                              type="button"
                              className={`chip-btn${quoteArea === area ? ' is-active' : ''}`}
                              onClick={() => setQuoteArea(area)}
                            >
                              {area}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="android-label">{copy.tradesQuoteAmountLabel}</span>
                        <div className="chip-row">
                          {QUOTE_PRESETS.map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              className={`chip-btn${quoteAmount === amt ? ' is-active' : ''}`}
                              onClick={() => setQuoteAmount(amt)}
                            >
                              ${amt.toLocaleString('en-US')}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="android-label">{copy.tradesQuoteLangLabel}</span>
                        <div className="chip-row">
                          {(['en', 'es'] as const).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              className={`chip-btn${quoteLang === lang ? ' is-active' : ''}`}
                              onClick={() => setQuoteLang(lang)}
                            >
                              {lang === 'en' ? 'English' : 'Español'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        className="android-input"
                        maxLength={40}
                        value={quoteCustomer}
                        placeholder={copy.tradesQuoteCustomerPlaceholder}
                        aria-label={copy.tradesQuoteCustomerPlaceholder}
                        onChange={(e) => setQuoteCustomer(e.target.value)}
                      />

                      <motion.button
                        type="button"
                        className="android-primary-btn"
                        whileTap={{ scale: 0.97 }}
                        onClick={handleSendQuote}
                      >
                        <Send size={14} aria-hidden="true" />
                        <span>{copy.tradesQuoteSubmit}</span>
                      </motion.button>

                      {quoteSentFlash && (
                        <div className="android-confirm-tag" role="status">
                          <span>{copy.tradesQuoteSentToast}</span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : (
            <>
              <div className="android-subtabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={nonprofitTab === 'checkin'}
                  className={`android-subtab${nonprofitTab === 'checkin' ? ' is-active' : ''}`}
                  onClick={() => setNonprofitTab('checkin')}
                >
                  <Users size={13} aria-hidden="true" />
                  <span>{copy.nonprofitTabCheckin}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={nonprofitTab === 'shifts'}
                  className={`android-subtab${nonprofitTab === 'shifts' ? ' is-active' : ''}`}
                  onClick={() => setNonprofitTab('shifts')}
                >
                  <ShieldCheck size={13} aria-hidden="true" />
                  <span>{copy.nonprofitTabShifts}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={nonprofitTab === 'care'}
                  className={`android-subtab${nonprofitTab === 'care' ? ' is-active' : ''}`}
                  onClick={() => setNonprofitTab('care')}
                >
                  <Heart size={13} aria-hidden="true" />
                  <span>{copy.nonprofitTabCare}</span>
                </button>
              </div>

              <div className="android-body">
                <AnimatePresence mode="wait">
                  {nonprofitTab === 'checkin' && (
                    <motion.div
                      key="np-checkin"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      style={{ display: 'grid', gap: '0.75rem' }}
                    >
                      <input
                        type="text"
                        className="android-input"
                        maxLength={40}
                        value={guestName}
                        placeholder={copy.nonprofitGuestPlaceholder}
                        aria-label={copy.nonprofitGuestPlaceholder}
                        onChange={(e) => setGuestName(e.target.value)}
                      />

                      <div>
                        <span className="android-label">{copy.nonprofitPartyLabel}</span>
                        <div className="chip-row">
                          {PARTY_SIZES.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              className={`chip-btn${partySize === sz ? ' is-active' : ''}`}
                              onClick={() => setPartySize(sz)}
                            >
                              +{sz}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="android-label">{copy.nonprofitLangLabel}</span>
                        <div className="chip-row">
                          {(['en', 'es'] as const).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              className={`chip-btn${guestLang === lang ? ' is-active' : ''}`}
                              onClick={() => setGuestLang(lang)}
                            >
                              {lang === 'en' ? 'English' : 'Español'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <motion.button
                        type="button"
                        className="android-primary-btn"
                        whileTap={{ scale: 0.97 }}
                        onClick={handleCheckin}
                      >
                        <UserCheck size={15} aria-hidden="true" />
                        <span>{copy.nonprofitCheckinBtn}</span>
                      </motion.button>

                      {state.nonprofit.lastSecurityCode && (
                        <motion.div
                          key={state.nonprofit.lastSecurityCode}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="android-confirm-tag"
                          role="status"
                        >
                          <span>{copy.nonprofitTagIssued}</span>
                          <code>{state.nonprofit.lastSecurityCode}</code>
                        </motion.div>
                      )}
                    </motion.div>
                  )}

                  {nonprofitTab === 'shifts' && (
                    <motion.div
                      key="np-shifts"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      style={{ display: 'grid', gap: '0.6rem' }}
                    >
                      <p style={{ fontSize: '0.76rem', color: '#94a3b8' }}>
                        {copy.nonprofitShiftsHint}
                      </p>
                      {state.nonprofit.shifts.map((shift) => {
                        const isFull = shift.filled >= shift.capacity;
                        return (
                          <div key={shift.id} className="shift-row">
                            <div>
                              <strong>{shift.role}</strong>
                              <span>
                                {shift.area} · {shift.filled}/{shift.capacity}
                              </span>
                            </div>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              className={`shift-claim-btn${isFull ? ' is-full' : ''}`}
                              onClick={() =>
                                onDispatch({
                                  type: 'claim_shift',
                                  shiftId: shift.id,
                                  timestamp: nowStamp(),
                                })
                              }
                            >
                              {isFull ? copy.nonprofitShiftFull : copy.nonprofitShiftClaim}
                            </motion.button>
                          </div>
                        );
                      })}
                    </motion.div>
                  )}

                  {nonprofitTab === 'care' && (
                    <motion.div
                      key="np-care"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      style={{ display: 'grid', gap: '0.75rem' }}
                    >
                      <div>
                        <span className="android-label">{copy.nonprofitCareTopicLabel}</span>
                        <div className="chip-row">
                          {(['prayer', 'pantry', 'visit'] as const).map((topic) => (
                            <button
                              key={topic}
                              type="button"
                              className={`chip-btn${careTopic === topic ? ' is-active' : ''}`}
                              onClick={() => setCareTopic(topic)}
                            >
                              {copy.nonprofitCareTopics[topic]}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="android-label">{copy.nonprofitLangLabel}</span>
                        <div className="chip-row">
                          {(['en', 'es'] as const).map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              className={`chip-btn${careLang === lang ? ' is-active' : ''}`}
                              onClick={() => setCareLang(lang)}
                            >
                              {lang === 'en' ? 'English' : 'Español'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        className="android-input"
                        maxLength={80}
                        value={careNote}
                        placeholder={copy.nonprofitCareNotePlaceholder}
                        aria-label={copy.nonprofitCareNotePlaceholder}
                        onChange={(e) => setCareNote(e.target.value)}
                      />

                      <motion.button
                        type="button"
                        className="android-primary-btn"
                        whileTap={{ scale: 0.97 }}
                        onClick={handleCareSubmit}
                      >
                        <Heart size={14} aria-hidden="true" />
                        <span>{copy.nonprofitCareSubmit}</span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}

          <div className="android-nav-pill" aria-hidden="true" />
        </div>
      </motion.div>
    </div>
  );
}
