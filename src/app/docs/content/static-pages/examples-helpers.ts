/** Shared markup for the "Worked examples" pages (BillCraft Desktop walkthroughs), in every locale. */

/** A screenshot from `src/assets/docs/` that opens full size in the lightbox. */
export function fig(file: string, alt: string, caption: string): string {
  return `<figure class="doc-figure doc-figure-card">
    <button type="button" class="doc-figure-view-link" data-doc-image-lightbox="/assets/docs/${file}" data-doc-image-alt="${alt}" aria-label="${alt}">
      <img src="assets/docs/${file}" alt="${alt}" loading="lazy" decoding="async" />
    </button>
    <figcaption class="doc-figure-caption">${caption}</figcaption>
  </figure>`;
}

export type StatusTone = 'ok' | 'warn' | 'bad';

/** The status label exactly as the app shows it (always left-to-right, also on Arabic pages). */
export function status(label: string, tone: StatusTone): string {
  return `<span class="app-status app-status--${tone}">${label}</span>`;
}

/** The app's detail sentence, quoted as it appears under the status (kept in English: it is the app's text). */
export function said(text: string): string {
  return `<q dir="ltr">${text}</q>`;
}
