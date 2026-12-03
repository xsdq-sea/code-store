<template>
  <div>
    <div class="demo-actions">
      <el-input v-model.trim="url" aria-label="WebSocket 地址" placeholder="WebSocket 地址"></el-input>
      <el-button type="primary" @click="connect">连接</el-button>
      <el-button @click="close">断开</el-button>
    </div>
    <div class="demo-actions">
      <el-input v-model.trim="content" placeholder="输入消息" aria-label="消息内容"></el-input>
      <el-button type="primary" @click="send('data')">发送</el-button>
      <el-button @click="send('notice')">广播</el-button>
    </div>
    <div class="demo-log" role="log">{{ log || '连接后在这里查看消息。' }}</div>
  </div>
</template>
<script setup lang="ts">
import Toast from '@/components/toast'

let interval: number
let socketTime: number = 0
// @demo-code websocket 10 typescript 发送心跳并检测超时
const heartCheck = () => {
  interval = setInterval(() => {
    ws!.send(JSON.stringify({type: 'heart'}))
    let diff = +new Date() - socketTime
    if (diff > 15000) ws?.close()
  }, 10000)
}
// @end-demo-code

const log = ref('')
// @demo-code websocket 20 typescript 建立连接并处理收到的消息
let ws: WebSocket | null = null
const createWebSocket = (url: string) => {
  ws = new WebSocket(url)
  ws.onopen = () => {
    console.log('open')
    log.value += `open --- ${new Date().toLocaleString()}\n`
    socketTime = +new Date()
    heartCheck()
  }
  ws.onmessage = event => {
    socketTime = +new Date()
    let data = JSON.parse(event.data)
    if (data.type === 'heart') {
      console.log('收到心跳')
      log.value += `heart --- ${new Date().toLocaleString()}\n`
    } else if (data.type === 'data') {
      console.log(data.content)
      log.value += `content --- ${data.content}\n`
    } else if (data.type === 'notice') {
      log.value += `notice --- ${data.content}\n`
    }
  }
  ws.onerror = () => {
    console.log('error')
    log.value += `error --- ${new Date().toLocaleString()}\n`
    reconnect(url)
  }
  ws.onclose = () => {
    console.log('close')
    clearInterval(interval)
    log.value += `close --- ${new Date().toLocaleString()}\n`
    reconnect(url)
  }
}
// @end-demo-code

let reconnectTimer: number | undefined
let manual = false
const reconnect = (url: string) => {
  if (reconnectTimer !== undefined || manual) return
  clearInterval(interval)
  reconnectTimer = window.setTimeout(() => {
    reconnectTimer = undefined
    createWebSocket(url)
  }, 5000)
}

const url = ref(import.meta.env.DEV ? 'ws://localhost:8081' : `${location.protocol === 'https:' ? 'wss:' : 'ws:'}//${location.host}/ws`)
const connect = () => {
  if (!url.value) return Toast('请输入 WebSocket 地址!')
  if ('WebSocket' in window) {
    if (ws && ws.readyState !== WebSocket.CLOSED) return
    clearTimeout(reconnectTimer)
    reconnectTimer = undefined
    manual = false
    createWebSocket(url.value)
  }
}

const close = () => {
  manual = true
  clearTimeout(reconnectTimer)
  reconnectTimer = undefined
  clearInterval(interval)
  ws?.close()
}

const content = ref('')
const send = (type: string) => {
  if (!content.value) return Toast('请输入内容!')
  if (!ws || ws.readyState !== WebSocket.OPEN) return Toast('请先连接WebSocket!')
  ws?.send(JSON.stringify({type, content: content.value}))
  content.value = ''
}

onBeforeUnmount(close)
</script>
