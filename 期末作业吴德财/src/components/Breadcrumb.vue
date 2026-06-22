<template>
  <div class="breadcrumb container">
    <router-link to="/">首页</router-link>
    <span v-for="(item,index) in list" :key="index">
      <span>/</span>
      <router-link :to="item.path">{{ item.name }}</router-link>
    </span>
  </div>
</template>
<script setup>
defineProps({
  list: Array
})
</script>
<style scoped>
.breadcrumb {
  padding: 20px 0;
  font-size: 14px;
}
.breadcrumb a {
  color: #666;
  text-decoration: none;
}
.breadcrumb span {
  margin: 0 8px;
  color: #999;
}
</style>