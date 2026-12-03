<template>
  <div class="ellipsis-demo">
    <el-input
      v-model="inputTxt"
      type="textarea"
      resize="none"
      placeholder="请输入内容"
      label="待省略的文本"
      :rows="8"
    />
    <div class="settings">
      <div class="setting">
        <label for="ellipsis-rows">行数上限</label>
        <el-input-number id="ellipsis-rows" v-model="rows" :min="1" :precision="0" />
      </div>
      <div class="setting">
        <label for="ellipsis-position">省略位置</label>
        <el-select id="ellipsis-position" v-model="position">
          <el-option label="开始" value="start" />
          <el-option label="中间" value="middle" />
          <el-option label="结束" value="end" />
        </el-select>
      </div>
    </div>
    <div class="text">
      <div ref="previewBody" class="preview-body">
        <div class="preview-text"><span>{{ expanded ? inputTxt : result }}</span><button
          v-if="overflow"
          class="ellipsis-action"
          type="button"
          :aria-expanded="expanded"
          @click="expanded = !expanded"
        >{{ expanded ? '收起' : '展开' }}</button></div>
        <div ref="measure" class="preview-text preview-measure" aria-hidden="true"><span
          ref="measureText"
        ></span><button ref="measureAction" class="ellipsis-action" type="button" tabindex="-1">展开</button></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref, watch} from 'vue'

type Position = 'start' | 'middle' | 'end'

const inputTxt = ref('')
const rows = ref<number | undefined>(3)
const position = ref<Position>('end')
const result = ref('')
const expanded = ref(false)
const overflow = ref(false)
const previewBody = ref<HTMLDivElement>()
const measure = ref<HTMLDivElement>()
const measureText = ref<HTMLSpanElement>()
const measureAction = ref<HTMLButtonElement>()

// @demo-code textEllipsis 10 typescript 按省略位置生成实际要显示的文本
function truncate(characters: string[], kept: number, position: Position) {
  if (position === 'start') return '…' + characters.slice(characters.length - kept).join('')
  if (position === 'end') return characters.slice(0, kept).join('') + '…'

  const head = Math.ceil(kept / 2)
  const tail = kept - head
  return characters.slice(0, head).join('') + '…' + characters.slice(characters.length - tail).join('')
}
// @end-demo-code

// @demo-code textEllipsis 20 typescript 在同宽的测量层里计算行数，并计入展开按钮
function updatePreview() {
  const box = measure.value
  const textNode = measureText.value
  const action = measureAction.value
  if (!box || !textNode || !action || !box.clientWidth) return

  const text = inputTxt.value
  const maxHeight = Math.max(1, rows.value || 1) * parseFloat(getComputedStyle(box).lineHeight)
  const fits = (candidate: string) => {
    textNode.textContent = candidate
    return box.getBoundingClientRect().height <= maxHeight + 0.5
  }

  action.hidden = true
  overflow.value = !fits(text)
  if (!overflow.value) {
    result.value = text
    expanded.value = false
    return
  }

  action.hidden = false
  const characters = [...text]
  let low = 0
  let high = characters.length - 1
  while (low < high) {
    const mid = Math.ceil((low + high) / 2)
    if (fits(truncate(characters, mid, position.value))) low = mid
    else high = mid - 1
  }
  result.value = truncate(characters, low, position.value)
}
// @end-demo-code

watch([inputTxt, rows, position], updatePreview, {flush: 'post'})
let lastWidth = 0
const observer = new ResizeObserver(([entry]) => {
  const width = entry.contentRect.width
  if (width === lastWidth) return
  lastWidth = width
  updatePreview()
})
onMounted(() => {
  if (previewBody.value) observer.observe(previewBody.value)
})
onBeforeUnmount(() => observer.disconnect())
</script>

<style lang="less" scoped>
.ellipsis-demo {
  width: min(520px, 100%);
}
.settings {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}
.setting {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  label {
    flex: none;
  }
  .el-input-number {
    width: 110px;
    max-width: 100%;
  }
  .el-select {
    width: 100px;
    max-width: 100%;
  }
}
.text {
  margin-top: 14px;
  padding: 10px 12px;
  min-height: 40px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface-soft);
}
.preview-body {
  position: relative;
}
.preview-text {
  line-height: 21px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.preview-measure {
  position: absolute;
  inset: 0 0 auto;
  visibility: hidden;
  pointer-events: none;
}
.ellipsis-action {
  display: inline-block;
  margin-inline-start: .35em;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--accent-strong);
  font: inherit;
  white-space: nowrap;
  cursor: pointer;
  &[hidden] {
    display: none;
  }
}
@media (max-width: 480px) {
  .settings {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
    gap: 10px;
  }
  .setting {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
}
</style>
