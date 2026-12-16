/**
 * Pure, immutable state engine for the interactive OKC Trades & Nonprofit Live System Demo.
 * Zero DOM or network side effects—easily testable and ready to pair with either
 * local pub/sub or a Cloudflare Durable Object WebSocket transport.
 */

import { err, ok, type Result } from './result.ts';
import type {
  CareTopicKey,
  DemoAction,
  DemoFeedEntry,
  DemoFeedIcon,
  DemoLang,
  DemoMode,
  DemoRuleError,
  DemoState,
  DemoTransport,
  EdgeTelemetryEvent,
  JobStatus,
  NonprofitDemoSlice,
  OkcArea,
  QuoteServiceKey,
  TradesDemoSlice,
  TradesJob,
  VolunteerShift,
} from './demoTypes.ts';

export type {
  CareTopicKey,
  DemoAction,
  DemoFeedEntry,
  DemoFeedIcon,
  DemoLang,
  DemoMode,
  DemoRuleError,
  DemoState,
  DemoTransport,
  EdgeTelemetryEvent,
  JobStatus,
  OkcArea,
  QuoteServiceKey,
  TradesJob,
  VolunteerShift,
};

const MAX_FEED_ENTRIES = 6;
const MAX_LABEL_LENGTH = 40;
const ALLOWED_PARTY_SIZES = new Set<number>([1, 2, 4]);
const STATUS_ORDER: readonly JobStatus[] = ['en_route', 'on_site', 'photos_synced', 'completed'];

const SERVICE_LABELS: Record<DemoLang, Record<QuoteServiceKey, string>> = {
  en: {
    trim: 'Custom Trim & Staircase',
    roof: 'Roof Supplement & Repair',
    cabinets: 'Custom Kitchen Cabinets',
  },
  es: {
    trim: 'Molduras y Escalera a Medida',
    roof: 'Suplemento y Reparación de Techo',
    cabinets: 'Gabinetes de Cocina a Medida',
  },
};

const CARE_LABELS: Record<DemoLang, Record<CareTopicKey, string>> = {
  en: {
    prayer: 'Prayer Request',
    pantry: 'Food Pantry Support',
    visit: 'Pastoral Follow-Up',
  },
  es: {
    prayer: 'Petición de Oración',
    pantry: 'Apoyo de Despensa',
    visit: 'Seguimiento Pastoral',
  },
};

const STATUS_LABELS: Record<DemoLang, Record<JobStatus, string>> = {
  en: {
    en_route: 'En Route',
    on_site: 'On Site',
    photos_synced: 'Photos Synced',
    completed: 'Completed',
  },
  es: {
    en_route: 'En Camino',
    on_site: 'En Obra',
    photos_synced: 'Fotos Listas',
    completed: 'Terminado',
  },
};

export function getNextJobStatus(current: JobStatus): JobStatus | null {
  const idx = STATUS_ORDER.indexOf(current);
  if (idx < 0 || idx >= STATUS_ORDER.length - 1) return null;
  return STATUS_ORDER[idx + 1];
}

export function getJobProgressPercent(status: JobStatus): number {
  switch (status) {
    case 'en_route':
      return 25;
    case 'on_site':
      return 55;
    case 'photos_synced':
      return 82;
    case 'completed':
      return 100;
  }
}

export function sanitizeFreeText(
  raw: string,
  maxLength = MAX_LABEL_LENGTH,
): Result<string, DemoRuleError> {
  // Strip ASCII control chars cleanly and collapse whitespace
  const cleaned = raw.replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim();
  if (cleaned.length > maxLength) {
    return err({ kind: 'text_too_long', max: maxLength });
  }
  return ok(cleaned);
}

function computeLatencyMs(seq: number): number {
  return 14 + ((seq * 7) % 9);
}

function buildSecurityCode(seq: number): string {
  const numeric = 410 + ((seq * 19) % 580);
  return `OKC-${numeric}`;
}

function buildTelemetry(
  seq: number,
  timestamp: string,
  actionType: string,
  payload: Readonly<Record<string, string | number | boolean>>,
): EdgeTelemetryEvent {
  return {
    eventId: `evt_${String(1000 + seq)}`,
    timestamp,
    edgeNode: 'DFW',
    storage: 'Cloudflare D1',
    coordinator: 'Durable Object',
    latencyMs: computeLatencyMs(seq),
    actionType,
    payload,
  };
}

function createInitialTrades(locale: DemoLang): TradesDemoSlice {
  const isEs = locale === 'es';
  const jobs: readonly TradesJob[] = [
    {
      id: 'job-1042',
      code: '#1042',
      title: isEs ? 'Escalera y Moldura Corona' : 'Staircase & Crown Trim',
      customer: 'Sarah Miller',
      area: 'Edmond',
      crew: isEs ? 'Cuadrilla #2' : 'Crew #2',
      status: 'en_route',
      lang: 'en',
      checklist: [
        { id: 'measure', label: isEs ? 'Medidas verificadas' : 'Measurements verified', done: true },
        { id: 'photo', label: isEs ? 'Foto de avance subida' : 'Site photo uploaded', done: false },
        { id: 'signoff', label: isEs ? 'Visto bueno del cliente' : 'Customer walkthrough', done: false },
      ],
    },
    {
      id: 'job-1043',
      code: '#1043',
      title: isEs ? 'Inspección Xactimate de Techo' : 'Xactimate Roof Inspection',
      customer: 'Carlos Ramirez',
      area: 'South OKC',
      crew: isEs ? 'Cuadrilla #1' : 'Crew #1',
      status: 'on_site',
      lang: 'es',
      checklist: [
        { id: 'measure', label: isEs ? 'Medidas verificadas' : 'Measurements verified', done: true },
        { id: 'photo', label: isEs ? 'Fotos de daño en techo' : 'Roof damage photos synced', done: true },
        { id: 'signoff', label: isEs ? 'Reporte enviado a oficina' : 'Supplement sent to office', done: false },
      ],
    },
    {
      id: 'job-1044',
      code: '#1044',
      title: isEs ? 'Gabinetes de Cocina' : 'Custom Kitchen Cabinets',
      customer: 'David Brooks',
      area: 'Moore',
      crew: isEs ? 'Cuadrilla #3' : 'Crew #3',
      status: 'photos_synced',
      lang: 'en',
      checklist: [
        { id: 'measure', label: isEs ? 'Medidas verificadas' : 'Measurements verified', done: true },
        { id: 'photo', label: isEs ? 'Fotos finales listas' : 'Final photos synced', done: true },
        { id: 'signoff', label: isEs ? 'Firma de entrega' : 'Client sign-off', done: false },
      ],
    },
  ];

  return {
    activeJobs: jobs.filter((j) => j.status !== 'completed').length,
    quotesValueUsd: 3250,
    completedToday: 2,
    selectedJobId: jobs[0].id,
    jobs,
  };
}

function createInitialNonprofit(locale: DemoLang): NonprofitDemoSlice {
  const isEs = locale === 'es';
  const shifts: readonly VolunteerShift[] = [
    {
      id: 'shift-welcome',
      role: isEs ? 'Mesa de Bienvenida (EN/ES)' : 'Welcome Desk (EN/ES)',
      area: isEs ? 'Entrada Principal' : 'Main Lobby',
      filled: 2,
      capacity: 3,
      bilingual: true,
    },
    {
      id: 'shift-pantry',
      role: isEs ? 'Despensa Comunitaria' : 'Food Pantry Intake',
      area: isEs ? 'Edificio Sur' : 'South Annex',
      filled: 4,
      capacity: 5,
      bilingual: true,
    },
    {
      id: 'shift-kids',
      role: isEs ? 'Registro de Niños' : 'Kids Check-In Desk',
      area: isEs ? 'Ala Infantil' : 'Kids Wing',
      filled: 3,
      capacity: 3,
      bilingual: false,
    },
  ];

  return {
    checkedIn: 48,
    capacity: 120,
    activeVolunteers: shifts.reduce((acc, s) => acc + s.filled, 0),
    careRequests: 3,
    lastSecurityCode: null,
    shifts,
  };
}

export function createInitialDemoState(mode: DemoMode, locale: DemoLang = 'en'): DemoState {
  return {
    mode,
    locale,
    seq: 0,
    trades: createInitialTrades(locale),
    nonprofit: createInitialNonprofit(locale),
    feed: [],
    lastDelta: null,
    lastTelemetry: null,
  };
}

function prependFeed(
  feed: readonly DemoFeedEntry[],
  entry: DemoFeedEntry,
): readonly DemoFeedEntry[] {
  return [entry, ...feed].slice(0, MAX_FEED_ENTRIES);
}

export function reduceDemoState(
  state: DemoState,
  action: DemoAction,
): Result<DemoState, DemoRuleError> {
  const nextSeq = state.seq + 1;
  const isEs = state.locale === 'es';

  switch (action.type) {
    case 'select_job': {
      const exists = state.trades.jobs.some((j) => j.id === action.jobId);
      if (!exists) return err({ kind: 'job_not_found' });
      return ok({
        ...state,
        trades: {
          ...state.trades,
          selectedJobId: action.jobId,
        },
      });
    }

    case 'advance_job': {
      const target = state.trades.jobs.find((j) => j.id === action.jobId);
      if (!target) return err({ kind: 'job_not_found' });

      const nextStatus = getNextJobStatus(target.status);
      if (!nextStatus) return err({ kind: 'job_already_completed' });

      const updatedJobs = state.trades.jobs.map((job) =>
        job.id === target.id
          ? {
              ...job,
              status: nextStatus,
              checklist:
                nextStatus === 'completed'
                  ? job.checklist.map((item) => ({ ...item, done: true }))
                  : job.checklist,
            }
          : job,
      );

      const becameComplete = nextStatus === 'completed';
      const activeJobs = updatedJobs.filter((j) => j.status !== 'completed').length;
      const completedToday = state.trades.completedToday + (becameComplete ? 1 : 0);
      const statusText = STATUS_LABELS[state.locale][nextStatus];

      const entry: DemoFeedEntry = {
        id: `feed-${nextSeq}`,
        icon: becameComplete ? 'check' : 'truck',
        title: `${target.code} · ${statusText}`,
        detail: `${target.title} (${target.area}) · ${target.crew}`,
        lang: target.lang,
        badge: target.area,
        timestamp: action.timestamp,
      };

      return ok({
        ...state,
        seq: nextSeq,
        trades: {
          ...state.trades,
          activeJobs,
          completedToday,
          jobs: updatedJobs,
        },
        feed: prependFeed(state.feed, entry),
        lastDelta: {
          slot: becameComplete ? 3 : 1,
          deltaText: becameComplete ? '+1' : statusText,
          seq: nextSeq,
        },
        lastTelemetry: buildTelemetry(nextSeq, action.timestamp, 'job.status.updated', {
          jobId: target.code,
          area: target.area,
          status: nextStatus,
          crew: target.crew,
        }),
      });
    }

    case 'toggle_checklist': {
      const target = state.trades.jobs.find((j) => j.id === action.jobId);
      if (!target) return err({ kind: 'job_not_found' });

      let toggledLabel = '';
      let nextDone = false;

      const updatedJobs = state.trades.jobs.map((job) => {
        if (job.id !== target.id) return job;
        return {
          ...job,
          checklist: job.checklist.map((item) => {
            if (item.id !== action.itemId) return item;
            toggledLabel = item.label;
            nextDone = !item.done;
            return { ...item, done: nextDone };
          }),
        };
      });

      const entry: DemoFeedEntry = {
        id: `feed-${nextSeq}`,
        icon: 'check',
        title: `${target.code} · ${toggledLabel}`,
        detail: isEs
          ? nextDone
            ? `Marcado en Android · ${target.area}`
            : `Actualizado en Android · ${target.area}`
          : nextDone
            ? `Verified on Android · ${target.area}`
            : `Re-opened on Android · ${target.area}`,
        lang: target.lang,
        badge: nextDone ? '✓' : '•',
        timestamp: action.timestamp,
      };

      return ok({
        ...state,
        seq: nextSeq,
        trades: {
          ...state.trades,
          jobs: updatedJobs,
        },
        feed: prependFeed(state.feed, entry),
        lastDelta: null,
        lastTelemetry: buildTelemetry(nextSeq, action.timestamp, 'job.checklist.synced', {
          jobId: target.code,
          itemId: action.itemId,
          completed: nextDone,
        }),
      });
    }

    case 'send_quote': {
      if (!Number.isFinite(action.amountUsd) || action.amountUsd < 100 || action.amountUsd > 50_000) {
        return err({ kind: 'invalid_amount' });
      }

      const nameRes = sanitizeFreeText(action.customerName ?? '');
      if (!nameRes.ok) return nameRes;

      const serviceLabel = SERVICE_LABELS[state.locale][action.service];
      const formattedAmount = `$${Math.round(action.amountUsd).toLocaleString('en-US')}`;
      const customerPart = nameRes.value ? `${nameRes.value} · ` : '';

      const entry: DemoFeedEntry = {
        id: `feed-${nextSeq}`,
        icon: 'quote',
        title: isEs
          ? `Cotización ${formattedAmount} enviada`
          : `Quote ${formattedAmount} sent`,
        detail: `${customerPart}${serviceLabel} (${action.area})`,
        lang: action.customerLang,
        badge: formattedAmount,
        timestamp: action.timestamp,
      };

      return ok({
        ...state,
        seq: nextSeq,
        trades: {
          ...state.trades,
          quotesValueUsd: state.trades.quotesValueUsd + Math.round(action.amountUsd),
        },
        feed: prependFeed(state.feed, entry),
        lastDelta: {
          slot: 2,
          deltaText: `+${formattedAmount}`,
          seq: nextSeq,
        },
        lastTelemetry: buildTelemetry(nextSeq, action.timestamp, 'quote.created', {
          service: action.service,
          area: action.area,
          amountUsd: Math.round(action.amountUsd),
          customerLang: action.customerLang,
        }),
      });
    }

    case 'checkin_family': {
      if (!ALLOWED_PARTY_SIZES.has(action.partySize)) {
        return err({ kind: 'invalid_party_size' });
      }

      const nameRes = sanitizeFreeText(action.guestName);
      if (!nameRes.ok) return nameRes;

      const displayName =
        nameRes.value || (action.guestLang === 'es' ? 'Familia García' : 'Thompson Family');
      const securityCode = buildSecurityCode(nextSeq);
      const nextCheckedIn = Math.min(
        state.nonprofit.capacity,
        state.nonprofit.checkedIn + action.partySize,
      );

      const entry: DemoFeedEntry = {
        id: `feed-${nextSeq}`,
        icon: 'users',
        title: isEs
          ? `${displayName} (+${action.partySize}) registrados`
          : `${displayName} (+${action.partySize}) checked in`,
        detail: isEs
          ? `Etiqueta de seguridad ${securityCode} · Tableta de puerta`
          : `Pickup tag ${securityCode} issued · Door check-in tablet`,
        lang: action.guestLang,
        badge: securityCode,
        timestamp: action.timestamp,
      };

      return ok({
        ...state,
        seq: nextSeq,
        nonprofit: {
          ...state.nonprofit,
          checkedIn: nextCheckedIn,
          lastSecurityCode: securityCode,
        },
        feed: prependFeed(state.feed, entry),
        lastDelta: {
          slot: 1,
          deltaText: `+${action.partySize}`,
          seq: nextSeq,
        },
        lastTelemetry: buildTelemetry(nextSeq, action.timestamp, 'attendance.checkin', {
          partySize: action.partySize,
          tagCode: securityCode,
          guestLang: action.guestLang,
          totalCheckedIn: nextCheckedIn,
        }),
      });
    }

    case 'claim_shift': {
      const target = state.nonprofit.shifts.find((s) => s.id === action.shiftId);
      if (!target) return err({ kind: 'shift_not_found' });

      if (target.filled >= target.capacity) {
        return err({ kind: 'shift_full', shiftRole: target.role });
      }

      const updatedShifts = state.nonprofit.shifts.map((shift) =>
        shift.id === target.id ? { ...shift, filled: shift.filled + 1 } : shift,
      );

      const nextFilled = target.filled + 1;
      const entry: DemoFeedEntry = {
        id: `feed-${nextSeq}`,
        icon: 'shield',
        title: isEs
          ? `Voluntario confirmado · ${target.role}`
          : `Volunteer checked in · ${target.role}`,
        detail: `${target.area} (${nextFilled}/${target.capacity})`,
        lang: target.bilingual ? 'es' : 'en',
        badge: `${nextFilled}/${target.capacity}`,
        timestamp: action.timestamp,
      };

      return ok({
        ...state,
        seq: nextSeq,
        nonprofit: {
          ...state.nonprofit,
          activeVolunteers: state.nonprofit.activeVolunteers + 1,
          shifts: updatedShifts,
        },
        feed: prependFeed(state.feed, entry),
        lastDelta: {
          slot: 2,
          deltaText: '+1',
          seq: nextSeq,
        },
        lastTelemetry: buildTelemetry(nextSeq, action.timestamp, 'volunteer.shift.claimed', {
          shiftId: target.id,
          filled: nextFilled,
          capacity: target.capacity,
          lockMode: 'atomic-durable-object',
        }),
      });
    }

    case 'submit_care': {
      const noteRes = sanitizeFreeText(action.note ?? '', 80);
      if (!noteRes.ok) return noteRes;

      const topicLabel = CARE_LABELS[state.locale][action.topic];
      const detail =
        noteRes.value ||
        (isEs
          ? 'Agregado en vivo a la cola de seguimiento pastoral'
          : 'Added live to pastor & director care queue');

      const entry: DemoFeedEntry = {
        id: `feed-${nextSeq}`,
        icon: 'heart',
        title: topicLabel,
        detail,
        lang: action.guestLang,
        badge: action.guestLang.toUpperCase(),
        timestamp: action.timestamp,
      };

      return ok({
        ...state,
        seq: nextSeq,
        nonprofit: {
          ...state.nonprofit,
          careRequests: state.nonprofit.careRequests + 1,
        },
        feed: prependFeed(state.feed, entry),
        lastDelta: {
          slot: 3,
          deltaText: '+1',
          seq: nextSeq,
        },
        lastTelemetry: buildTelemetry(nextSeq, action.timestamp, 'community.care.logged', {
          topic: action.topic,
          preferredLang: action.guestLang,
          queueTotal: state.nonprofit.careRequests + 1,
        }),
      });
    }
  }
}

export function formatTimeLabel(date: Date, lang: DemoLang): string {
  return date.toLocaleTimeString(lang === 'es' ? 'es-MX' : 'en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });
}

export function createLocalDemoTransport(): DemoTransport {
  const listeners = new Set<(action: DemoAction) => void>();

  return {
    dispatch(action) {
      for (const listener of listeners) {
        listener(action);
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
