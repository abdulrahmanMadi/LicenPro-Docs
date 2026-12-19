/** The native SDK files served by this site (public/downloads/native/<version>/). One copy for the three languages. */

export const NATIVE_VERSION = '1.19.1';

export interface NativeDownload {
  /** Runtime identifier, as in the file and folder names. */
  rid: string;
  /** Platform name, kept in English in every language. */
  platform: string;
  bytes: number;
  sha256: string;
}

export const NATIVE_DOWNLOADS: readonly NativeDownload[] = [
  { rid: 'win-x64', platform: 'Windows x64', bytes: 8647380, sha256: '444147473ed340d4837586fdd1646ae5ac29d1d9b85a234be0a52f7cf6eb6486' },
  { rid: 'linux-x64', platform: 'Linux x64', bytes: 9496828, sha256: '65230d4f3aae31603c4d9aecba719b393a8a3d96f5a5efd6f0907327ce3ec7a3' },
  { rid: 'osx-arm64', platform: 'macOS Apple Silicon (arm64)', bytes: 9410123, sha256: '4d8ab6fb35e5b4b8550f24d8970e316b9e8d55625e258b04137d45c3071522a1' },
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
