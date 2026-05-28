<template>
  <el-menu-item-group class="w-1/5" :class="{'is-active' : (this.$store.state.menu.selectedMenu.menu_id === parentMenuId || this.$store.state.menu.selectedMenu.prnt_menu_id === parentMenuId )}">
    <el-menu-item class="lg:max_lg" v-for="menu in menus" :key="menu.menu_id" :index="menu.href"
      :class="{'is-active' : selectedMenu.menu_id === menu.menu_id}">
      {{ $t(menu.menu_id) }}
    </el-menu-item>
  </el-menu-item-group>
</template>
<script>
export default {
  name: 'TopbarItem',
  data () {
    return {
      selectedMenu: {}
    }
  },
  props: {
    menus: {
      type: Array,
      required: true
    },
    parentMenuId: String
  },
  created: function () {
    // v-for 시 해당 부분에서 store 변수를 사용 불가능하여 template 생성 시 선택된 메뉴id를 가져온다.
    this.selectedMenu = this.$store.state.menu.selectedMenu
  },
  methods: {
  }
}
</script>
<style lang="less" scoped>
</style>
