import { Component, computed, effect, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { MermaidChartComponent } from '../../components/mermaid-chart/mermaid-chart.component';
import type { AppLocale } from '../../core/i18n/locale.types';
import { TranslateService } from '../../core/i18n/translate.service';
import { getQuickStartParts } from '../../docs/content/static-pages.registry';
import { responsiveHtml } from '../../docs/content/responsive-html';

/** Labels of the diagram in each language: your app, license file, server check, activation, session. */
const LABELS: Record<AppLocale, readonly string[]> = {
  en: ['Your app with the SDK', 'Checks the license file with your public key', 'Asks the server: is the license still valid?', 'Activation: this computer uses the license', 'Session: the app is open now'],
  ar: ['تطبيقك مع الـ SDK', 'يفحص ملف الترخيص بالمفتاح العام', 'يسأل الخادم: هل الترخيص ما زال صالحاً؟', 'التفعيل: هذا الجهاز يستخدم الترخيص', 'الجلسة: التطبيق مفتوح الآن'],
  fr: ['Votre app avec le SDK', 'Vérifie le fichier de licence avec votre clé publique', 'Demande au serveur : la licence est-elle toujours valide ?', 'Activation : cet ordinateur utilise la licence', "Session : l'app est ouverte en ce moment"],
};

@Component({
  selector: 'app-quick-start',
  standalone: true,
  imports: [MermaidChartComponent],
  template: `
    <div class="help-page" (click)="onClick($event)">
      <div [innerHTML]="beforeSafe()"></div>
      <app-mermaid-chart chartId="activation-vs-session" [definition]="activationSessionDef()" />
      <div [innerHTML]="afterSafe()"></div>
    </div>
  `,
})
export class QuickStartComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly i18n = inject(TranslateService);
  private readonly router = inject(Router);

  readonly beforeSafe = signal<SafeHtml>('');
  readonly afterSafe = signal<SafeHtml>('');

  readonly activationSessionDef = computed(() => {
    const [app, file, server, activation, session] = LABELS[this.i18n.locale()];
    return `flowchart TB
    SDK["${app}"]
    SDK --> O["${file}"]
    SDK --> V["${server}"]
    SDK --> A["${activation}"]
    SDK --> S["${session}"]`;
  });

  constructor() {
    effect(() => {
      void this.i18n.tick();
      const parts = getQuickStartParts(this.i18n.locale());
      this.beforeSafe.set(this.sanitizer.bypassSecurityTrustHtml(responsiveHtml(parts.beforeMermaid)));
      this.afterSafe.set(this.sanitizer.bypassSecurityTrustHtml(responsiveHtml(parts.afterMermaid)));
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
