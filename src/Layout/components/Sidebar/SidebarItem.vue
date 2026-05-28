<template>
  <div>
    <!-- 단일 메뉴일 경우, leaf -->
    <template v-if="!item.children">
      <el-menu-item :index="item.href">{{ getMenuTitle(item) }}</el-menu-item>
    </template>
    <!-- 다중 메뉴가 포함되어 있을 경우, branch -->
    <el-submenu v-else :index="item.href">
      <template slot="title">{{ getMenuTitle(item) }}</template>
      <sidebar-item
        v-for="child in item.children"
        :key="child.menu_id"
        :item="child"
        :base-path="child.href"
      />
    </el-submenu>
  </div>
</template>

<script>
export default {
  name: 'SidebarItem',
  props: {
    item: {
      type: Object,
      required: true
    }
  },
  methods: {
    getMenuTitle(menu) {
      // console.log('this.$t(menu.menu_id)', this.$t(menu.menu_id))
      return this.$t(menu.menu_id)
    }
  }
}
</script>

<style scoped lang="less" >
</style>
