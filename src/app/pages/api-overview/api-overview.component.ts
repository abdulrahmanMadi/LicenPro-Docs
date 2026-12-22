import { Component, computed, effect, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { MermaidChartComponent } from '../../components/mermaid-chart/mermaid-chart.component';
import type { AppLocale } from '../../core/i18n/locale.types';
import { TranslateService } from '../../core/i18n/translate.service';
import { getApiOverviewParts } from '../../docs/content/static-pages.registry';
import { responsiveHtml } from '../../docs/content/responsive-html';

const LABELS: Record<AppLocale, Record<string, string>> = {
  en: { vendor: 'You', dash: 'LicenPro dashboard', api: 'LicenPro API', customer: 'Your customer', app: 'Your app with the SDK', signIn: 'sign-in token', key: 'API key', answer: 'signed answers and files',
        create: 'Create the license', sign: 'LicenPro signs the license file', send: 'Send the file and the key to the customer', check: 'The app checks the license', changed: 'Changed or revoked?', next: 'changed: the app gets it at its next online check', revoked: 'revoked', stop: 'The next online check is refused' },
  ar: { vendor: 'أنت', dash: 'لوحة تحكم LicenPro', api: 'LicenPro API', customer: 'عميلك', app: 'تطبيقك مع الـ SDK', signIn: 'رمز تسجيل الدخول', key: 'مفتاح API', answer: 'ردود وملفات موقّعة',
        create: 'أنشئ الترخيص', sign: 'يوقّع LicenPro ملف الترخيص', send: 'أرسل الملف والمفتاح إلى العميل', check: 'يفحص التطبيق الترخيص', changed: 'تغيّر أو أُلغي؟', next: 'تغيّر: يصل إلى التطبيق عند الفحص التالي عبر الإنترنت', revoked: 'أُلغي', stop: 'يُرفض الفحص التالي عبر الإنترنت' },
  fr: { vendor: 'Vous', dash: 'Tableau de bord LicenPro', api: 'API LicenPro', customer: 'Votre client', app: 'Votre app avec le SDK', signIn: 'jeton de connexion', key: 'clé API', answer: 'réponses et fichiers signés',
        create: 'Créer la licence', sign: 'LicenPro signe le fichier de licence', send: 'Envoyer le fichier et la clé au client', check: "L'app vérifie la licence", changed: 'Modifiée ou révoquée ?', next: "modifiée : l'app la reçoit à sa prochaine vérification en ligne", revoked: 'révoquée', stop: 'La prochaine vérification en ligne est refusée' },
};

@Component({
  selector: 'app-api-overview',
  standalone: true,
  imports: [MermaidChartComponent],
  template: `
    <div class="help-page" (click)="onClick($event)">
      <div [innerHTML]="beforeSafe()"></div>
      <app-mermaid-chart chartId="system-context" [definition]="systemContextDef()" />
      <div [innerHTML]="midSafe()"></div>
      <app-mermaid-chart chartId="license-lifecycle" [definition]="licenseLifecycleDef()" />
      <div [innerHTML]="afterSafe()"></div>
    </div>
  `,
})
export class ApiOverviewComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly i18n = inject(TranslateService);
  private readonly router = inject(Router);

  readonly beforeSafe = signal<SafeHtml>('');
  readonly midSafe = signal<SafeHtml>('');
  readonly afterSafe = signal<SafeHtml>('');

  private readonly labels = computed(() => LABELS[this.i18n.locale()]);

  readonly systemContextDef = computed(() => {
    const t = this.labels();
    return `flowchart LR
    subgraph vendor ["${t['vendor']}"]
      Dash["${t['dash']}"]
    end
    API["${t['api']}"]
    subgraph customer ["${t['customer']}"]
      SDK["${t['app']}"]
    end
    Dash -->|"${t['signIn']}"| API
    SDK -->|"${t['key']}"| API
    API -->|"${t['answer']}"| SDK`;
  });

  readonly licenseLifecycleDef = computed(() => {
    const t = this.labels();
    return `flowchart TB
    A["${t['create']}"] --> B["${t['sign']}"]
    B --> C["${t['send']}"]
    C --> D["${t['check']}"]
    D --> E{"${t['changed']}"}
    E -->|"${t['next']}"| D
    E -->|"${t['revoked']}"| F["${t['stop']}"]`;
  });

  constructor() {
    effect(() => {
      void this.i18n.tick();
      const parts = getApiOverviewParts(this.i18n.locale());
      this.beforeSafe.set(this.sanitizer.bypassSecurityTrustHtml(responsiveHtml(parts.beforeSystemChart)));
      this.midSafe.set(this.sanitizer.bypassSecurityTrustHtml(responsiveHtml(parts.betweenCharts)));
      this.afterSafe.set(this.sanitizer.bypassSecurityTrustHtml(responsiveHtml(parts.afterLifecycleChart)));
    });
  }

  onClick(event: MouseEvent): void {
    const el = (event.target as HTMLElement | null)?.closest?.('a');
    if (!el) return;
    const href = el.getAttribute('href');
    if (!href || href.startsWith('//') || href.startsWith('http')) return;
    if (href.startsWith('/assets/') || href.startsWith('/downloads/')) return; // files, not pages
    if (!href.startsWith('/')) return;
    event.preventDefault();
    void this.router.navigateByUrl(href);
  }
}
