<template>
  <div class="app">
    <!-- 导航栏 -->
    <Header />
    <!-- 路由出口：页面切换区域 -->
    <router-view></router-view>
    <!-- 页脚 -->
    <Footer />
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
</script>