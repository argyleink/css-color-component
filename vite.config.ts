import { defineConfig, build as viteBuild, type Plugin } from 'vite'
import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'
import dts from 'vite-plugin-dts'

const TERSER_OPTIONS = {
  compress: {
    drop_console: false,
    drop_debugger: true,
    pure_funcs: ['console.log'],
    passes: 2
  },
  mangle: {
    safari10: true
  }
}

/**
 * Library builds: inline `?worker&inline` workers as JS text instead of base64.
 *
 * Vite's inline worker embeds the worker as a base64 string and decodes it at
 * import time. Base64 hides the code from gzip/brotli (the area worker is
 * ~52 kB of JS: ~21 kB gzipped as text, ~30 kB as base64), and the decode
 * (atob + a per-byte Uint8Array.from callback) runs on every page that imports
 * the component, even if the picker never opens. Same worker code, same
 * Worker construction (blob URL, data: URL fallback); the blob is just made
 * on first use. Dev, docs and tests keep Vite's own handling.
 */
function inlineWorkerAsText(minifyWithTerser: boolean): Plugin {
  const PREFIX = '\0inline-worker-text:'
  return {
    name: 'inline-worker-as-text',
    apply: 'build',
    enforce: 'pre',
    async resolveId(source, importer) {
      if (!importer || !source.endsWith('?worker&inline')) return null
      const resolved = await this.resolve(source.slice(0, -'?worker&inline'.length), importer, { skipSelf: true })
      return resolved ? PREFIX + resolved.id : null
    },
    async load(id) {
      if (!id.startsWith(PREFIX)) return null
      const entry = id.slice(PREFIX.length)
      const out = await viteBuild({
        configFile: false,
        logLevel: 'warn',
        build: {
          write: false,
          target: 'es2019',
          minify: minifyWithTerser ? 'terser' : 'esbuild',
          terserOptions: minifyWithTerser ? { ...TERSER_OPTIONS, format: { comments: false } } : undefined,
          lib: { entry, formats: ['iife'], name: 'worker', fileName: () => 'worker.js' },
          rollupOptions: { output: { inlineDynamicImports: true } }
        }
      })
      const outputs = (Array.isArray(out) ? out : [out]) as Array<{ output: Array<{ type: string; code?: string }> }>
      const chunk = outputs[0]?.output.find((o) => o.type === 'chunk')
      if (!chunk?.code) this.error(`inline-worker-as-text: no output for ${entry}`)
      // rebuild in watch mode when the worker or anything it imports changes
      for (const file of (chunk as { moduleIds?: string[] }).moduleIds ?? []) if (!file.startsWith('\0')) this.addWatchFile(file)
      return `const code = ${JSON.stringify(chunk!.code)};
let blob;
export default function WorkerWrapper(options) {
  let objURL;
  try {
    if (blob === undefined) blob = typeof self !== "undefined" && self.Blob ? new Blob([code], { type: "text/javascript;charset=utf-8" }) : null;
    objURL = blob && (self.URL || self.webkitURL).createObjectURL(blob);
    if (!objURL) throw "";
    const worker = new Worker(objURL, { name: options && options.name });
    worker.addEventListener("error", () => {
      (self.URL || self.webkitURL).revokeObjectURL(objURL);
    });
    return worker;
  } catch (e) {
    return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(code), { name: options && options.name });
  } finally {
    objURL && (self.URL || self.webkitURL).revokeObjectURL(objURL);
  }
}
`
    }
  }
}

export default defineConfig(({ command, mode }) => {
  const isServe = command === 'serve'
  const isTest = mode === 'test' || process.env.VITEST
  const isProd = mode === 'production'

  return {
    root: isServe && !isTest ? 'docs' : '.',
    server: {
      open: true,
      fs: { allow: ['..'] }
    },
    plugins: isServe && !isTest ? [] : [
      // Pre-upgrade placeholder sheet (#12), shipped as-is next to the bundle
      {
        name: 'undefined-css',
        generateBundle() {
          this.emitFile({ type: 'asset', fileName: 'undefined.css', source: readFileSync(resolve(__dirname, 'src/undefined.css'), 'utf8') })
        }
      },
      inlineWorkerAsText(isProd),
      dts({
        include: ['src/**/*'],
        outDir: 'dist',
        insertTypesEntry: true,
        rollupTypes: true
      })
    ],
    build: isServe && !isTest ? undefined : {
      lib: {
        entry: resolve(__dirname, 'src/index.ts'),
        formats: isProd ? ['es', 'iife'] : ['es'],
        fileName: (format) => isProd && format === 'iife' ? 'color-input.min.js' : 'index.js',
        name: 'ColorInput'
      },
      outDir: 'dist',
      emptyOutDir: true,
      target: 'es2019',
      minify: isProd ? 'terser' : 'esbuild',
      sourcemap: isProd ? true : false,
      terserOptions: isProd ? {
        ...TERSER_OPTIONS,
        format: {
          comments: false,
          preamble: '/* color-input web component - https://github.com/pops/css-color-component */'
        }
      } : undefined,
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
          manualChunks: undefined
        }
      }
    },
    css: { postcss: resolve(__dirname, 'postcss.config.cjs') },
    test: {
      environment: 'jsdom',
      setupFiles: ['./tests/setup.ts'],
      globals: true
    }
  }
})
