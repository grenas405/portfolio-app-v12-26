import test from 'node:test';
import assert from 'node:assert/strict';

import {
  normalizeProjectType,
  validateContactInput,
} from '../src/lib/contact.ts';
import {
  createInitialDemoState,
  createLocalDemoTransport,
  getJobProgressPercent,
  getNextJobStatus,
  reduceDemoState,
  sanitizeFreeText,
} from '../src/lib/demoState.ts';
import { assertSafeHref } from '../src/lib/safeUrl.ts';
import { alternateLocalePath, localizedPath } from '../src/i18n/index.ts';

test('assertSafeHref allows safe protocols and rejects javascript/data URIs', () => {
  assert.equal(assertSafeHref('https://jimmyscarpentry.com'), 'https://jimmyscarpentry.com/');
  assert.equal(assertSafeHref('sms:+14059847036'), 'sms:+14059847036');
  assert.equal(
    assertSafeHref('mailto:domingueztechsolutions@gmail.com'),
    'mailto:domingueztechsolutions@gmail.com',
  );
  assert.equal(assertSafeHref('/es/terms/'), '/es/terms/');
  assert.equal(assertSafeHref('#contact'), '#contact');

  assert.throws(() => assertSafeHref('javascript:alert(1)'));
  assert.throws(() => assertSafeHref('data:text/html,<h1>xss</h1>'));
  assert.throws(() => assertSafeHref('not a url'));
});

test('validateContactInput returns ok for valid trimmed payload and err with explicit fields for invalid input', () => {
  const valid = validateContactInput({
    name: '  Jimmy  ',
    email: 'jimmy@example.com',
    phone: '405-555-1212',
    business: 'OKC Carpentry',
    projectType: 'api-webapp',
    message: 'Need a bilingual estimate dashboard.',
    website: '',
    lang: 'en',
  });

  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.value.name, 'Jimmy');
    assert.equal(valid.value.projectType, 'api-webapp');
  }

  const invalid = validateContactInput({
    name: 'A',
    email: 'bad-email',
    phone: '',
    business: '',
    projectType: 'evil-injected-value',
    message: 'short',
    website: '',
    lang: 'es',
  });

  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.deepEqual(invalid.error.invalidFields, ['name', 'email', 'message']);
  }

  assert.equal(normalizeProjectType('unknown-type'), 'unsure');
  assert.equal(normalizeProjectType('android'), 'android');
});

test('trades demo reducer advances job statuses, enforces completion guard, and updates KPIs', () => {
  let state = createInitialDemoState('trades', 'en');
  assert.equal(state.trades.activeJobs, 3);
  assert.equal(state.trades.completedToday, 2);
  assert.equal(getNextJobStatus('en_route'), 'on_site');
  assert.equal(getNextJobStatus('completed'), null);
  assert.equal(getJobProgressPercent('completed'), 100);

  // Advance #1044 from photos_synced -> completed
  const doneRes = reduceDemoState(state, {
    type: 'advance_job',
    jobId: 'job-1044',
    timestamp: '10:05:00 AM',
  });
  assert.equal(doneRes.ok, true);
  if (doneRes.ok) {
    state = doneRes.value;
    assert.equal(state.trades.activeJobs, 2);
    assert.equal(state.trades.completedToday, 3);
    assert.equal(state.lastTelemetry?.actionType, 'job.status.updated');
  }

  // Advancing an already-completed job returns an explicit rule error
  const dupRes = reduceDemoState(state, {
    type: 'advance_job',
    jobId: 'job-1044',
    timestamp: '10:05:10 AM',
  });
  assert.equal(dupRes.ok, false);
  if (!dupRes.ok) {
    assert.equal(dupRes.error.kind, 'job_already_completed');
  }
});

test('trades send_quote validates amount bounds and sanitizes optional customer name', () => {
  const initial = createInitialDemoState('trades', 'en');

  const okRes = reduceDemoState(initial, {
    type: 'send_quote',
    service: 'trim',
    area: 'Edmond',
    amountUsd: 1450,
    customerLang: 'es',
    customerName: '  Maria\u0007 Lopez  ',
    timestamp: '10:12:00 AM',
  });
  assert.equal(okRes.ok, true);
  if (okRes.ok) {
    assert.equal(okRes.value.trades.quotesValueUsd, 3250 + 1450);
    assert.equal(okRes.value.feed[0]?.detail.includes('Maria Lopez'), true);
    assert.equal(okRes.value.lastDelta?.deltaText, '+$1,450');
  }

  const badAmount = reduceDemoState(initial, {
    type: 'send_quote',
    service: 'roof',
    area: 'Moore',
    amountUsd: -50,
    customerLang: 'en',
    timestamp: '10:12:05 AM',
  });
  assert.equal(badAmount.ok, false);
  if (!badAmount.ok) {
    assert.equal(badAmount.error.kind, 'invalid_amount');
  }

  const tooLong = sanitizeFreeText('x'.repeat(60), 40);
  assert.equal(tooLong.ok, false);
});

test('nonprofit demo reducer checks in families and locks full volunteer shifts atomically', () => {
  let state = createInitialDemoState('nonprofit', 'en');
  assert.equal(state.nonprofit.checkedIn, 48);

  const checkin = reduceDemoState(state, {
    type: 'checkin_family',
    guestName: 'Garcia Family',
    partySize: 4,
    guestLang: 'es',
    timestamp: '9:15:00 AM',
  });
  assert.equal(checkin.ok, true);
  if (checkin.ok) {
    state = checkin.value;
    assert.equal(state.nonprofit.checkedIn, 52);
    assert.match(state.nonprofit.lastSecurityCode ?? '', /^OKC-\d+$/);
  }

  // Welcome Desk starts at 2/3 -> claiming succeeds (3/3)
  const claimOk = reduceDemoState(state, {
    type: 'claim_shift',
    shiftId: 'shift-welcome',
    timestamp: '9:16:00 AM',
  });
  assert.equal(claimOk.ok, true);
  if (claimOk.ok) {
    state = claimOk.value;
    assert.equal(state.nonprofit.activeVolunteers, 10);
  }

  // Claiming Welcome Desk again fails explicitly with shift_full (no double-booking)
  const claimFull = reduceDemoState(state, {
    type: 'claim_shift',
    shiftId: 'shift-welcome',
    timestamp: '9:16:15 AM',
  });
  assert.equal(claimFull.ok, false);
  if (!claimFull.ok) {
    assert.equal(claimFull.error.kind, 'shift_full');
  }
});

test('local demo transport dispatches and unsubscribes cleanly', () => {
  const transport = createLocalDemoTransport();
  const seen: string[] = [];
  const unsubscribe = transport.subscribe((action) => seen.push(action.type));

  transport.dispatch({ type: 'select_job', jobId: 'job-1042' });
  unsubscribe();
  transport.dispatch({ type: 'select_job', jobId: 'job-1043' });

  assert.deepEqual(seen, ['select_job']);
});

test('i18n path helpers preserve routes between EN and ES', () => {
  assert.equal(localizedPath('/', 'en'), '/');
  assert.equal(localizedPath('/', 'es'), '/es/');
  assert.equal(localizedPath('/terms/', 'es'), '/es/terms/');
  assert.equal(alternateLocalePath('/', 'es'), '/es/');
  assert.equal(alternateLocalePath('/es/', 'en'), '/');
  assert.equal(alternateLocalePath('/es/privacy/', 'en'), '/privacy/');
  assert.equal(alternateLocalePath('/privacy/', 'es'), '/es/privacy/');
});
