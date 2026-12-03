<template>
  <details v-if="items.length" class="demo-code">
    <summary>核心代码</summary>
    <div class="code-toolbar">
      <button type="button" class="code-copy" @click="copyCode">
        {{ copyStatus === 'copied' ? '已复制' : '复制代码' }}
      </button>
    </div>
    <pre tabindex="0" aria-label="带注释的核心代码"><code><template
      v-for="item in annotatedItems"
      :key="item.source + ':' + item.line"
    ><span class="code-comment" v-text="item.comment"></span><span v-text="item.body"></span></template></code></pre>
    <div class="code-footer">
      <div class="code-source-links">
        <a v-for="link in sourceLinks" :key="link.url" :href="link.url" target="_blank" rel="noopener noreferrer">
          {{ sourceLinks.length === 1 ? '查看完整源码' : link.name }}
        </a>
      </div>
      <span role="status">{{ copyStatus === 'failed' ? '复制失败，可选中代码手动复制' : copyStatus === 'copied' ? '代码已复制' : '' }}</span>
    </div>
  </details>
</template>

<script setup lang="ts">
import {computed, ref, watch} from 'vue'
import type {DemoCodeSnippet} from 'virtual:demo-code'

const props = defineProps<{items: DemoCodeSnippet[]}>()
const copyStatus = ref<'idle' | 'copied' | 'failed'>('idle')
const annotatedItems = computed(() => props.items.map((item, index) => {
  const markup = item.language === 'vue' || item.language === 'html'
  const comment = markup ? `<!-- ${item.title} -->` : `// ${item.title}`
  const separator = index < props.items.length - 1 ? '\n\n' : ''
  return {...item, comment: comment + '\n', body: item.code + separator}
}))
const sourceLinks = computed(() => {
  const files = new Map<string, number>()
  for (const {source, line} of props.items) {
    if (!files.has(source)) files.set(source, line)
  }
  return Array.from(files, ([source, line]) => ({
    name: source.split('/').pop(),
    url: `https://github.com/xsdq-sea/code-store/blob/main/${source}#L${line}`
  }))
})

watch(() => props.items, () => (copyStatus.value = 'idle'))

async function copyCode() {
  const items = annotatedItems.value
  const text = items.map(({comment, body}) => comment + body).join('')
  try {
    await navigator.clipboard.writeText(text)
    if (annotatedItems.value === items) copyStatus.value = 'copied'
  } catch {
    if (annotatedItems.value === items) copyStatus.value = 'failed'
  }
}
</script>

<style scoped>
.demo-code {
  min-width: 0;
  margin-top: 18px;
  overflow: hidden;
  border: 1px solid var(--line, #e3e5ef);
  border-radius: var(--radius, 14px);
  color: var(--ink, #181a31);
  background: var(--surface, #fff);
}
summary {
  padding: 13px 16px;
  font-size: 14px;
  font-weight: 650;
  cursor: pointer;
}
summary::marker { color: var(--accent, #5943c9); }
summary:focus-visible { outline-offset: -3px; }
.code-toolbar, .code-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px 12px;
  flex-wrap: wrap;
  padding: 10px 16px;
  color: var(--muted, #5d6179);
  font-size: 13px;
}
.code-toolbar {
  justify-content: flex-end;
  border-top: 1px solid var(--line, #e3e5ef);
}
.code-copy {
  min-height: 34px;
  max-width: 100%;
  padding: 4px 8px;
  border: 1px solid var(--line, #e3e5ef);
  border-radius: 7px;
  color: var(--accent-strong, #4832ad);
  background: var(--surface, #fff);
  font: inherit;
  cursor: pointer;
}
.code-copy:hover { background: var(--accent-soft, #eeebff); }
pre {
  margin: 0;
  padding: 15px 16px;
  overflow-x: auto;
  background: #211c36;
  color: #f3efff;
  tab-size: 2;
}
pre:focus-visible { outline-offset: -3px; }
code { font: 13px/1.65 'IBM Plex Mono', ui-monospace, monospace; }
.code-comment { color: #bbb0d7; }
.code-source-links { display: flex; flex-wrap: wrap; gap: 6px 14px; }
.code-footer a { color: var(--accent-strong, #4832ad); }
</style>
