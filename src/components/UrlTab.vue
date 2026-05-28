<template>
  <div>
    <el-tabs v-model='currentTab' @tab-click="handleClick">
      <el-tab-pane v-for="(tab, idx) in tabList" :label="tab.label" :name="tab.name" :key="'tab_key_' + idx"></el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
export default {
  name: 'urlTab',
  props: {
    tabs: Array
  },
  data() {
    return {
      currentTab: '',
      tabList: []
    }
  },
  created () {
    // 검증 로직
    // label, name, href가 포함되어야 한다.
    if (!Array.isArray(this.tabs)) return
    this.tabList = this.tabs.filter((tab) => {
      return tab.label && tab.name && tab.href
    })

    // 출력할 탭이 있을 경우, 첫번째 탭이 기본 값으로 셋팅
    if (this.tabList.length > 0) {
      this.currentTab = this.tabList[0].name
    }
  },
  watch: {
    '$route.name' (newValue) {
      this.currentTab = newValue
    }
  },
  methods: {
    handleClick (tab, event) {
      var target = _.find(this.tabList, { name: this.currentTab })
      if (target) {
        this.$router.push(target.href)
      }
    }
  }
}
</script>

<style scoped>

</style>
