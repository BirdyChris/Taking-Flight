import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const articles = JSON.parse(await readFile('src/lib/articles.json', 'utf8'));
const routes = ['advisory', 'ventures', 'insights', 'contact', ...articles.map(article => 'insights/' + article.slug)];
for (const route of routes) {
    const dir = join('dist', route);
    await mkdir(dir, { recursive: true });
    await copyFile('dist/index.html', join(dir, 'index.html'));
}
