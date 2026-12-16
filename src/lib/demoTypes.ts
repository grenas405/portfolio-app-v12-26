/**
 * Pure immutable domain types for the interactive OKC Trades & Nonprofit Live System Demo.
 */

export type DemoMode = 'trades' | 'nonprofit';
export type DemoLang = 'en' | 'es';

export type JobStatus = 'en_route' | 'on_site' | 'photos_synced' | 'completed';

export type OkcArea = 'Edmond' | 'South OKC' | 'Moore' | 'Norman' | 'Midtown OKC';
export type QuoteServiceKey = 'trim' | 'roof' | 'cabinets';
export type CareTopicKey = 'prayer' | 'pantry' | 'visit';

export type DemoFeedIcon = 'truck' | 'quote' | 'check' | 'users' | 'heart' | 'shield';

export interface JobChecklistItem {
  readonly id: string;
  readonly label: string;
  readonly done: boolean;
}

export interface TradesJob {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly customer: string;
  readonly area: OkcArea;
  readonly crew: string;
  readonly status: JobStatus;
  readonly lang: DemoLang;
  readonly checklist: readonly JobChecklistItem[];
}

export interface VolunteerShift {
  readonly id: string;
  readonly role: string;
  readonly area: string;
  readonly filled: number;
  readonly capacity: number;
  readonly bilingual: boolean;
}

export interface DemoFeedEntry {
  readonly id: string;
  readonly icon: DemoFeedIcon;
  readonly title: string;
  readonly detail: string;
  readonly lang: DemoLang;
  readonly badge?: string;
  readonly timestamp: string;
}

export interface EdgeTelemetryEvent {
  readonly eventId: string;
  readonly timestamp: string;
  readonly edgeNode: 'DFW';
  readonly storage: 'Cloudflare D1';
  readonly coordinator: 'Durable Object';
  readonly latencyMs: number;
  readonly actionType: string;
  readonly payload: Readonly<Record<string, string | number | boolean>>;
}

export interface DemoMetricDelta {
  readonly slot: 1 | 2 | 3;
  readonly deltaText: string;
  readonly seq: number;
}

export interface TradesDemoSlice {
  readonly activeJobs: number;
  readonly quotesValueUsd: number;
  readonly completedToday: number;
  readonly selectedJobId: string;
  readonly jobs: readonly TradesJob[];
}

export interface NonprofitDemoSlice {
  readonly checkedIn: number;
  readonly capacity: number;
  readonly activeVolunteers: number;
  readonly careRequests: number;
  readonly lastSecurityCode: string | null;
  readonly shifts: readonly VolunteerShift[];
}

export interface DemoState {
  readonly mode: DemoMode;
  readonly locale: DemoLang;
  readonly seq: number;
  readonly trades: TradesDemoSlice;
  readonly nonprofit: NonprofitDemoSlice;
  readonly feed: readonly DemoFeedEntry[];
  readonly lastDelta: DemoMetricDelta | null;
  readonly lastTelemetry: EdgeTelemetryEvent | null;
}

export type DemoAction =
  | { readonly type: 'select_job'; readonly jobId: string }
  | { readonly type: 'advance_job'; readonly jobId: string; readonly timestamp: string }
  | {
      readonly type: 'toggle_checklist';
      readonly jobId: string;
      readonly itemId: string;
      readonly timestamp: string;
    }
  | {
      readonly type: 'send_quote';
      readonly service: QuoteServiceKey;
      readonly area: OkcArea;
      readonly amountUsd: number;
      readonly customerLang: DemoLang;
      readonly customerName?: string;
      readonly timestamp: string;
    }
  | {
      readonly type: 'checkin_family';
      readonly guestName: string;
      readonly partySize: 1 | 2 | 4;
      readonly guestLang: DemoLang;
      readonly timestamp: string;
    }
  | {
      readonly type: 'claim_shift';
      readonly shiftId: string;
      readonly timestamp: string;
    }
  | {
      readonly type: 'submit_care';
      readonly topic: CareTopicKey;
      readonly guestLang: DemoLang;
      readonly note?: string;
      readonly timestamp: string;
    };

export type DemoRuleError =
  | { readonly kind: 'job_not_found' }
  | { readonly kind: 'job_already_completed' }
  | { readonly kind: 'invalid_amount' }
  | { readonly kind: 'text_too_long'; readonly max: number }
  | { readonly kind: 'shift_not_found' }
  | { readonly kind: 'shift_full'; readonly shiftRole: string }
  | { readonly kind: 'invalid_party_size' };

export interface DemoTransport {
  readonly dispatch: (action: DemoAction) => void;
  readonly subscribe: (listener: (action: DemoAction) => void) => () => void;
}
