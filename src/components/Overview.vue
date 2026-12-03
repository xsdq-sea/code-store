<template>
  <div class="overview">
    <header v-if="!selectedCategory" class="overview-hero">
      <div class="hero-copy">
        <span class="hero-brand"><span aria-hidden="true"></span>CODE STORE</span>
        <h1>前端实验室</h1>
        <p>亲手试一试浏览器里的交互动效、媒体处理与实时通信。</p>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="hero-orbit"></div>
        <div class="art-window art-window-back"></div>
        <div class="art-window art-window-front">
          <div class="art-bar"><i></i><i></i><i></i></div>
          <div class="art-body">
            <div class="art-sidebar"><i></i><i></i><i></i><i></i></div>
            <div class="art-plot">
              <i v-for="height in [28, 47, 39, 67, 54, 77, 92]" :key="height" :style="{height: height + '%'}"></i>
            </div>
          </div>
        </div>
        <div class="art-chip">&lt;/&gt;</div>
      </div>
    </header>

    <section id="experiments" class="experiment-list" aria-labelledby="experiment-title">
      <div class="list-heading">
        <div>
          <component :is="selectedCategory ? 'h1' : 'h2'" id="experiment-title">{{ selectedCategory?.title || '实验目录' }}</component>
          <p aria-live="polite">{{ results.length }} 个实验</p>
        </div>
        <div class="experiment-search">
          <Search aria-hidden="true" />
          <input v-model="search" type="search" aria-label="搜索实验" placeholder="搜索实验…" />
          <button v-if="search" type="button" aria-label="清空搜索" @click="search = ''"><Close aria-hidden="true" /></button>
        </div>
      </div>

      <nav class="filter-list" aria-label="实验分类">
        <RouterLink :to="{name: 'home'}" :class="{active: !selectedCategory}">全部</RouterLink>
        <RouterLink
          v-for="category in categories"
          :key="category.id"
          :to="{name: 'home', query: {category: category.id}}"
          :class="{active: selectedCategory?.id === category.id}"
        >{{ category.title }}</RouterLink>
      </nav>

      <div v-if="results.length" class="experiment-grid">
        <RouterLink v-for="item in results" :key="item.id" :to="item.path" class="experiment-card">
          <div class="card-top">
            <span class="category-icon" :class="item.group.color"><component :is="item.group.icon" aria-hidden="true" /></span>
            <span class="card-category">{{ item.group.title }}</span>
            <TopRight class="card-arrow" aria-hidden="true" />
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </RouterLink>
      </div>
      <div v-else class="empty-state">
        <Search aria-hidden="true" />
        <p>没有找到匹配的实验</p>
        <button type="button" @click="search = ''">清空搜索</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import {Close, Search, TopRight} from '@element-plus/icons-vue'
import {computed, ref} from 'vue'
import {useRoute} from 'vue-router'
import {catalog, categories} from '@/catalog'

const route = useRoute()
const search = ref('')
const selectedCategory = computed(() => categories.find(category => category.id === route.query.category))
const entries = catalog.map(item => ({...item, group: categories.find(category => category.id === item.category)!}))
const results = computed(() => {
  const query = search.value.trim().toLowerCase()
  return entries.filter(item => {
    const matchesCategory = !selectedCategory.value || item.category === selectedCategory.value.id
    const text = [item.title, item.id, item.description, item.group.title].join(' ').toLowerCase()
    return matchesCategory && text.includes(query)
  })
})
</script>
