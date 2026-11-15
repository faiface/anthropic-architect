import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import rehypeShiki from '@shikijs/rehype'

// Code-fence meta like ```python title="agent.py" becomes a title bar on the code block.
function parseMeta(meta: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const m of meta.matchAll(/(\w+)="([^"]*)"/g)) out[m[1]] = m[2]
  return out
}

const shikiOptions = {
  themes: { light: 'github-light', dark: 'github-dark-dimmed' },
  defaultColor: false as const,
  lazy: true,
  fallbackLanguage: 'text',
  parseMetaString: parseMeta,
  transformers: [
    {
      name: 'title-meta',
      pre(this: any, node: any) {
        const meta = this.options.meta ?? {}
        if (meta.title) node.properties['data-title'] = meta.title
        node.properties['data-lang'] = this.options.lang
      },
    },
  ],
}

export default defineConfig(({ command, isPreview }) => ({
  // GitHub Pages serves the site from /anthropic-architect/. Dev stays at /.
  base: command === 'build' || isPreview ? '/anthropic-architect/' : '/',
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypeShiki, shikiOptions]],
        providerImportSource: '@mdx-js/react',
      }),
    },
    react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
  ],
}))
