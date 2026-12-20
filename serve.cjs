const { createServer } = require('node:http');
const { createReadStream } = require('node:fs');
const { stat } = require('node:fs/promises');
const { extname, join } = require('node:path');
const { spawn } = require('node:child_process');
const { pipeline } = require('node:stream');

const host = '127.0.0.1';
const sitePort = 4173;
const editorPort = 4174;
const siteURL = `http://${host}:${sitePort}/`;
const legalRoutes = new Set(['terms', 'privacy', 'cookies', 'refunds', 'license', 'acceptable-use']);
const types = {
  '.css': 'text/css; charset=utf-8', '.glb': 'model/gltf-binary', '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4', '.png': 'image/png', '.svg': 'image/svg+xml', '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8', '.wasm': 'application/wasm', '.webm': 'video/webm',
  '.webmanifest': 'application/manifest+json', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

function json(response, status, value) {
  response.writeHead(status, { 'Content-Type': types['.json'], 'Cache-Control': 'no-store' });
  response.end(JSON.stringify(value));
}

function getFile(kind, pathname) {
  const route = pathname.replace(/\/$/, '') || '/';
  if (kind === 'site') {
    if (route === '/' || route === '/index.html') return join(__dirname, 'index.html');
    const match = /^\/legal\/([a-z-]+)(?:\/index\.html)?$/.exec(route);
    if (match && legalRoutes.has(match[1])) return join(__dirname, 'legal', match[1], 'index.html');
  } else if (['/', '/index.html', '/connect', '/auth/done'].includes(route) || /^\/render\/[\w-]+$/.test(route)) {
    return join(__dirname, 'editor', 'index.html');
  }

  // Keep the build's root URLs available for its workers and route payloads.
  const assetPrefix = `/assets/${kind}/`;
  const relative = pathname.startsWith(assetPrefix) ? pathname.slice(assetPrefix.length) : pathname.slice(1);
  if (!relative || !Object.hasOwn(types, extname(relative))) return null;
  return join(__dirname, 'assets', kind, relative);
}

function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2]) || size === 0) return null;
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
  return start < size && start <= end ? { start, end } : null;
}

async function respond(kind, request, response) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, siteURL).pathname);
  } catch {
    return json(response, 400, { message: 'Invalid path.' });
  }
  if (!/^\/[a-zA-Z0-9_./@-]*$/.test(pathname) || pathname.split('/').some(part => part === '..' || part === '.')) {
    return json(response, 400, { message: 'Invalid path.' });
  }
  if (kind === 'editor' && pathname.startsWith('/api/')) {
    if (pathname === '/api/v1/me' && request.method === 'GET') return json(response, 401, { message: 'Guest session.' });
    if (pathname === '/api/v1/plans' && ['GET', 'HEAD'].includes(request.method)) {
      pathname = '/assets/editor/api/v1/plans.json';
    } else {
      return json(response, 503, { message: 'This service requires the live Premotio app.' });
    }
  }
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.setHeader('Allow', 'GET, HEAD');
    return json(response, 405, { message: 'Method not allowed.' });
  }
  if (pathname === '/__premotio_offline__') return json(response, 200, { offline: true, kind });
  const file = getFile(kind, pathname);
  const info = file && await stat(file).catch(error => {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return null;
    throw error;
  });
  if (!info?.isFile()) return json(response, 404, { message: 'Page or asset not found.' });

  const extension = extname(file);
  const headers = {
    'Accept-Ranges': 'bytes', 'Content-Type': types[extension], 'X-Content-Type-Options': 'nosniff',
    'Cache-Control': extension === '.html' ? 'no-cache' : 'public, max-age=3600',
  };
  if (extension === '.html') {
    headers['Content-Security-Policy'] = [
      `connect-src 'self' blob: data: http://${host}:${editorPort}`,
      `frame-src 'self' http://${host}:${editorPort}`,
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:",
      "style-src 'self' 'unsafe-inline'",
      "font-src 'self' data: blob:",
      "img-src 'self' data: blob:",
      "media-src 'self' data: blob:",
      "worker-src 'self' blob:",
      "form-action 'self'",
      "object-src 'none'",
    ].join('; ');
  }
  const requestedRange = request.headers.range;
  const range = requestedRange && byteRange(requestedRange, info.size);
  if (requestedRange && !range) {
    response.writeHead(416, { 'Content-Range': `bytes */${info.size}` });
    return response.end();
  }
  if (range) headers['Content-Range'] = `bytes ${range.start}-${range.end}/${info.size}`;
  headers['Content-Length'] = range ? range.end - range.start + 1 : info.size;
  response.writeHead(range ? 206 : 200, headers);
  if (request.method === 'HEAD') return response.end();
  pipeline(createReadStream(file, range || {}), response, error => {
    if (error && !response.destroyed) response.destroy(error);
  });
}

function listen(kind, port) {
  return new Promise((resolve, reject) => {
    const server = createServer((request, response) => {
      respond(kind, request, response).catch(error => {
        console.error(error.message);
        if (response.headersSent) response.destroy();
        else json(response, 500, { message: 'Unable to read the local copy.' });
      });
    });
    server.once('error', reject);
    server.listen(port, host, () => resolve(server));
  });
}

function openBrowser() {
  const browser = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', siteURL], { detached: true, stdio: 'ignore', windowsHide: true });
  browser.on('error', () => console.log(`Open ${siteURL} in your browser.`));
  browser.unref();
}

async function main() {
  const shouldOpen = process.argv.includes('--open');
  let site;
  try {
    site = await listen('site', sitePort);
    await listen('editor', editorPort);
  } catch (error) {
    site?.close();
    if (error.code === 'EADDRINUSE') {
      const existing = await Promise.all([sitePort, editorPort].map(async port => {
        const status = await fetch(`http://${host}:${port}/__premotio_offline__`, { signal: AbortSignal.timeout(1000) });
        return status.json();
      })).catch(() => []);
      if (existing[0]?.kind === 'site' && existing[1]?.kind === 'editor') {
        if (shouldOpen) openBrowser();
        return;
      }
      throw new Error(`Ports ${sitePort} and ${editorPort} must be available to launch Premotio.`);
    }
    throw error;
  }
  console.log(`Premotio offline: ${siteURL}`);
  console.log(`Guest editor: http://${host}:${editorPort}/`);
  console.log('Keep this window open while using the site. Press Ctrl+C to stop.');
  if (shouldOpen) openBrowser();
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
