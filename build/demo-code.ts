import {readdirSync, readFileSync} from 'node:fs'
import path from 'node:path'
import type {Plugin} from 'vite'

const moduleId = 'virtual:demo-code'
const resolvedId = '\0' + moduleId
const startMarker = /^\s*(?:\/\/|<!--) @demo-code ([\w-]+) (\d+) ([\w-]+) (.+?)(?: -->)?\s*$/
const endMarker = /^\s*(?:\/\/|<!--) @end-demo-code(?: -->)?\s*$/
const sourceExtensions = new Set(['.vue', '.ts', '.js', '.html', '.less'])

type Snippet = {title: string; language: string; source: string; line: number; code: string; order: number}

function* sourceFiles(directory: string): Generator<string> {
  for (const entry of readdirSync(directory, {withFileTypes: true})) {
    const file = path.join(directory, entry.name)
    if (entry.isDirectory()) yield* sourceFiles(file)
    else if (entry.isFile() && sourceExtensions.has(path.extname(file))) yield file
  }
}

export function demoCode(): Plugin {
  let root: string
  const watched = new Set<string>()

  return {
    name: 'code-store-demo-code',
    configResolved(config) {
      root = config.root
    },
    resolveId(id) {
      if (id === moduleId) return resolvedId
    },
    load(id) {
      if (id !== resolvedId) return
      const snippets: Record<string, Snippet[]> = {}
      watched.clear()

      for (const directory of ['src', 'public']) {
        for (const file of sourceFiles(path.join(root, directory))) {
          const source = path.relative(root, file).split(path.sep).join('/')
          const lines = readFileSync(file, 'utf8').split(/\r?\n/)
          let region: {id: string; order: number; language: string; title: string; start: number} | undefined

          for (const [index, line] of lines.entries()) {
            const start = line.match(startMarker)
            if (start) {
              if (region) this.error(`${source}:${index + 1} 有嵌套的演示代码标记`)
              const [, id, order, language, title] = start
              region = {id, order: Number(order), language, title, start: index + 1}
              continue
            }
            if (!endMarker.test(line)) continue
            if (!region) this.error(`${source}:${index + 1} 的演示代码缺少开始标记`)
            const body = lines.slice(region.start, index)
            const indent = Math.min(...body.filter(line => line.trim()).map(line => line.match(/^\s*/)![0].length))
            const code = body.map(line => line.slice(indent)).join('\n').trimEnd()
            if (!code) this.error(`${source}:${region.start + 1} 的演示代码为空`)
            const group = (snippets[region.id] ??= [])
            if (group.some(snippet => snippet.order === region!.order)) {
              this.error(`${source}:${region.start + 1} 的演示代码顺序重复`)
            }

            group.push({
              title: region.title,
              language: region.language,
              source,
              line: region.start + 1,
              code,
              order: region.order
            })
            watched.add(file)
            this.addWatchFile(file)
            region = undefined
          }

          if (region) this.error(`${source}:${region.start} 的演示代码缺少结束标记`)
        }
      }

      const groups = Object.fromEntries(Object.entries(snippets).map(([id, group]) => [
        id, group.sort((a, b) => a.order - b.order).map(({order, ...snippet}) => snippet)
      ]))
      return `export default ${JSON.stringify(groups)};`
    },
    handleHotUpdate({file, modules, server}) {
      if (!watched.has(file)) return
      const module = server.moduleGraph.getModuleById(resolvedId)
      if (module) return [...modules, module]
    }
  }
}
