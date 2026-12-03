<template>
  <div class="demo-actions">
    <el-input v-model="content" aria-label="消息内容" placeholder="输入消息"></el-input>
    <el-button type="primary" @click="send">发送</el-button>
  </div>
</template>
<script setup>
// @demo-code sharedWorker 10 javascript 建立共享端口并收发消息
const worker = new SharedWorker(`${import.meta.env.BASE_URL}sharedWorker.js?v=1`)
worker.port.postMessage({type: 'id', value: 'sharedWorker'})

worker.port.onmessage = event => {
  console.log('收到消息:' + event.data)
}

const content = ref('')
const send = () => {
  if (!content.value) return
  worker.port.postMessage(content.value)
  content.value = ''
}
// @end-demo-code

onBeforeUnmount(() => {
  worker.port.postMessage({type: 'remove'})
})
</script>
