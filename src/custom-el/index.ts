import 'virtual:svg-icons-register'
import {createApp} from 'vue'
import DemoCode from '@/components/DemoCode.vue'
import snippets from 'virtual:demo-code'
import './css/index.less'
import {Slider, SliderDirection} from './slider.js'
import {Selector} from './selector.js'
import {ColorPicker} from './colorPicker.js'
import {PercentSlider} from './percentSlider.js'
import {RangeSlider} from './rangeSlider.js'
import {Dialog} from './dialog.js'
import {createIcon} from './icon.js'
import {Checkbox} from './checkbox.js'
import {CheckboxGroup} from './checkboxGroup.js'
import {MessageBox} from './messagebox.js'
import {Drawer} from './drawer.js'
import {CloseType} from './define.js'
import {Radio} from './radio.js'
import {RadioGroup} from './radioGroup.js'

const sliders = document.querySelector('#slider-demos')!
const selectors = document.querySelector('#selector-demos')!
const choices = document.querySelector('#choice-demos')!
const dialogs = document.querySelector('#dialog-demos')!

for (const [section, id] of [
  [sliders, 'custom-sliders'],
  [selectors, 'custom-selectors'],
  [choices, 'custom-choices'],
  [dialogs, 'custom-dialogs']
] as const) {
  const items = snippets[id]
  if (!items) continue
  const container = document.createElement('div')
  container.className = 'component-code'
  section.after(container)
  createApp(DemoCode, {items}).mount(container)
}

const svg = createIcon('arrow-down', {size: '20px', color: '#5943c9'})
selectors.appendChild(svg)

// 滑块
const rangeSlider = new Slider({range: true})
rangeSlider.value = [20, 30]
rangeSlider.min = 10
rangeSlider.max = 50
sliders.appendChild(rangeSlider)

const slider = new Slider()
slider.min = 15
slider.max = 30
slider.value = 20
sliders.appendChild(slider)

sliders.appendChild(
  new Slider({
    value: [20, 30],
    range: true,
    direction: SliderDirection.VERTICAL,
    min: 10,
    max: 50,
    className: 'custom-slider'
  })
)
sliders.appendChild(
  new Slider({
    value: 20,
    direction: SliderDirection.VERTICAL,
    className: 'vertical-slider'
  })
)

// 下拉框
const selector = new Selector({
  className: 'multiple-selector',
  value: 2
})
selector.items = [
  {label: '选项一', value: 1},
  {label: '选项二', value: 2},
  {label: '选项三', value: 3}
]
selector.addEventListener('change', e => {
  console.log((e as CustomEvent).detail)
  console.log(selector.value)
})
selectors.appendChild(selector)

const mulSelector = new Selector({
  multiple: true,
  className: 'custom-selector',
  items: [
    {label: '选项一', value: 1},
    {label: '选项二', value: 2},
    {label: '选项三', value: 3},
    {label: '选项四', value: 4},
    {label: '选项五', value: 5},
    {label: '选项六', value: 6}
  ]
})
mulSelector.value = [2, 3]
mulSelector.addEventListener('change', e => {
  console.log((e as CustomEvent).detail)
  console.log(mulSelector.value)
})
selectors.appendChild(mulSelector)

// 百分比滑块;
const percentSlider = new PercentSlider()
percentSlider.value = 20
percentSlider.addEventListener('change', e => {
  console.log((e as CustomEvent).detail)
})
sliders.appendChild(percentSlider)

// 带输入框的范围滑块
const rangeSlider2 = new RangeSlider()
rangeSlider2.min = 1
rangeSlider2.max = 52
sliders.appendChild(rangeSlider2)

// 颜色选择器
const trigger = document.createElement('div')
trigger.textContent = '打开颜色选择器'
trigger.style.color = 'var(--color)'

const colorPicker = new ColorPicker()
// colorPicker.trigger = trigger;
colorPicker.color = '#ba68c8'

colorPicker.addEventListener('change', e => {
  console.log((e as CustomEvent).detail, colorPicker.color)
})
selectors.appendChild(colorPicker)

// 弹框
const dialog = new Dialog({
  showModal: true,
  resizable: true,
  title: '对话框',
  beforeClose: (type, done) => {
    if (type === CloseType.CONFIRM) {
      setTimeout(() => {
        done()
      }, 500)
    } else done()
  }
})
dialog.body.innerHTML = `
			<div>我是弹框的内容</div>
		`

const dialogBtn = document.createElement('button')
dialogBtn.className = 'custom-button custom-button-primary'
dialogBtn.textContent = '打开对话框'
dialogBtn.addEventListener('click', () => {
  dialog.open({title: '对话框1', cancelTxt: '取消1', confirmTxt: '确定1', top: '100px'})
})
dialogs.appendChild(dialogBtn)

// 复选框
const checkbox = new Checkbox({checked: true, label: '复选框'})
checkbox.addEventListener('change', () => {
  console.log(checkbox.checked)
})
choices.appendChild(checkbox)

// 复选框组
const checkboxGroup = new CheckboxGroup({value: [1, 2, 4]})
checkboxGroup.items = [
  {label: '选项一', value: 1},
  {label: '选项二', value: 2},
  {label: '选项三', value: 3},
  {label: '选项四', value: 4, disabled: true}
]
checkboxGroup.addEventListener('change', () => {
  console.log(checkboxGroup.value)
})
choices.appendChild(checkboxGroup)

// 单选按钮
const radio = new Radio({checked: false, label: '单选框'})
radio.addEventListener('change', () => {
  console.log(radio.checked)
})
choices.appendChild(radio)

// 单选按钮组
const radioGroup = new RadioGroup({value: 'c'})
radioGroup.items = [
  {label: '选项A', value: 'a'},
  {label: '选项B', value: 'b'},
  {label: '选项C', value: 'c', disabled: true},
  {label: '选项D', value: 'd'}
]
radioGroup.addEventListener('change', () => {
  console.log(radioGroup.value)
})
choices.appendChild(radioGroup)

// 消息确认框
const msgBtn = document.createElement('button')
msgBtn.className = 'custom-button'
msgBtn.textContent = '消息确认框'
msgBtn.addEventListener('click', () => {
  MessageBox.confirm('消息框内容', '提示', {
    cancelTxt: '别BB',
    confirmTxt: '晓得了'
  })
    .then(() => {
      console.log('确定')
    })
    .catch(err => {
      console.log('点击了' + err)
    })
})
dialogs.appendChild(msgBtn)

// 抽屉
const drawer = new Drawer({
  title: '抽屉'
  // showFooter: true,
})

const drawerBtn = document.createElement('button')
drawerBtn.className = 'custom-button'
drawerBtn.textContent = '打开抽屉'
drawerBtn.addEventListener('click', () => {
  drawer.open()
})
dialogs.appendChild(drawerBtn)
