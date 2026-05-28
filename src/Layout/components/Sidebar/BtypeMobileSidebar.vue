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
      <el-menu-item index="collapse-button" class="overflow-hidden menu_txt">
        <ul class="w-1/2 util">
          <li>
            <router-link to="/logout">{{ $t('logout') }}</router-link>
          </li>
          <!-- <li>
            <router-link to="/">{{ $t('Help') }}</router-link>
          </li>-->
        </ul>
        <div class="w-1/2 flex">
          <div class="w-3/4 relative">
            <!-- <ul class="util sub_util absolute right-0">
              <li class="bell">
                <el-badge :value="2">
                  <router-link to="/" class="el-icon-bell"></router-link>
                </el-badge>
              </li>
              <li class="drop_box">
                언어변환
                <el-dropdown trigger="click" @command="changeLocale">
                  <span class="el-dropdown-link" :class="$t('i18n-btn')"></span>
                  <el-dropdown-menu slot="dropdown" class="drop_down_ui">
                    <el-dropdown-item
                      v-for="locale in locales"
                      :key="'drop_'+locale.id"
                      :command="locale.id"
                    >{{ locale.name }}</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </li>
            </ul>-->
          </div>
          <el-radio-group @change="toggleSideMenu" class="w-1/4 text-right">
            <el-radio-button :label="true">
              <span class="icon_close">
                <img src="../../../assets/image/mobile/icon_close.png" alt="전체메뉴 닫기">
              </span>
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
      locales: envs.framework.supportLocales,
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
