<template>
  <div class="app-shell">
    <aside class="sidebar" @keydown.esc="closeNavigation(true)">
      <div class="brand-row">
        <RouterLink class="brand" to="/" @click="closeNavigation()">
          <span class="brand-mark" aria-hidden="true">&lt;/&gt;</span>
          <span><strong>Code Store</strong><small>前端实验室</small></span>
        </RouterLink>
        <button
          ref="navigationButton"
          class="navigation-toggle"
          type="button"
          aria-controls="catalog-nav"
          :aria-expanded="navigationOpen"
          @click="navigationOpen = !navigationOpen"
        >
          <component :is="navigationOpen ? Close : Menu" aria-hidden="true" />
          <span>导航</span>
        </button>
      </div>

      <nav id="catalog-nav" class="side-nav" :class="{'is-open': navigationOpen}" aria-label="实验导航">
        <RouterLink class="nav-link" :class="{'is-current': isHome && !selectedCategory}" to="/" @click="closeNavigation()">
          <Grid aria-hidden="true" /><span>实验总览</span>
        </RouterLink>
        <label class="nav-search">
          <Search aria-hidden="true" />
          <input v-model="navQuery" type="search" aria-label="查找导航中的实验" placeholder="查找实验…" />
        </label>
        <div ref="sideList" class="side-list">
          <section v-for="category in visibleGroups" :key="category.id" :aria-label="category.title">
            <h2 class="nav-label">
              <button
                class="category-toggle"
                :class="{'has-current': demo?.category === category.id}"
                type="button"
                :aria-expanded="!collapsedGroups.has(category.id)"
                :aria-controls="'nav-group-' + category.id"
                @click="toggleCategory(category.id)"
              >
                <component :is="category.icon" aria-hidden="true" />
                <span>{{ category.title }}</span>
                <ArrowRight class="category-chevron" aria-hidden="true" />
              </button>
            </h2>
            <div v-show="!collapsedGroups.has(category.id)" :id="'nav-group-' + category.id">
              <RouterLink
                v-for="item in category.items"
                :key="item.id"
                class="nav-link demo-link"
                :class="{'is-current': demo?.id === item.id}"
                :to="item.path"
                @click="closeNavigation()"
              >{{ item.title }}</RouterLink>
            </div>
          </section>
          <p v-if="!visibleGroups.length" class="no-nav-results">没有找到实验</p>
        </div>
      </nav>
      <div class="sidebar-footer">
        <a class="nav-link" :href="`${baseUrl}customEl.html`"><Box aria-hidden="true" /> <span>自定义组件</span><TopRight aria-hidden="true" /></a>
      </div>
    </aside>

    <main id="main-content" class="workspace">
      <div class="topbar">
        <nav class="breadcrumb" aria-label="当前位置">
          <RouterLink to="/">实验总览</RouterLink>
          <template v-if="activeCategory">
            <ArrowRight aria-hidden="true" />
            <RouterLink v-if="demo" :to="{name: 'home', query: {category: activeCategory.id}}">{{ activeCategory.title }}</RouterLink>
            <span v-else aria-current="page">{{ activeCategory.title }}</span>
          </template>
          <template v-if="demo">
            <ArrowRight aria-hidden="true" /><span aria-current="page">{{ demo.title }}</span>
          </template>
        </nav>
        <a class="source-link" href="https://github.com/xsdq-sea/code-store"><Link aria-hidden="true" /> <span>源码</span><TopRight aria-hidden="true" /></a>
      </div>

      <RouterView v-slot="{Component}">
        <template v-if="demo && activeCategory">
          <header class="demo-header">
            <span class="category-icon" :class="activeCategory.color"><component :is="activeCategory.icon" aria-hidden="true" /></span>
            <div>
              <h1>{{ demo.title }}</h1>
              <p>{{ demo.description }}</p>
            </div>
          </header>
          <section class="demo-panel" aria-label="演示区">
            <div class="demo-panel-bar"><span class="demo-indicator" aria-hidden="true"></span>演示区</div>
            <div class="demo-content" :class="'demo-' + demo.id"><component :is="Component" /></div>
          </section>
          <DemoCode v-if="demoSnippets.length" :key="demo.id" :items="demoSnippets" />
        </template>
        <component :is="Component" v-else />
      </RouterView>
    </main>
  </div>
</template>

<script setup lang="ts">
import {ArrowRight, Box, Close, Grid, Link, Menu, Search, TopRight} from '@element-plus/icons-vue'
import {computed, onMounted, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {catalog, categories} from '@/catalog'
import DemoCode from '@/components/DemoCode.vue'
import snippets from 'virtual:demo-code'

const baseUrl = import.meta.env.BASE_URL
const route = useRoute()
const isHome = computed(() => route.name === 'home')
const demo = computed(() => catalog.find(item => item.id === route.name))
const demoSnippets = computed(() => (demo.value ? snippets[demo.value.id] : undefined) ?? [])
const selectedCategory = computed(() => categories.find(category => category.id === route.query.category)?.id)
const activeCategory = computed(() => categories.find(category => category.id === (demo.value?.category || selectedCategory.value)))
const navQuery = ref('')
const searchQuery = computed(() => navQuery.value.trim().toLowerCase())
const sideList = ref<HTMLDivElement>()
type CategoryId = (typeof categories)[number]['id']
const collapsedCategories = ref(new Set<CategoryId>())
const collapsedSearchResults = ref(new Set<CategoryId>())
const collapsedGroups = computed(() => searchQuery.value ? collapsedSearchResults.value : collapsedCategories.value)
watch(searchQuery, () => collapsedSearchResults.value.clear())

function toggleCategory(id: CategoryId) {
  const collapsed = collapsedGroups.value
  if (collapsed.has(id)) collapsed.delete(id)
  else collapsed.add(id)
}

const groups = categories.map(category => ({
  ...category,
  items: catalog.filter(item => item.category === category.id)
}))
const visibleGroups = computed(() => {
  const query = searchQuery.value
  if (!query) return groups
  return groups.map(group => ({
    ...group,
    items: group.items.filter(item => [item.title, item.id].some(label => label.toLowerCase().includes(query)))
  })).filter(group => group.items.length)
})

const navigationOpen = ref(false)
const navigationButton = ref<HTMLButtonElement>()
function closeNavigation(restoreFocus = false) {
  if (!navigationOpen.value) return
  navigationOpen.value = false
  if (restoreFocus) navigationButton.value?.focus()
}
watch(() => route.fullPath, () => closeNavigation())
function revealCurrentDemo() {
  const list = sideList.value
  const current = list?.querySelector('.demo-link.is-current')
  if (!list || !current?.getClientRects().length || !list.clientHeight) return
  const area = list.getBoundingClientRect()
  const link = current.getBoundingClientRect()
  if (link.top < area.top) list.scrollTop += link.top - area.top
  if (link.bottom > area.bottom) list.scrollTop += link.bottom - area.bottom
}
onMounted(revealCurrentDemo)
watch([demo, navigationOpen], revealCurrentDemo, {flush: 'post'})
</script>
