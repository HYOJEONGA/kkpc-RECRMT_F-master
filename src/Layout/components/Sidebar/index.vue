<template>
  <div class="side_menu_box">
    <!--
      좌측 엣지 고정 토글 버튼:
      - 접힘 상태: '>' (메뉴 열기)
      - 펼침 상태: '<' (메뉴 닫기)
      기존처럼 메뉴 내부에 화살표를 두지 않고, 화면 맨 왼쪽에서 항상 같은 위치로 동작시킨다.
    -->
    <button
      type="button"
      class="side_edge_toggle_btn"
      :class="this.$store.state.menu.flag.asideVisiable ? 'is_open' : 'is_closed'"
      @click="toggleSideMenu1"
    >
      {{ this.$store.state.menu.flag.asideVisiable ? '‹' : '›' }}
    </button>
    <div
      v-show="isAsidePanelVisible"
      class="side_menu"
      :class="asideWidthClass"
    >
      <el-aside width="230px" class="fixed fixed_side_height">
        <vue-scroll :ops="scrollOptions">
          <div class="aside_title" >{{ asideTitleDisplay || '메뉴' }}</div>
          <el-menu :router="true" :default-active="$route.path">
            <sidebar-item
              v-for="menu in menus"
              :key="menu.menu_id"
              :item="menu"
              :base-path="menu.href"
            />
          </el-menu>
        </vue-scroll>
      </el-aside>
    </div>
  </div>
</template>

<script>
import SidebarItem from './SidebarItem'
import { getScrollOption } from '@/utils/scroll'

export default {
  name: 'sidebar',
  components: {
    SidebarItem
  },
  data() {
    return {
      scrollOptions: {}
    }
  },
  props: {
    menus: {
      type: Array
    },
    /** Ctype 등에서 좌측 타이틀을 상위(2depth) 메뉴명으로 고정할 때 사용 */
    asideTitleOverride: {
      type: String,
      default: ''
    }
  },
  created() {
    this.scrollOps()
  },
  mounted() {
    this.resizeWindow()
  },
  computed: {
    /**
     * 사이드 패널 실제 노출 조건.
     * - 버튼은 항상 보이되, 패널 본문은 aside 사용 설정 + 펼침 상태일 때만 노출한다.
     * - 대시보드(로그인 직후)처럼 LNB가 접힌 초기 상태에서도 토글 버튼은 유지된다.
     */
    isAsidePanelVisible() {
      return (
        this.$store.state.menu.flag.asideUse === true &&
        this.$store.state.menu.flag.asideVisiable === true
      )
    },
    asideTitleDisplay() {
      if (this.asideTitleOverride) return this.asideTitleOverride
      const t = this.$store.state.menu.selectedMenu
      return (t && t.title) || ''
    },
    isExistChildrenMenu() {
      // 메뉴 사이드 바 출력 부분 조정으로 해당 기능은 사라질 예정
      return this.menus.length !== 0
    },
    // 사이드바 고정시 감싸고 있는 부모에 가로값 적용 부분
    asideWidthClass() {
      return this.$store.state.menu.flag.asideVisiable === false
        ? ''
        : 'aside_width'
    }
  },
  methods: {
    /**
     * 좌측 엣지 토글 버튼 핸들러.
     * - 대시보드처럼 asideUse가 false인 구간에서도 버튼을 눌러 패널을 열 수 있도록
     *   먼저 asideUse를 true로 올린 뒤, 가시성 플래그를 토글한다.
     */
    toggleSideMenu1() {
      if (this.$store.state.menu.flag.asideUse !== true) {
        this.$store.dispatch('SetAsideMenuUse', true)
      }
      this.$store.dispatch('ToggleAsideMenuVisiable')
      this.resizeWindow()
    },
    scrollOps() {
      this.scrollOptions = getScrollOption()
    },
    resizeWindow() {
      this.$nextTick(() => {
        jglib.callResizeEvent()
      })
    }
  }
}
</script>
<style scoped lang="less"></style>
