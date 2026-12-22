'use strict';

// IndexNow requires a publicly readable ownership key. Its value stays in
// Vercel's production environment, outside the source repository.
module.exports = function indexNowKey(request, response) {
  response.setHeader('Content-Type', 'text/plain; charset=utf-8');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Robots-Tag', 'noindex');

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.setHeader('Allow', 'GET, HEAD');
    response.setHeader('Cache-Control', 'no-store');
    response.statusCode = 405;
    return response.end('Method not allowed\n');
  }

  const key = process.env.YOURPOD_INDEXNOW_KEY;
  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    response.setHeader('Cache-Control', 'no-store');
    response.statusCode = 503;
    return response.end(request.method === 'HEAD' ? undefined : 'Unavailable\n');
  }

  response.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  response.statusCode = 200;
  return response.end(request.method === 'HEAD' ? undefined : key);
};
