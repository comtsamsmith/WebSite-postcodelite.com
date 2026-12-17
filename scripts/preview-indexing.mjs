// Hostinger can serve .htm files directly, bypassing the preview server headers.
// Set POSTCODELITE_LIVE=yes and rebuild at cutover. Keep the SDK's original robots tags.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

if (process.env.POSTCODELITE_LIVE !== 'yes') {
  for (const file of await readdir('dist', { recursive: true })) {
    if (!/\.html?$/i.test(file)) continue;
    const path = join('dist', file);
    const html = await readFile(path, 'latin1');
    if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) continue;
    const updated = html.replace(/<head\b[^>]*>/i, '$&\n<meta name="robots" content="noindex, nofollow" />');
    if (updated === html) throw new Error('Missing head in ' + file);
    await writeFile(path, updated, 'latin1');
  }
}
