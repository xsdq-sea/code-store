<template>
  <div>
    <div class="demo-actions">
      <el-input v-model="url" aria-label="SSE 地址"></el-input>
      <el-button type="primary" @click="connect">连接</el-button>
      <el-button @click="close">断开</el-button>
    </div>
    <ul class="demo-log" ref="list" role="log">
      <li v-if="!dataList.length">连接后在这里查看服务端消息。</li>
      <li v-for="(item, index) in dataList" :key="index">{{ item }}</li>
    </ul>
  </div>
</template>
<script setup>
import {useTemplateRef} from 'vue'

const url = ref(import.meta.env.DEV ? 'http://localhost:3010/sse' : `${location.origin}/sse`)
const dataList = reactive([])
const list = useTemplateRef('list')
let eventSource = null

// @demo-code eventSource 10 javascript 连接 SSE 并监听消息
const connect = () => {
  close()
  eventSource = new EventSource(url.value)

  eventSource.onopen = () => {
    console.log('open')
  }

  // 监听默认事件
  // eventSource.addEventListener('message', addMessage)
  eventSource.onmessage = addMessage

  // 监听自定义事件(名称由服务端定义)
  eventSource.addEventListener('clientCount', addMessage)

  eventSource.onerror = () => {
    console.log('出错了')
    /* 
   eventSource 断开后会自动重连
   调用close方法关闭，不会自动重连
  */
  }
}
// @end-demo-code

const addMessage = event => {
  console.log(event.data)
  dataList.push(event.data)
  nextTick(() => {
    if (list.value) list.value.scrollTop = list.value.scrollHeight
  })
}

const close = () => eventSource?.close()
onBeforeUnmount(close)
</script>
