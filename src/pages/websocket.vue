<template>
  <div>
    <div>
      <el-input v-model.trim="url" placeholder="socket地址"></el-input>
      <el-button type="primary" @click="connect">连接</el-button>
      <el-button type="primary" @click="close">断开</el-button>
    </div>
    <div style="margin-top: 16px">
      <el-input v-model.trim="content"></el-input>
      <el-button type="primary" @click="send('data')">发送</el-button>
      <el-button type="primary" @click="send('notice')">广播</el-button>
    </div>
    <div style="margin-top: 16px; line-height: 1.5; white-space: pre-wrap">{{ log }}</div>
  </div>
</template>
<script setup lang="ts">
import Toast from '@/components/toast'

let interval: number
let socketTime: number = 0
const heartCheck = () => {
  interval = setInterval(() => {
    ws!.send(JSON.stringify({type: 'heart'}))
    let diff = +new Date() - socketTime
    if (diff > 15000) ws?.close()
  }, 10000)
}

const log = ref('')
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
<style lang="less" scoped>
.el-input {
  width: 500px;
  margin-right: 16px;
}
</style>
