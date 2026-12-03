const WebSocket = require('ws')

const wss = new WebSocket.Server({host: '127.0.0.1', port: 8081, maxPayload: 16 * 1024})

wss.on('connection', ws => {
  console.log('客户端已连接')

  ws.send(JSON.stringify({type: 'data', content: '欢迎连接 WebSocket!'}))

  ws.on('message', message => {
    let obj
    try {
      obj = JSON.parse(message.toString())
    } catch {
      return
    }
    if (!obj || typeof obj !== 'object') return
    // @demo-code websocket 30 javascript 服务端响应心跳和广播消息
    if (obj.type === 'heart') {
      console.log('收到心跳')
      ws.send(JSON.stringify({type: 'heart'}))
    } else if (obj.type === 'data' && typeof obj.content === 'string') {
      console.log('收到客户端消息', obj.content)
    } else if (obj.type === 'notice' && typeof obj.content === 'string') {
      console.log('收到广播通知', obj.content)
      wss.clients.forEach(client => {
        if (client !== ws && client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({type: 'notice', content: obj.content}))
        }
      })
    }
    // @end-demo-code
  })

  ws.on('close', () => {
    console.log('客户端断开连接')
  })

  ws.on('error', err => {
    console.error('WebSocket 报错', err)
  })
})

console.log('ws已启动')
