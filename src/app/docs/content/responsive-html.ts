/** Names longer than this do not fit on one line of a phone. */
const LONG_NAME = 16;

/** Adds phone-only break points between the parts of long names. `<wbr>` adds no character when the text is copied. */
function breakLongNames(html: string): string {
  return html
    .replace(/,(?=["\w])/g, ',<wbr class="wbr-phone">')
    .replace(/[\w.\\(%]+/g, (name) =>
      name.length <= LONG_NAME ? name : name.replace(/([.\\(])(?=\w)|([a-z0-9])(?=[A-Z])/g, '$&<wbr class="wbr-phone">')
    );
}

/** Inline code: may wrap after a slash. A table scrolls, so its names stay whole. */
function codeBreaks(text: string, inTable: boolean): string {
  return (inTable ? text : breakLongNames(text)).replace(/(?<=[\w}])\/(?=[\w{])/g, '/<wbr>');
}

/** Plain text (changelog entries) as HTML whose long names and paths can wrap on a phone. */
export function breakableText(text: string): string {
  const html = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return breakLongNames(html).replace(/(?<=[\w}])\/(?=[\w{])/g, '/<wbr class="wbr-phone">');
}

/**
 * Prepares a page's HTML for narrow screens, in one place instead of in every page and language:
 * - each table gets its own horizontal scroll box, so a wide table scrolls instead of being cut off;
 * - inline code may wrap after a slash, and on phones also between the parts of a long name
 *   (`LicenseClientOptions.` / `PublicKey`), so it never breaks in the middle of a word.
 * Code blocks (`<pre>`) are left as they are.
 */
export function responsiveHtml(html: string): string {
  let inTable = false;
  return html.replace(
    /<pre\b[\s\S]*?<\/pre>|<table\b|<\/table>|(<code\b[^>]*>)([^<]*)<\/code>/g,
    (whole: string, open?: string, text?: string) => {
      if (whole === '<table') {
        inTable = true;
        return '<div class="doc-table-scroll"><table';
      }
      if (whole === '</table>') {
        inTable = false;
        return '</table></div>';
      }
      return open === undefined || text === undefined ? whole : `${open}${codeBreaks(text, inTable)}</code>`;
    }
  );
}
