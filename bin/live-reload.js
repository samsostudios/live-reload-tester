// This file is injected into every entry in dev.
if (typeof EventSource !== 'undefined') {
  try {
    const sse = new EventSource('/esbuild');
    sse.addEventListener('change', () => location.reload());
  } catch (e) {
    console.warn('[live-reload] EventSource failed:', e);
  }
}
