/** The native SDK files served by this site (public/downloads/native/<version>/). One copy for the three languages. */

export const NATIVE_VERSION = '1.20.1';

export interface NativeDownload {
  /** Runtime identifier, as in the file and folder names. */
  rid: string;
  /** Platform name, kept in English in every language. */
  platform: string;
  bytes: number;
  sha256: string;
}

export const NATIVE_DOWNLOADS: readonly NativeDownload[] = [
  { rid: 'win-x64', platform: 'Windows x64', bytes: 8660814, sha256: '83e5707de6523b6924657f74188c1cf312ac9f4ba6c5e4859782112f7152a239' },
  { rid: 'linux-x64', platform: 'Linux x64', bytes: 9510546, sha256: '5d4838edfc8848f27535bbe4f4557d14d0e17c87171b851d1be152649b51992a' },
  { rid: 'osx-arm64', platform: 'macOS Apple Silicon (arm64)', bytes: 9422887, sha256: 'a35586b252abe73ccdbad378f4e48557edf53a9fad479c38878c9f0603e6ad1a' },
];

const fileName = (d: NativeDownload) => `licenpro-native-${NATIVE_VERSION}-${d.rid}.zip`;

/** The table of the Downloads page; only the column titles are translated. */
export const nativeDownloadsTable = (h: { platform: string; file: string; size: string; sha: string }) => `
  <table class="doc-table">
    <thead><tr><th>${h.platform}</th><th>${h.file}</th><th>${h.size}</th><th>${h.sha}</th></tr></thead>
    <tbody>
${NATIVE_DOWNLOADS.map(
  (d) => `      <tr><td>${d.platform}</td><td><a class="doc-inline-link" href="/downloads/native/${NATIVE_VERSION}/${fileName(d)}" download>${fileName(d)}</a></td><td>${(d.bytes / 1048576).toFixed(1)} MB</td><td><code style="word-break: break-all;">${d.sha256}</code></td></tr>`
).join('\n')}
    </tbody>
  </table>`;
