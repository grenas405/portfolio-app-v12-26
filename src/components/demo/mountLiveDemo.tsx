import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import type { DemoLang } from '@lib/demoTypes';
import type { Copy } from '@i18n/en';
import LiveDemoIsland from './LiveDemoIsland';

export function mountLiveDemo(
  container: HTMLElement,
  locale: DemoLang,
  copy: Copy['demo'],
): void {
  createRoot(container).render(createElement(LiveDemoIsland, { locale, copy }));
}
