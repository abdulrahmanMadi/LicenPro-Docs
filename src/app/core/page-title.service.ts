import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { TranslateService } from './i18n/translate.service';

/**
 * Keeps the tab title and the canonical address right while the reader moves between pages in the browser. The first
 * page of a visit has both in its HTML already (scripts/seo-postbuild.mjs).
 */
@Injectable({ providedIn: 'root' })
export class PageTitleService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly router = inject(Router);
  private readonly i18n = inject(TranslateService);

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.schedule());
    effect(() => {
      void this.i18n.tick();
      this.schedule();
    });
  }

  /** The new page's heading is on screen one task after the navigation ends. */
  private schedule(): void {
    setTimeout(() => {
      const heading = this.document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim();
      const path = this.router.url.split(/[?#]/)[0];
      if (heading && path !== '/') this.title.setTitle(`${heading} | LicenPro Docs`);
      if (path === '/') this.title.setTitle('LicenPro Docs: Software Licensing Guides and API');
      this.document.head.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://docs.licenpro.tech${path}`);
    });
  }
}
