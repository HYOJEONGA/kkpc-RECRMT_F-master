<template>
  <div>
    <!-- <url-tab :tabs="tabList"/> -->
    <router-section></router-section>
  </div>
</template>

<script>
import UrlTab from '@/components/UrlTab'
import RouterSection from '@/Layout/components/RouterSection'

export default {
  name: 'ExampleHome',
  components: {
    UrlTab,
    RouterSection
  },
  data() {
    return {
      tabList: [
        { label: 'Grid', name: 'Grids', href: '/example/grids' },
        { label: 'TuiGrid', name: 'TuiGrid', href: '/example/tui-grid' },
        { label: 'Echart', name: 'EchartExample', href: '/example/echart-example' },
        { label: 'Table', name: 'tableExample', href: '/example/table' }
      ]
    }
  }
}
</script>

<style lang="less">

</style>
