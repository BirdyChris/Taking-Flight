import { copyFile, mkdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import guide from '../artifacts/taking-flight/public/little-bird/guide.mjs';

const here = fileURLToPath(new URL('./', import.meta.url));
const source = fileURLToPath(new URL('../artifacts/taking-flight/public/little-bird/', import.meta.url));
const output = join(here, 'dist');
await mkdir(output, { recursive: true });
for (const name of ['embed.js', 'hoots.png', 'index.html', 'intake.css', 'intake.js']) {
  await copyFile(join(source, name), join(output, name));
}
await copyFile(join(here, 'network.webp'), join(output, 'network.webp'));
const deliveryEnabled = process.env.CONTEXT === 'production';
await writeFile(join(output, 'guide.mjs'), 'export default ' + JSON.stringify({ ...guide, deliveryEnabled }, null, 2) + ';\n');
const packet = JSON.parse(await readFile(join(source, 'agent-questions.json'), 'utf8'));
packet.questions = Object.fromEntries(guide.fields.map(f => [f.key, f.prompt]));
packet.answers = Object.fromEntries(guide.fields.map(f => [f.key, '']));
await writeFile(join(output, 'agent-questions.json'), JSON.stringify(packet, null, 2) + '\n');
await writeFile(join(output, '_headers'), [
  '/*',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  X-Content-Type-Options: nosniff',
  '  X-Robots-Tag: noindex, nofollow',
  '/guide.mjs',
  '  Content-Type: text/javascript; charset=utf-8',
  '  Cache-Control: public, max-age=0, must-revalidate',
  '/embed.js',
  '  Cache-Control: public, max-age=0, must-revalidate',
  '/agent-questions.json',
  '  Access-Control-Allow-Origin: *',
  '',
].join('\n'));
console.log('Little Bird ready. Delivery mode: ' + (deliveryEnabled ? 'Taking Flight enquiry form' : 'rehearsal'));
