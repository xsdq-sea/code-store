<template>
  <!-- @demo-code inputAutoSize 10 vue 用同宽的隐藏文本撑开输入框 -->
  <div class="input-auto-size">
    <div class="input">
      <div class="sizer" aria-hidden="true" v-text="value + '\u200B'"></div>
      <textarea :value="value" rows="1" aria-label="自适应高度输入框" @input="updateValue"></textarea>
    </div>
    <div class="copy">{{ value }}</div>
  </div>
  <!-- @end-demo-code -->
</template>
<script setup lang="ts">
import {ref} from 'vue'

// @demo-code inputAutoSize 20 typescript 输入时同步测量用的文本
const value = ref('')
function updateValue(event: Event) {
  value.value = (event.currentTarget as HTMLTextAreaElement).value
}
// @end-demo-code
</script>
<style lang="less" scoped>
.input {
  width: min(440px, 100%);
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--surface-soft);
  &:focus-within { border-color: var(--accent); }

  // @demo-code inputAutoSize 30 less 让测量层和输入框共享尺寸及换行规则
  display: grid;
  grid-template-columns: minmax(0, 1fr);

  .sizer, textarea {
    grid-area: 1 / 1;
    width: 100%;
    min-width: 0;
    min-height: 18px;
    margin: 0;
    padding: 0;
    border: 0;
    font: inherit;
    font-size: 14px;
    line-height: 18px;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }
  .sizer {
    visibility: hidden;
    // 为 textarea 内部文本布局的像素取整留出余量。
    padding-bottom: 2px;
  }
  textarea {
    height: 100%;
    resize: none;
    background-color: transparent;
    outline: none;
    overflow: hidden;
  }
  // @end-demo-code
}

.copy {
  margin-top: 4px;
  width: min(440px, 100%);
  line-height: 18px;
  font-size: 14px;
  padding: 0;
  word-break: break-word;
  white-space: pre-wrap;
}
</style>
