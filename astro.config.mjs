import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const env = { ...loadEnv('production', process.cwd(), ''), ...process.env };
const site = env.SITE_URL || 'https://example.com';

if (!env.SITE_URL) console.warn('\n[!] Chưa đặt SITE_URL: sitemap, RSS và link chia sẻ đang dùng https://example.com\n');
if (!env.PUBLIC_CONTACT_ENDPOINT) console.warn('[!] Chưa đặt PUBLIC_CONTACT_ENDPOINT: biểu mẫu liên hệ chưa gửi được tin\n');

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap()],
});
