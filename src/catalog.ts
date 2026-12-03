import {Connection, DataLine, Files, Grid, Monitor, Operation} from '@element-plus/icons-vue'

export const categories = [
  {id: 'interaction', title: '交互动效', icon: Operation, color: 'violet'},
  {id: 'scroll', title: '滚动与列表', icon: DataLine, color: 'blue'},
  {id: 'media', title: '图像与视频', icon: Files, color: 'teal'},
  {id: 'layout', title: '布局与表单', icon: Grid, color: 'amber'},
  {id: 'browser', title: '浏览器能力', icon: Monitor, color: 'rose'},
  {id: 'data', title: '数据与通信', icon: Connection, color: 'green'}
] as const

type CategoryId = typeof categories[number]['id']
type DemoInfo = [title: string, category: CategoryId, description: string]

export const demos = {
  inertiaScroll: ['惯性滚动', 'scroll', '拖动折线图观察惯性滑行，滚轮可缩放图表。'],
  websocket: ['WebSocket', 'data', '连接 WebSocket，体验心跳、消息发送和实时广播。'],
  videoDraw: ['视频绘制', 'media', '导入本地视频，在 Canvas 中预览并绘制视频帧。'],
  '3dOverturn': ['3D 翻转', 'interaction', '将鼠标移到卡片上，查看正反面的翻转效果。'],
  '3dRotate': ['3D 旋转', 'interaction', '观察一组面板沿同一轴线旋转形成的空间效果。'],
  carousel: ['轮播图', 'interaction', '调整容器宽度和轮播选项，观察图片切换。'],
  dragSort: ['拖拽排序', 'interaction', '拖动横向或纵向列表中的项目，调整它们的顺序。'],
  moveZoom: ['移动缩放', 'interaction', '拖动内容并调整它的缩放比例。'],
  moveTools: ['可拖动工具栏', 'interaction', '拖动工具栏手柄，将工具栏移到页面中的任意位置。'],
  shake: ['防抖节流', 'interaction', '连续点击按钮，在控制台比较两种触发频率。'],
  scrollBar: ['滚动条样式', 'scroll', '在滚动区内查看自定义的浏览器滚动条。'],
  scrollWidth: ['滚动条宽度', 'scroll', '测量当前浏览器的滚动条所占宽度。'],
  scrollFixed: ['滚动上下锁定', 'scroll', '体验内层滚动容器到达边界后的行为。'],
  scrollList: ['滚动列表', 'scroll', '点击列表两侧的箭头，浏览超出容器宽度的项目。'],
  loadHistory: ['下拉加载历史', 'scroll', '向上滚动列表，查看加载历史记录的效果。'],
  infiniteScroll: ['无限滚动', 'scroll', '观察图片连续滚动，悬停时可暂停。'],
  virtualScroll: ['虚拟滚动', 'scroll', '滚动长列表，观察只渲染可见区域的效果。'],
  textScroll: ['文字滚动', 'scroll', '在有限的宽度内循环显示一段长文字。'],
  dragUpload: ['拖拽上传', 'media', '将本地图片拖入指定区域，在浏览器中预览。'],
  firstFrame: ['视频第一帧', 'media', '查看示例视频及从中提取的第一帧。'],
  img2blob: ['图片转 Blob', 'media', '将图片依次转换为 Base64 和 Blob，再查看结果。'],
  readImg: ['读取图片', 'media', '选择本地图片，比较两种方式生成的预览。'],
  richText: ['富文本图片占位', 'media', '观察富文本在图片加载前后的布局占位。'],
  supportWebp: ['WebP 检测', 'media', '查看当前浏览器是否支持 WebP 图片。'],
  watermark: ['添加水印', 'media', '为示例图片叠加水印并查看效果。'],
  colorSelect: ['颜色选择器', 'layout', '展开面板选取颜色，体验自定义颜色组件。'],
  inputAutoSize: ['输入框自适应', 'layout', '输入多行文字，观察输入框高度随内容变化。'],
  multiElLayout: ['多元素布局', 'layout', '添加面板并切换平铺、堆叠与排列方式。'],
  textEllipsis: ['文字省略', 'layout', '设置文本与行数，预览超出范围后的省略效果。'],
  test: ['主题与语言', 'layout', '体验颜色选择组件与界面语言切换。'],
  copy: ['复制文本', 'browser', '将示例文字复制到系统剪贴板。'],
  downloadFile: ['下载文件', 'browser', '比较用表单和链接触发下载的方式。'],
  fullscreen: ['元素全屏', 'browser', '让指定元素进入全屏，再恢复到页面中。'],
  launchApp: ['唤起 App', 'browser', '在支持的设备上体验从浏览器唤起应用。'],
  serviceWorker: ['Service Worker', 'browser', '体验添加到桌面、通知及离线请求示例。'],
  webComponent: ['Web Component', 'browser', '对比原生自定义元素与框架组件的呈现。'],
  communication: ['标签页通信', 'data', '在两个标签页之间发送和接收消息。'],
  sharedWorker: ['Shared Worker', 'data', '通过共享线程为多个标签页传递消息。'],
  eventSource: ['EventSource', 'data', '通过 SSE 监听服务端计数与连接状态。'],
  insertStr: ['字符串插入', 'data', '在指定位置插入内容并查看字符串变化。'],
  maxBalance: ['最大余额法', 'data', '将一组数值换算成总和为 100% 的百分比。'],
  round: ['四舍五入', 'data', '输入数值与精度，对比处理后的结果。'],
  thousands: ['千分位分隔', 'data', '输入数字，查看按千位分隔后的显示格式。'],
  usePinia: ['Pinia 状态管理', 'data', '操作计数与用户状态，观察组件对状态的响应。']
} satisfies Record<string, DemoInfo>

export const catalog = Object.entries(demos).map(([id, [title, category, description]]) => ({
  id,
  path: '/' + id,
  title,
  category,
  description
}))
