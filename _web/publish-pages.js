import { cp, copyFile } from 'node:fs/promises';

// Keep source and Git history outside Vite's build directory.
for (const dir of ['assets', 'fonts']) {
  await cp('dist-pages/' + dir, '../' + dir, { recursive: true });
}
await copyFile('dist-pages/index.html', '../index.html');
