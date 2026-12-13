import test from 'node:test';
import assert from 'node:assert/strict';

import {
  normalizeProjectType,
  validateContactInput,
} from '../src/lib/contact.ts';
import {
  applyDemoEvent,
  createInitialDemoState,
  createLocalDemoTransport,
} from '../src/lib/demoState.ts';
import { assertSafeHref } from '../src/lib/safeUrl.ts';
import { alternateLocalePath, localizedPath } from '../src/i18n/index.ts';

test('assertSafeHref allows safe protocols and rejects javascript/data URIs', () => {
  assert.equal(assertSafeHref('https://jimmyscarpentry.com'), 'https://jimmyscarpentry.com/');
  assert.equal(assertSafeHref('sms:+14059847036'), 'sms:+14059847036');
  assert.equal(assertSafeHref('mailto:domingueztechsolutions@gmail.com'), 'mailto:domingueztechsolutions@gmail.com');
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

test('demoState reducer updates trades and nonprofit metrics immutably and caps feed length', () => {
  let state = createInitialDemoState('trades');
  assert.deepEqual(state.metrics, { metric1: 4, metric2: 7, metric3: 2 });

  state = applyDemoEvent(state, {
    actionId: 'quote',
    label: 'Send Quote',
    detail: 'Saved to D1',
    timestamp: '10:00:01 AM',
  });
  assert.equal(state.metrics.metric2, 8);
  assert.equal(state.feed.length, 1);

  state = applyDemoEvent(state, {
    actionId: 'complete',
    label: 'Complete',
    detail: 'Synced',
    timestamp: '10:00:02 AM',
  });
  assert.equal(state.metrics.metric1, 3);
  assert.equal(state.metrics.metric3, 3);

  let npState = createInitialDemoState('nonprofit');
  npState = applyDemoEvent(npState, {
    actionId: 'checkin',
    label: 'Family +3',
    detail: 'Welcome desk',
    timestamp: '9:00:00 AM',
  });
  assert.equal(npState.metrics.metric1, 45);
});

test('local demo transport dispatches and unsubscribes cleanly', () => {
  const transport = createLocalDemoTransport();
  const seen: string[] = [];
  const unsubscribe = transport.subscribe((event) => seen.push(event.actionId));

  transport.dispatch({ actionId: 'arrive', label: 'A', detail: 'D', timestamp: '1:00' });
  unsubscribe();
  transport.dispatch({ actionId: 'quote', label: 'Q', detail: 'D', timestamp: '1:01' });

  assert.deepEqual(seen, ['arrive']);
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
