export interface ChangelogEntry {
  version: string;
  date: string;
  type: 'major' | 'minor' | 'patch';
  highlights: string[];
  changes: {
    category: 'added' | 'improved' | 'fixed' | 'security' | 'deprecated';
    items: string[];
  }[];
}

/** Shown under the docs menu. Change it with each new changelog entry. */
export const LATEST_VERSION = '2.11.0';

export type ChangelogCategory = ChangelogEntry['changes'][number]['category'];
