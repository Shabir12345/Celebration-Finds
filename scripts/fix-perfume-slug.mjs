import { createClient } from '@sanity/client';
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const env = {};
try {
  for (const l of readFileSync(resolve(__dirname, '../.env'), 'utf8').split('\n')) {
    const eq = l.indexOf('=');
    if (eq > 0) env[l.slice(0, eq).trim()] = l.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
  }
} catch {}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'vae4tg27',
  dataset: 'production',
  token: env.SANITY_API_WRITE_TOKEN,
  apiVersion: '2024-03-24',
  useCdn: false,
});

const result = await client
  .patch('uB4BkPHgRKv6499NRNoTAl')
  .set({ slug: { _type: 'slug', current: 'bespoke-fragrance-favor' } })
  .commit();

console.log('Slug updated to:', result.slug.current);
