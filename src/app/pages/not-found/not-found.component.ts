import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

/** Any address no page has. The build also writes it as 404.html, which the host sends with the status 404. */
@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, TranslatePipe],
  template: `
    <div class="help-page">
      <header class="help-page-header">
        <h1>{{ 'docs.page.notFoundTitle' | t }}</h1>
        <p class="lead">{{ 'docs.page.notFoundLead' | t }}</p>
      </header>
      <p><a class="doc-inline-link" routerLink="/">{{ 'docs.page.returnHome' | t }}</a></p>
    </div>
  `,
})
export class NotFoundComponent {}
