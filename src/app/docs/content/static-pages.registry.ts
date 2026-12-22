import type { AppLocale } from '../../core/i18n/locale.types';
import { pickByLocale } from './locale-pick';

import { HTML as FIRST_ORGANIZATION_EN } from './static-pages/en/first-organization';
import { HTML as FIRST_PRODUCT_EN } from './static-pages/en/first-product';
import { HTML as FIRST_LICENSE_EN } from './static-pages/en/first-license';
import { HTML as RSA_KEYS_EN } from './static-pages/en/rsa-keys';
import { HTML as CREDIT_BASED_EN } from './static-pages/en/credit-based-license';
import { HTML as USAGE_BASED_EN } from './static-pages/en/usage-based-license';
import { HTML as SESSIONS_EN } from './static-pages/en/sessions-activations';
import { HTML as WEBHOOKS_EN } from './static-pages/en/webhooks';
import { HTML as CODE_SIGNING_EN } from './static-pages/en/code-signing';
import { HTML as SDK_DOTNET_EN } from './static-pages/en/sdk-dotnet';
import { HTML as SDK_WINFORMS_EN } from './static-pages/en/sdk-winforms';
import { HTML as SDK_WPF_EN } from './static-pages/en/sdk-wpf';
import { HTML as SDK_VBNET_EN } from './static-pages/en/sdk-vbnet';
import { HTML as SDK_PYTHON_EN } from './static-pages/en/sdk-python';
import { HTML as SDK_JAVA_EN } from './static-pages/en/sdk-java';
import { HTML as SDK_DOWNLOADS_EN } from './static-pages/en/sdk-downloads';
import { HTML as SDK_AUTO_UPDATES_EN } from './static-pages/en/sdk-auto-updates';
import { HTML as SDK_AUTO_UPDATES_AR } from './static-pages/ar/sdk-auto-updates';
import { HTML as SDK_AUTO_UPDATES_FR } from './static-pages/fr/sdk-auto-updates';
import { HTML as SDK_MOVE_LICENSE_EN } from './static-pages/en/sdk-move-license';
import { HTML as SDK_MOVE_LICENSE_AR } from './static-pages/ar/sdk-move-license';
import { HTML as SDK_MOVE_LICENSE_FR } from './static-pages/fr/sdk-move-license';
import { HTML as SDK_USAGE_COUNTER_EN } from './static-pages/en/sdk-usage-counter';
import { HTML as SDK_USAGE_COUNTER_AR } from './static-pages/ar/sdk-usage-counter';
import { HTML as SDK_USAGE_COUNTER_FR } from './static-pages/fr/sdk-usage-counter';
import { HTML as QUICK_START_BEFORE_EN } from './static-pages/en/quick-start-before';
import { HTML as QUICK_START_AFTER_EN } from './static-pages/en/quick-start-after';
import { HTML as API_OVERVIEW_BEFORE_EN } from './static-pages/en/api-overview-before';
import { HTML as API_OVERVIEW_MID_EN } from './static-pages/en/api-overview-mid';
import { HTML as API_OVERVIEW_AFTER_EN } from './static-pages/en/api-overview-after';


import { HTML as FIRST_ORGANIZATION_AR } from './static-pages/ar/first-organization';
import { HTML as FIRST_PRODUCT_AR } from './static-pages/ar/first-product';
import { HTML as FIRST_LICENSE_AR } from './static-pages/ar/first-license';
import { HTML as RSA_KEYS_AR } from './static-pages/ar/rsa-keys';
import { HTML as CREDIT_BASED_AR } from './static-pages/ar/credit-based-license';
import { HTML as USAGE_BASED_AR } from './static-pages/ar/usage-based-license';
import { HTML as SESSIONS_AR } from './static-pages/ar/sessions-activations';
import { HTML as WEBHOOKS_AR } from './static-pages/ar/webhooks';
import { HTML as CODE_SIGNING_AR } from './static-pages/ar/code-signing';
import { HTML as SDK_DOTNET_AR } from './static-pages/ar/sdk-dotnet';
import { HTML as SDK_WINFORMS_AR } from './static-pages/ar/sdk-winforms';
import { HTML as SDK_WPF_AR } from './static-pages/ar/sdk-wpf';
import { HTML as SDK_VBNET_AR } from './static-pages/ar/sdk-vbnet';
import { HTML as SDK_PYTHON_AR } from './static-pages/ar/sdk-python';
import { HTML as SDK_JAVA_AR } from './static-pages/ar/sdk-java';
import { HTML as SDK_DOWNLOADS_AR } from './static-pages/ar/sdk-downloads';
import { HTML as QUICK_START_BEFORE_AR } from './static-pages/ar/quick-start-before';
import { HTML as QUICK_START_AFTER_AR } from './static-pages/ar/quick-start-after';
import { HTML as API_OVERVIEW_BEFORE_AR } from './static-pages/ar/api-overview-before';
import { HTML as API_OVERVIEW_MID_AR } from './static-pages/ar/api-overview-mid';
import { HTML as API_OVERVIEW_AFTER_AR } from './static-pages/ar/api-overview-after';

import { HTML as FIRST_ORGANIZATION_FR } from './static-pages/fr/first-organization';
import { HTML as FIRST_PRODUCT_FR } from './static-pages/fr/first-product';
import { HTML as FIRST_LICENSE_FR } from './static-pages/fr/first-license';
import { HTML as RSA_KEYS_FR } from './static-pages/fr/rsa-keys';
import { HTML as CREDIT_BASED_FR } from './static-pages/fr/credit-based-license';
import { HTML as USAGE_BASED_FR } from './static-pages/fr/usage-based-license';
import { HTML as SESSIONS_FR } from './static-pages/fr/sessions-activations';
import { HTML as WEBHOOKS_FR } from './static-pages/fr/webhooks';
import { HTML as CODE_SIGNING_FR } from './static-pages/fr/code-signing';
import { HTML as SDK_DOTNET_FR } from './static-pages/fr/sdk-dotnet';
import { HTML as SDK_WINFORMS_FR } from './static-pages/fr/sdk-winforms';
import { HTML as SDK_WPF_FR } from './static-pages/fr/sdk-wpf';
import { HTML as SDK_VBNET_FR } from './static-pages/fr/sdk-vbnet';
import { HTML as SDK_PYTHON_FR } from './static-pages/fr/sdk-python';
import { HTML as SDK_JAVA_FR } from './static-pages/fr/sdk-java';
import { HTML as SDK_DOWNLOADS_FR } from './static-pages/fr/sdk-downloads';
import { HTML as QUICK_START_BEFORE_FR } from './static-pages/fr/quick-start-before';
import { HTML as QUICK_START_AFTER_FR } from './static-pages/fr/quick-start-after';
import { HTML as API_OVERVIEW_BEFORE_FR } from './static-pages/fr/api-overview-before';
import { HTML as API_OVERVIEW_MID_FR } from './static-pages/fr/api-overview-mid';
import { HTML as API_OVERVIEW_AFTER_FR } from './static-pages/fr/api-overview-after';


import * as EX_EN from './static-pages/en/license-examples';
import * as LP_EN from './static-pages/en/license-pages';
import * as LP_AR from './static-pages/ar/license-pages';
import * as LP_FR from './static-pages/fr/license-pages';
import * as EX_AR from './static-pages/ar/license-examples';
import * as EX_FR from './static-pages/fr/license-examples';

export interface QuickStartParts {
  beforeMermaid: string;
  afterMermaid: string;
}

export interface ApiOverviewParts {
  beforeSystemChart: string;
  betweenCharts: string;
  afterLifecycleChart: string;
}

/**
 * Adds a BillCraft Desktop worked example to a page: before its closing "See also" links when it has them,
 * otherwise before its last section heading.
 */
function withExample(page: string, example: string): string {
  const marker = page.lastIndexOf('<section class="next-steps-section"');
  const at = marker >= 0 ? marker : page.lastIndexOf('<h2');
  return at >= 0 ? `${page.slice(0, at)}${example}\n\n  ${page.slice(at)}` : page + example;
}

type PageMap = Partial<Record<AppLocale, string>> & { en: string };

const STATIC_PAGES: Record<string, PageMap> = {
  'first-organization': { en: FIRST_ORGANIZATION_EN, ar: FIRST_ORGANIZATION_AR, fr: FIRST_ORGANIZATION_FR },
  'first-product': { en: FIRST_PRODUCT_EN, ar: FIRST_PRODUCT_AR, fr: FIRST_PRODUCT_FR },
  'first-license': {
    en: withExample(FIRST_LICENSE_EN, EX_EN.EX_FIRST_LICENSE),
    ar: withExample(FIRST_LICENSE_AR, EX_AR.EX_FIRST_LICENSE),
    fr: withExample(FIRST_LICENSE_FR, EX_FR.EX_FIRST_LICENSE),
  },
  'rsa-keys': { en: RSA_KEYS_EN, ar: RSA_KEYS_AR, fr: RSA_KEYS_FR },
  'perpetual-license': { en: LP_EN.PERPETUAL, ar: LP_AR.PERPETUAL, fr: LP_FR.PERPETUAL },
  'trial-license': { en: LP_EN.TRIAL, ar: LP_AR.TRIAL, fr: LP_FR.TRIAL },
  'subscription-license': { en: LP_EN.SUBSCRIPTION, ar: LP_AR.SUBSCRIPTION, fr: LP_FR.SUBSCRIPTION },
  'floating-license': { en: LP_EN.FLOATING, ar: LP_AR.FLOATING, fr: LP_FR.FLOATING },
  'concurrent-license': { en: LP_EN.CONCURRENT, ar: LP_AR.CONCURRENT, fr: LP_FR.CONCURRENT },
  'node-locked-license': { en: LP_EN.NODE_LOCKED, ar: LP_AR.NODE_LOCKED, fr: LP_FR.NODE_LOCKED },
  'credit-based-license': { en: CREDIT_BASED_EN, ar: CREDIT_BASED_AR, fr: CREDIT_BASED_FR },
  'usage-based-license': { en: USAGE_BASED_EN, ar: USAGE_BASED_AR, fr: USAGE_BASED_FR },
  'sessions-activations': { en: SESSIONS_EN, ar: SESSIONS_AR, fr: SESSIONS_FR },
  webhooks: { en: WEBHOOKS_EN, ar: WEBHOOKS_AR, fr: WEBHOOKS_FR },
  'code-signing': { en: CODE_SIGNING_EN, ar: CODE_SIGNING_AR, fr: CODE_SIGNING_FR },
  'sdk-dotnet': { en: SDK_DOTNET_EN, ar: SDK_DOTNET_AR, fr: SDK_DOTNET_FR },
  'sdk-winforms': { en: SDK_WINFORMS_EN, ar: SDK_WINFORMS_AR, fr: SDK_WINFORMS_FR },
  'sdk-wpf': { en: SDK_WPF_EN, ar: SDK_WPF_AR, fr: SDK_WPF_FR },
  'sdk-vbnet': { en: SDK_VBNET_EN, ar: SDK_VBNET_AR, fr: SDK_VBNET_FR },
  'sdk-python': { en: SDK_PYTHON_EN, ar: SDK_PYTHON_AR, fr: SDK_PYTHON_FR },
  'sdk-java': { en: SDK_JAVA_EN, ar: SDK_JAVA_AR, fr: SDK_JAVA_FR },
  'sdk-downloads': { en: SDK_DOWNLOADS_EN, ar: SDK_DOWNLOADS_AR, fr: SDK_DOWNLOADS_FR },
  'sdk-auto-updates': { en: SDK_AUTO_UPDATES_EN, ar: SDK_AUTO_UPDATES_AR, fr: SDK_AUTO_UPDATES_FR },
  'sdk-move-license': { en: SDK_MOVE_LICENSE_EN, ar: SDK_MOVE_LICENSE_AR, fr: SDK_MOVE_LICENSE_FR },
  'sdk-usage-counter': { en: SDK_USAGE_COUNTER_EN, ar: SDK_USAGE_COUNTER_AR, fr: SDK_USAGE_COUNTER_FR },
};

const QUICK_START_PARTS: Record<AppLocale, QuickStartParts> = {
  en: { beforeMermaid: QUICK_START_BEFORE_EN, afterMermaid: QUICK_START_AFTER_EN },
  ar: { beforeMermaid: QUICK_START_BEFORE_AR, afterMermaid: QUICK_START_AFTER_AR },
  fr: { beforeMermaid: QUICK_START_BEFORE_FR, afterMermaid: QUICK_START_AFTER_FR },
};

const API_OVERVIEW_PARTS: Record<AppLocale, ApiOverviewParts> = {
  en: {
    beforeSystemChart: API_OVERVIEW_BEFORE_EN,
    betweenCharts: API_OVERVIEW_MID_EN,
    afterLifecycleChart: API_OVERVIEW_AFTER_EN,
  },
  ar: {
    beforeSystemChart: API_OVERVIEW_BEFORE_AR,
    betweenCharts: API_OVERVIEW_MID_AR,
    afterLifecycleChart: API_OVERVIEW_AFTER_AR,
  },
  fr: {
    beforeSystemChart: API_OVERVIEW_BEFORE_FR,
    betweenCharts: API_OVERVIEW_MID_FR,
    afterLifecycleChart: API_OVERVIEW_AFTER_FR,
  },
};

export function getStaticPageHtml(pageId: string, locale: AppLocale): string {
  const page = STATIC_PAGES[pageId];
  if (!page) {
    return '<header class="help-page-header"><h1>Page not found</h1></header>';
  }
  return pickByLocale(page, locale);
}

export function getQuickStartParts(locale: AppLocale): QuickStartParts {
  return QUICK_START_PARTS[locale] ?? QUICK_START_PARTS.en;
}

export function getApiOverviewParts(locale: AppLocale): ApiOverviewParts {
  return API_OVERVIEW_PARTS[locale] ?? API_OVERVIEW_PARTS.en;
}
