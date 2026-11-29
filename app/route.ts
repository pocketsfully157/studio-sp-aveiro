// A página inicial é HTML estático (public/index.html), construído com o kit de design em public/assets.
import html from '../public/index.html?raw';

export function GET() {
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
