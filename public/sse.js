const http = require('http')

const clients = []
const demoCsv = Buffer.from([
  '\uFEFF编号,活动名称,展示次数,点击次数',
  '1,春季推广,1200,68',
  '2,新品发布,980,54',
  '3,周末活动,760,31',
  ''
].join('\r\n'), 'utf8')

const server = http.createServer((req, res) => {
  // @demo-code downloadFile 20 javascript 把 CSV 作为附件发送
  if (req.url?.split('?', 1)[0] === '/api/demo/export') {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, {Allow: 'GET, HEAD'}).end()
      return
    }

    res.writeHead(200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="demo-export.csv"',
      'Content-Length': demoCsv.length
    })
    res.end(req.method === 'HEAD' ? undefined : demoCsv)
    return
  }
  // @end-demo-code

  // @demo-code eventSource 20 javascript 以事件流格式持续发送事件
  if (req.url === '/sse') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
      'Access-Control-Allow-Origin': '*'
    })

    clients.push(res)

    res.write('data: 服务器欢迎您!\n\n')

    let count = 0
    const interval = setInterval(() => {
      count++
      // 两个\n 表示消息结束，否则客户端监听不到
      res.write(`data: 当前计数: ${count}\n\n`)
      // 自定义事件名，用\n分隔
      res.write(`event: clientCount\ndata: 目前有${clients.length}个客户端连接\n\n`)
    }, 3000)
  // @end-demo-code

    req.on('close', () => {
      clearInterval(interval)
      const index = clients.indexOf(res)
      if (index !== -1) clients.splice(index, 1)
    })
  } else {
    res.writeHead(404).end()
  }
})

server.listen(3010, '127.0.0.1', () => {
  console.log('启动成功')
})
