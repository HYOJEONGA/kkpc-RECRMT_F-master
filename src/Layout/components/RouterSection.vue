<template>
  <div class="main-box mx-auto px-3 py-2">
    <keep-alive :include="cachedViews">
      <router-view :key="key"/>
    </keep-alive>
  </div>
</template>

<script>
export default {
  name: 'RouterSection',
  computed: {
    cachedViews() {
      return this.$store.state.tagsView.cachedViews
    },
    key() {
      return this.$route.fullPath
    },
    isLocal() {
      return process.env.NODE_ENV === 'development'
    }
  }
}
</script>

<style lang="less" scoped>
.main-box {
  min-height: 400px;
}
</style>
