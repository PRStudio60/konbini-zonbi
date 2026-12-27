// 公開用のファイルをdistに作る。Xのリンク画像は絶対URLが必要なので、Vercelが教えてくれる公開先のアドレスを付ける
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (host) {
  const html = readFileSync('dist/index.html', 'utf8')
    .replace('property="og:url" content="/"', `property="og:url" content="https://${host}/"`)
    .replace('property="og:image" content="/og.jpg"', `property="og:image" content="https://${host}/og.jpg"`);
  writeFileSync('dist/index.html', html);
}
