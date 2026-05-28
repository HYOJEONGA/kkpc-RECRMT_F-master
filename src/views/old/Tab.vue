<template>
  <div>
    <url-tab :tabs="tabList"/>
    <router-view></router-view>
  </div>
</template>

<script>
import UrlTab from '@/components/UrlTab'

export default {
  name: 'Tab',
  components: {
    UrlTab
  },
  data() {
    return {
      tabList: [
        { label: 'Tab-01', name: 'tab01-Example', href: '/example/tab/tab01' },
        { label: 'Tab-02', name: 'tab02-Example', href: '/example/tab/tab02' }
      ]
    }
  }
}
</script>

<style lang="less">
</style>
