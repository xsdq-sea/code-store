<template>
  <div class="image-conversion">
    <img ref="image" src="@/assets/logo.png" alt="待转换的示例图片" width="156" height="64" />
    <div class="demo-actions">
      <el-button type="primary" :loading="isEncoding" @click="toBase64">转 Base64</el-button>
      <el-button type="primary" :disabled="!base64 || isEncoding" @click="toBlob">Base64 转 Blob</el-button>
    </div>

    <p v-if="errorMessage" class="conversion-error" role="alert">{{ errorMessage }}</p>

    <section v-if="base64" class="conversion-result" aria-label="Base64 结果">
      <h2>Base64 结果</h2>
      <pre tabindex="0" aria-label="Base64 数据"><code v-text="base64"></code></pre>
    </section>

    <section v-if="blobResult" class="conversion-result" aria-label="Blob 结果">
      <h2>Blob 结果</h2>
      <p>{{ blobResult.type }} · {{ blobResult.size }} 字节</p>
      <img :src="blobResult.url" alt="Blob 图片预览" width="156" height="64" />
    </section>
  </div>
</template>

<script setup lang="ts">
import {onBeforeUnmount, ref} from 'vue'

const image = ref<HTMLImageElement | null>(null)
const base64 = ref('')
const blobResult = ref<{url: string; type: string; size: number} | null>(null)
const isEncoding = ref(false)
const errorMessage = ref('')

// @demo-code img2blob 10 typescript 将图片转换为 Base64 数据
async function encodeImage(image: HTMLImageElement) {
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight

  const context = canvas.getContext('2d')
  if (!context) throw new Error('无法创建 Canvas 绘图环境')
  context.drawImage(image, 0, 0)
  return canvas.toDataURL('image/png')
}
// @end-demo-code

// @demo-code img2blob 20 typescript 将 Base64 解码为 Blob
function decodeBase64(dataUrl: string) {
  const [header, data] = dataUrl.split(',')
  const type = /^data:([^;]+);base64$/.exec(header)?.[1]
  if (!type || !data) throw new Error('Base64 图片数据无效')

  const bytes = Uint8Array.from(atob(data), character => character.charCodeAt(0))
  return new Blob([bytes], {type})
}
// @end-demo-code

function clearBlobPreview() {
  if (!blobResult.value) return
  URL.revokeObjectURL(blobResult.value.url)
  blobResult.value = null
}

async function toBase64() {
  if (!image.value || isEncoding.value) return
  isEncoding.value = true
  errorMessage.value = ''
  try {
    const result = await encodeImage(image.value)
    clearBlobPreview()
    base64.value = result
  } catch {
    errorMessage.value = '图片转 Base64 失败，请刷新页面后重试。'
  } finally {
    isEncoding.value = false
  }
}

function toBlob() {
  errorMessage.value = ''
  try {
    const blob = decodeBase64(base64.value)
    const url = URL.createObjectURL(blob)
    clearBlobPreview()
    blobResult.value = {url, type: blob.type, size: blob.size}
  } catch {
    errorMessage.value = '转换 Blob 失败，请重新生成 Base64 后再试。'
  }
}

onBeforeUnmount(clearBlobPreview)
</script>

<style scoped>
.image-conversion {
  display: grid;
  gap: 16px;
  min-width: 0;
}
.image-conversion img {
  display: block;
  height: auto;
}
.conversion-error {
  margin: 0;
  color: var(--el-color-danger, #c24146);
}
.conversion-result {
  min-width: 0;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface-soft);
}
.conversion-result h2 {
  margin: 0 0 8px;
  font-size: 15px;
}
.conversion-result p {
  margin: 0 0 10px;
  color: var(--muted);
}
.conversion-result pre {
  max-height: 180px;
  margin: 0;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.conversion-result code {
  font: 12px/1.65 'IBM Plex Mono', ui-monospace, monospace;
}
</style>
