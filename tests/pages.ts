import { globSync } from 'node:fs';

// Read from the build, so that a page without any link to it is checked too.
export const pages = globSync('**/*.html', { cwd: 'dist' }).map(
  (file) => '/' + file.replace(/(^|\/)index\.html$/, '$1'),
);
