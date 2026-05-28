<template>
  <div class="side_menu">
    <el-menu
      default-active="2"
      class="el-menu-vertical-demo"
      @open="handleOpen"
      @close="handleClose"
      @select="handleSelect"
      :collapse="this.$store.state.menu.flag.asideVisiable"
    >
      <el-menu-item index="collapse-button" class="flex menu_txt">
        <div class="flex w-9/10 text-left drop_box">
          <!-- <el-dropdown trigger="click" @command="changeLocale">
            <span class="el-dropdown-link" :class="$t('i18n-btn')"></span>
            <el-dropdown-menu slot="dropdown" class="drop_down_ui">
              <el-dropdown-item
                v-for="locale in locales"
                :key="'drop_'+locale.id"
                :command="locale.id"
              >{{ locale.name }}</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>-->
          <p class="logout_style">
            <router-link to="/logout">{{ $t('logout') }}</router-link>
          </p>
        </div>
        <div class="w-1/10">
          <el-radio-group @change="toggleSideMenu" class="absolute top-0 sidebar_close_btn">
            <el-radio-button :label="true" class="focus:outline-none">
              <i class="el-icon-close"></i>
            </el-radio-button>
          </el-radio-group>
        </div>
      </el-menu-item>
      <!-- menu 생성 부분 -->
      <div class="sidebar_scroll">
        <vue-scroll :ops="sidebarOps">
          <sidebar-item
            v-for="menu in menus"
            :key="menu.menu_id"
            :item="menu"
            :base-path="menu.href"
          />
        </vue-scroll>
      </div>
    </el-menu>
  </div>
</template>

<script>
import SidebarItem from './SidebarItem'
import store from '@/store'
import envs from '@/envs'
import { getScrollOption } from '@/utils/scroll'

export default {
  name: 'MobileSidebar',
  components: { SidebarItem },
  data() {
    return {
      // msg: '채용 중인 공고 7건',
      locales: envs.framework.supportLocales,
      temps: [],
      // 사이드바 스크롤 스타일
      sidebarOps: {}
    }
  },
  props: {
    menus: {
      type: Array
    }
  },
  watch: {
    // 사이드 유무에 따라 body에 스크롤 막는 클래스 넣어주기
    '$store.state.menu.flag.asideVisiable': function(newValue, oldValue) {
      let bodyElement = document.getElementById('app')
      if (newValue === true) {
        bodyElement.classList.remove('not_scroll')
      } else {
        bodyElement.classList.add('not_scroll')
      }
    }
  },
  created() {
    this.scrollOps()
  },
  methods: {
    handleOpen(key, keyPath) {
      // console.log(key, keyPath)
    },
    handleClose(key, keyPath) {
      // console.log(key, keyPath)
    },
    handleSelect(key, keyPath) {
      if (key === 'collapse-button') return
      // mobile일 경우 click 처리가 안되어서 이곳에서 처리
      this.$router.push(key)
      this.$store.dispatch('ToggleAsideMenuVisiable')
    },
    toggleSideMenu() {
      this.$store.dispatch('ToggleAsideMenuVisiable')
    },
    changeLocale(command) {
      store.dispatch('SetLocale', command)
    },
    scrollOps() {
      this.sidebarOps = getScrollOption()
    }
  }
}
</script>

<style scoped>
</style>
