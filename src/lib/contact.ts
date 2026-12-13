import type { Locale } from '../i18n/index.ts';
import { err, ok, type Result } from './result.ts';

export const ALLOWED_PROJECT_TYPES = new Set([
  'website',
  'api-webapp',
  'android',
  'nonprofit',
  'unsure',
] as const);

export type ProjectTypeValue =
  | 'website'
  | 'api-webapp'
  | 'android'
  | 'nonprofit'
  | 'unsure';

export interface RawContactInput {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly business: string;
  readonly projectType: string;
  readonly message: string;
  readonly website: string;
  readonly lang: Locale;
}

export interface ContactPayload {
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly business: string;
  readonly projectType: ProjectTypeValue;
  readonly message: string;
  readonly website: string;
  readonly lang: Locale;
}

export type ContactFieldName = 'name' | 'email' | 'phone' | 'business' | 'message';

export type ContactValidationError = {
  readonly kind: 'validation';
  readonly invalidFields: readonly ContactFieldName[];
};

export type ContactSubmitError =
  | ContactValidationError
  | { readonly kind: 'endpoint_unavailable' }
  | { readonly kind: 'server_rejected'; readonly status: number }
  | { readonly kind: 'network_failure' };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUBMIT_TIMEOUT_MS = 10_000;

export function normalizeProjectType(raw: string): ProjectTypeValue {
  const candidate = raw.trim() as ProjectTypeValue;
  return ALLOWED_PROJECT_TYPES.has(candidate) ? candidate : 'unsure';
}

export function validateContactInput(
  input: RawContactInput,
): Result<ContactPayload, ContactValidationError> {
  const name = input.name.trim();
  const email = input.email.trim();
  const phone = input.phone.trim();
  const business = input.business.trim();
  const message = input.message.trim();
  const website = input.website.trim();

  const invalidFields: ContactFieldName[] = [];

  if (name.length < 2 || name.length > 100) {
    invalidFields.push('name');
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    invalidFields.push('email');
  }
  if (phone.length > 30) {
    invalidFields.push('phone');
  }
  if (business.length > 120) {
    invalidFields.push('business');
  }
  if (message.length < 10 || message.length > 2000) {
    invalidFields.push('message');
  }

  if (invalidFields.length > 0) {
    return err({ kind: 'validation', invalidFields });
  }

  return ok({
    name,
    email,
    phone,
    business,
    projectType: normalizeProjectType(input.projectType),
    message,
    website,
    lang: input.lang,
  });
}

export async function submitContactPayload(
  payload: ContactPayload,
  endpoint = '/api/contact',
): Promise<Result<{ readonly accepted: true }, ContactSubmitError>> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      credentials: 'same-origin',
    });

    if (response.status === 404 || response.status === 405) {
      return err({ kind: 'endpoint_unavailable' });
    }

    if (!response.ok) {
      return err({ kind: 'server_rejected', status: response.status });
    }

    return ok({ accepted: true });
  } catch {
    return err({ kind: 'network_failure' });
  } finally {
    window.clearTimeout(timer);
  }
}
