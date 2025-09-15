/* eslint-disable no-console */
import * as esbuild from 'esbuild';
import process from 'node:process';

const BUILD_DIRECTORY = 'dist';
const PRODUCTION = process.env.NODE_ENV === 'production';
const ENTRY_POINTS = ['src/index.ts'];
const LIVE_RELOAD = !PRODUCTION;
const SERVE_PORT = 3000;

const context = await esbuild.context({
  bundle: true,
  entryPoints: ENTRY_POINTS,
  outdir: BUILD_DIRECTORY,
  minify: PRODUCTION,
  sourcemap: !PRODUCTION,
  target: PRODUCTION ? 'es2019' : 'esnext',
  inject: LIVE_RELOAD ? ['./bin/live-reload.js'] : undefined,
});

if (PRODUCTION) {
  await context.rebuild();
  context.dispose();
} else {
  await context.watch();
  const { port, host } = await context.serve({
    servedir: BUILD_DIRECTORY, // must contain an index.html
    port: SERVE_PORT,
    host: 'localhost',
  });

  const origin = `http://${host}:${port}`;
  console.log('⚡ Serving at:', origin);
  console.log(
    '📁 Built files:',
    ENTRY_POINTS.map((p) => `${origin}/${p.replace('src/', '').replace('.ts', '.js')}`),
  );
}
