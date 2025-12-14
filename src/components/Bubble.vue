<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import { fetchData } from '@/router'

interface MainContentItem {
  B_I: number
  B_H: string
  B_A_S: string
  B_L: string
  x: number // 像素坐标
  y: number
  vx: number
  vy: number
  scale: number
  radius: number
  color?: string
}

const mainContent = ref<MainContentItem[]>([])
const containerRef = ref<HTMLElement | null>(null)

function random(min: number, max: number) {
  return Math.random() * (max - min) + min
}

// 随机蓝色系颜色
function randomColor() {
  const colors = [
    '#A8DADC', // 雾霾蓝
    '#CDB4DB', // 淡薰衣草
    '#BDE0FE', // 马卡龙蓝
    '#FFC8DD', // 樱花粉
    '#D8F3DC', // 薄荷绿
    '#FFE5B4'  // 奶杏色
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

onMounted(async () => {
  const data = await fetchData('main_content/')
  await nextTick()
  const container = containerRef.value
  if (!container || !data) return

  const width = container.clientWidth
  const height = container.clientHeight

  mainContent.value = []

  const FIXED_RADIUS = 50  // 统一半径，单位像素，可根据需要调整

  // 初始化泡泡
  for (const itemData of data) {
    mainContent.value.push({
      B_I: itemData.B_I,
      B_H: itemData.B_H,
      B_A_S: itemData.B_A_S,
      B_L: itemData.B_L,
      x: random(FIXED_RADIUS, width - FIXED_RADIUS),
      y: random(FIXED_RADIUS, height - FIXED_RADIUS),
      vx: random(-1, 1),
      vy: random(-1, 1),
      scale: 1,
      radius: FIXED_RADIUS,
      color: randomColor()
    })
  }

  function animate() {
    for (const item of mainContent.value) {
      // 更新位置
      item.x += item.vx
      item.y += item.vy

      // 边界碰撞反弹
      if (item.x - item.radius < 0 || item.x + item.radius > width) {
        item.vx *= -1
        item.x = Math.min(Math.max(item.x, item.radius), width - item.radius)
      }
      if (item.y - item.radius < 0 || item.y + item.radius > height) {
        item.vy *= -1
        item.y = Math.min(Math.max(item.y, item.radius), height - item.radius)
      }

      // 泡泡之间碰撞
      for (const other of mainContent.value) {
        if (item === other) continue
        const dx = item.x - other.x
        const dy = item.y - other.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < item.radius + other.radius) {
          const angle = Math.atan2(dy, dx)
          const overlap = item.radius + other.radius - dist
          item.x += Math.cos(angle) * overlap * 0.5
          item.y += Math.sin(angle) * overlap * 0.5
          other.x -= Math.cos(angle) * overlap * 0.5
          other.y -= Math.sin(angle) * overlap * 0.5

          // 交换速度
          const vxTemp = item.vx
          const vyTemp = item.vy
          item.vx = other.vx
          item.vy = other.vy
          other.vx = vxTemp
          other.vy = vyTemp
        }
      }

      // 缓慢缩放模拟漂浮
      item.scale = 0.95 + Math.sin(Date.now() / 500 + item.radius) * 0.05
    }

    requestAnimationFrame(animate)
  }

  animate()
})
</script>

<template>
  <div ref="containerRef" class="bubble-container">
    <a v-for="item in mainContent" :key="item.B_I" :href="item.B_A_S" target="_blank" class="bubble" :style="{
      left: item.x - item.radius + 'px',
      top: item.y - item.radius + 'px',
      width: item.radius * 2 + 'px',
      height: item.radius * 2 + 'px',
      transform: `scale(${item.scale})`,
      background: `radial-gradient(circle at 30% 30%, #ffffffaa, ${item.color})`
    }">
      <img v-if="item.B_L" :src="item.B_L" alt="logo" class="bubble-logo" />
      <span class="bubble-title">{{ item.B_H }}</span>
    </a>
  </div>
</template>

<style scoped>
.bubble-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: linear-gradient(135deg,
      #f1f5f9,
      #e0f2fe,
      #fefce8);

}

.bubble {
  position: absolute;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow:
    0 8px 20px rgba(0, 0, 0, 0.08),
    inset 0 0 12px rgba(255, 255, 255, 0.4);
  color: white;
  font-weight: bold;
  text-decoration: none;
  transition: transform 0.2s, background 0.3s;
}

.bubble-logo {
  width: 36px;
  height: 36px;
  object-fit: contain;
  margin-right: 4px;
}

.bubble-title {
  font-size: 14px;
  font-weight: 500;
  color: #1f3a4d;
  text-shadow:
    0 1px 2px rgba(255, 255, 255, 0.6),
    0 2px 6px rgba(0, 0, 0, 0.25);
}

.bubble:hover {
  transform: scale(1.1);
}
</style>
