<template>
  <header class="header">
    <div class="container header-wrap">
      <div class="logo">
        <h1>福建博物院</h1>
        <p>FUJIAN MUSEUM</p>
      </div>
      <nav class="nav">
        <div
          class="nav-item"
          v-for="item in navList"
          :key="item.path"
          @mouseenter="isHover[item.path] = true"
          @mouseleave="isHover[item.path] = false"
        >
          <router-link
            :to="item.path"
            class="nav-title"
            :class="{ active: $route.path.startsWith(item.path) }"
          >
            {{ item.name }}
          </router-link>

          <div class="submenu" v-if="item.children && isHover[item.path]">
            <router-link
              v-for="sub in item.children"
              :key="sub.path"
              :to="sub.path"
            >
              {{ sub.name }}
            </router-link>
          </div>
        </div>

        <a href="https://www.fjbwy.com/home" target="_blank" class="link-official">
          官方网站
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
const isHover = ref({})

// 【完整版】所有一级 + 全部二级页面，新旧合并
const navList = [
  { path: '/', name: '首页' },
  {
    path: '/museum/overview',
    name: '走进博物院',
    children: [
      { path: '/museum/overview', name: '博物院概况' },
      { path: '/museum/organize', name: '机构设置' },
      { path: '/museum/leader', name: '领导介绍' },
      { path: '/museum/party', name: '党建阵地' }
    ]
  },
  {
    path: '/visit',
    name: '参观服务',
    children: [
      { path: '/visit/time', name: '开放时间' },
      { path: '/visit/reserve', name: '预约服务' },
      { path: '/visit/traffic', name: '交通指引' },
      { path: '/visit/map', name: '院区地图' },
      { path: '/visit/guide', name: '导览服务' },
      { path: '/visit/rule', name: '参观须知' },
      { path: '/visit/help', name: '便民服务' }
    ]
  },
  {
    path: '/permanent',
    name: '陈列展览',
    children: [
      { path: '/permanent/intro', name: '展厅介绍' },
      { path: '/permanent/exhibit', name: '精品展品' },
      { path: '/temporary/now', name: '当前展览' },
      { path: '/temporary/history', name: '往期回顾' },
      { path: '/exhibit/exchange', name: '交流展览' },
      { path: '/exhibit/digital', name: '数字展馆' }
    ]
  },
  {
    path: '/collection',
    name: '藏品鉴赏',
    children: [
      { path: '/collection/porcelain', name: '陶瓷器' },
      { path: '/collection/jade', name: '玉器' },
      { path: '/collection/bronze', name: '铜器金银器' },
      { path: '/collection/paint', name: '绘画' },
      { path: '/collection/calligraphy', name: '书法' }
    ]
  },
  {
    path: '/education/activity',
    name: '社会教育',
    children: [
      { path: '/education/activity', name: '教育活动' },
      { path: '/education/volunteer', name: '志愿者招募' },
      { path: '/education/youth', name: '青少年活动' }
    ]
  },
  {
    path: '/research',
    name: '学术动态',
    children: [
      { path: '/research', name: '学术研究' },
      { path: '/academic/journal', name: '文博期刊' },
      { path: '/academic/paper', name: '研究成果' }
    ]
  },
  { path: '/news', name: '新闻动态' },
  { path: '/events', name: '展览预告' },
  { path: '/cultural', name: '文创中心' },
  { path: '/contact', name: '联系我们' }
]
</script>

<style scoped>
.header {
  background: #0a2463;
  color: #fff;
  padding: 15px 0;
}

.header-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
}

.logo h1 {
  font-size: 28px;
  margin: 0;
  font-weight: normal;
}

.logo p {
  font-size: 14px;
  margin: 4px 0 0;
  opacity: 0.8;
}

.nav {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

.nav-item {
  position: relative;
  padding-bottom: 10px;
}

.nav-title {
  color: #fff;
  text-decoration: none;
  font-size: 15px;
  padding: 6px 10px;
  border-radius: 4px;
  transition: background 0.3s;
  white-space: nowrap;
  display: inline-block;
  cursor: pointer;
}

.nav-title.active,
.nav-title:hover {
  background: #d4b87a;
  color: #0a2463;
}

.link-official {
  border: 1px solid #d4b87a;
  color: #fff;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 4px;
}

.submenu {
  position: absolute;
  top: 100%;
  left: 0;
  background: #0a2463;
  min-width: 140px;
  padding: 8px 0;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  z-index: 999;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.submenu a {
  color: #fff;
  text-decoration: none;
  padding: 6px 12px;
}

.submenu a:hover {
  background: #d4b87a;
  color: #0a2463;
}
</style>