import { handleContact } from './contact.js';
import siteHtml from '../index.html';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return new Response(JSON.stringify({ success: false, error: 'method_not_allowed' }), {
          status: 405,
          headers: { 'Content-Type': 'application/json', Allow: 'POST' },
        });
      }
      return handleContact(request, env);
    }

    if (url.pathname === '/') {
      return new Response(siteHtml, {
        headers: { 'Content-Type': 'text/html; charset=UTF-8' },
      });
    }

    if (env && env.ASSETS) {
      try {
        return await env.ASSETS.fetch(request);
      } catch (e) {
        // fall through
      }
    }

    return new Response('Not Found', { status: 404 });
  },
};
