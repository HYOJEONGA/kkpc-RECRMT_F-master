<template>
  <el-container>
    <el-header style="height: 50px;" class="px-5 w-full">
      <h1>
        <router-link to="/" :class="[kkpcGroupCI]">금호석유화학그룹</router-link>
      </h1>
      <ul class="top_nav flex list-none p-0 overflow-hidden absolute">
        <li>
          <button type="button" @click="toggleSideMenu">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              class="hamburger_svg text-gray-800 fill-current"
            >
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"></path>
            </svg>
          </button>
        </li>
      </ul>
    </el-header>
    <div v-if="!this.$store.state.menu.flag.asideVisiable" class="bg"></div>
    <MobileSidebar :menus="menus"/>
    <!-- 즐겨찾기 사이드 메뉴 -->
    <MobileBookMarkSidebar
      v-if="this.$store.state.menu.flag.myMenuVisible"
      @close="MobileBookMarkSidebar"
    />
    <el-container class="mobile_content">
      <el-main>
        <router-view/>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import store from '@/store'
import MobileBookMarkSidebar from '../components/MobileBookMarkSidebar.vue'
import MobileSidebar from '../components/Sidebar/MobileSidebar'
import { saveMyMenu } from '@/api/common/user'
import Message from '@/utils/message'

export default {
  name: 'Mobile',
  components: {
    MobileBookMarkSidebar,
    MobileSidebar
  },
  data() {
    return {
      bookMarkMenuInfo: [], // 북마크 저장시 사용할 현재 메뉴 정보
      sideBookMarkMenu: false, // 초기 side 북마크 값
      bookMark: false // 북마크 별 초기 값
    }
  },
  watch: {
    // 현재 화면 path 가 변경될 경우 실행되는 함수
    '$store.state.log.path'(newVal) {
      // 선택된 메뉴가 변경될 경우 bookmark 정보 재셋팅
      // 마이 메뉴 리스트에서 현재 화면 path 가 존재하는지 확인한다.
      var bookMarkMenu = this.$store.state.user.myMenu.find(menuItem => {
        return menuItem.href === newVal
      })
      if (bookMarkMenu) {
        // 존재할 경우 북마크 별 칠해준다.
        this.bookMark = true
      } else {
        // 존재하지 않으면 북마크 별 비워준다.
        this.bookMark = false
      }
    }
  },
  computed: {
    menus() {
      return this.$store.state.menu.treeMenus
    },
    // 로고 클래스
    kkpcGroupCI() {
      let kkpcGroup = this.$store.state.user.userInfo.BUKRS
      if (kkpcGroup === '1000') {
        return 'ci_ko'
      } else if (kkpcGroup === '2000') {
        return 'pnb_ci'
      } else if (kkpcGroup === '3000') {
        return 'mitsui_ci'
      } else if (kkpcGroup === '4000') {
        return 'polychem_ci'
      } else if (kkpcGroup === '5000') {
        return 'kt_ci'
      } else if (kkpcGroup === '6000') {
        return 'tnl_ci'
      }
      return ''
    }
  },
  mounted() {},
  methods: {
    handleOpen(key, keyPath) {},
    handleClose(key, keyPath) {},
    toggleSideMenu() {
      this.$store.dispatch('ToggleAsideMenuVisiable')
    },
    // 즐겨찾기 선택했을때 별모양 체크 여부
    toggleBookMark() {
      this.bookMark = !this.bookMark // 북마크의 값을 반전시켜준다.
      // 현재 메뉴 정보를 전체 메뉴에서 찾아온다
      this.bookMarkMenuInfo = _.cloneDeep(
        this.$store.state.menu.menus.find(menuItem => {
          return menuItem.href === this.$store.state.log.path
        })
      )
      // 북마크 값이 true 이면
      if (this.bookMark) {
        // 추가하는 메뉴는 무조건 1레벨로 추가한다.
        this.bookMarkMenuInfo.menulevel = 1
        this.bookMarkMenuInfo.prnt_menu_id = '#'
        // 마이메뉴 상에서 생성된 메뉴와 구분하기 위한 데이터 셋팅
        this.bookMarkMenuInfo['node_type'] = 'M'
        let bookMarkSaveData = {
          created: [],
          retrieveData: { userId: this.$store.state.user.userId }
        } // 신규로 마이메뉴 추가
        bookMarkSaveData.created.push(this.bookMarkMenuInfo)
        saveMyMenu(bookMarkSaveData)
          .then(res => {
            this.getMyMenu()
            Message.success('즐겨찾기 메뉴가 추가되었습니다.') // 성공시 메시지를 표시한다.
          })
          .catch(() => {
            this.bookmark = !this.bookMark // API 에러시 북마크 상태 원래대로 되돌림
            Message.err('잠시 후 다시 시도해주세요.') // API 에러시 메시지를 표시한다
          })
      } else {
        // 북마크 값이 false 이면
        let bookMarkSaveData = {
          deleted: [],
          retrieveData: { userId: this.$store.state.user.userId }
        } // 기존에 존재하던 마이메뉴 삭제
        bookMarkSaveData.deleted.push(this.bookMarkMenuInfo)
        saveMyMenu(bookMarkSaveData)
          .then(res => {
            Message.success('즐겨찾기 메뉴가 삭제되었습니다.') // 성공시 메시지를 표시한다
          })
          .catch(() => {
            this.bookmark = !this.bookMark // API 에러시 북마크 상태 원래대로 되돌림
            Message.err('잠시 후 다시 시도해주세요.') // API 에러시 메시지를 표시한다
          })
      }
    },
    // 즐겨찾기 리스트 선택했을 때 사이드 메뉴 노출 여부
    bookMarkSideMenu() {
      store.dispatch('ToggleMyMenuVisible')
    },
    // 화면 로드시 초기 북마크 셋팅 함수
    setBookMarkStar() {
      // store 내 myMenu 리스트에 현재 화면이 있는지 체크한다.
      var bookMarkMenu = this.$store.state.user.myMenu.find(menuItem => {
        return menuItem.href === this.$store.state.log.path
      })
      if (bookMarkMenu) {
        // 현재 화면이 myMenu 에 속한 화면이면
        this.bookMark = true // 북마크 별을 칠해준다.
      } else {
        // myMenu에 속한 화면이 아니면
        this.bookMark = false // 북마크 별을 해제해준다.
      }
    },
    getMyMenu() {
      // myMenuList 를 조회하는 함수
      store.dispatch('GetMyMenu', store.state.user.userId).then(() => {
        this.setBookMarkStar() // myMenuList 조회가 성공하면, 현재 화면에 대한 bookMark 셋팅을 해준다.
      }).catch(() => {})
    },
    // 모바일 즐겨찾기 사이드바 닫기
    MobileBookMarkSidebar(result) {
      this.$store.state.menu.flag.myMenuVisible = false
    }
  }
}
</script>

<style lang="less">
@import '../../assets/m_main.less';

@tailwind base;
@tailwind components;
@tailwind utilities;

#app {
  font-family: 'Malgun Gothic', 'Dotum', 'Gulim', Arial, Helvetica, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  width: 100%;
}

.mobile_content {
  min-height: 500px;
}
</style>
