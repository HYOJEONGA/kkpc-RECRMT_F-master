<template>
  <div id="app">
    <Layout-mobile v-if="mobileMode"/>
    <layout-pc v-else/>
    <error-confirm v-show="isLoaded"/>
    <common-confirm-box v-show="isLoaded"/>
    <iframe id="downloader" class="hidden" src frameborder="0"></iframe>
  </div>
</template>

<script>
import envs from './envs'
import store from '@/store'
import router from '@/router'
import localStore from '@/utils/localStore'
import { isMobile } from '@/utils/check'
import { getToken } from '@/utils/token'
import ErrorConfirm from '@/components/global/ErrorConfirm'
import CommonConfirmBox from '@/components/global/Confirm'
import _ from 'lodash'

// 차후 템플릿이 추가 구성하면, 이곳에서 분기하게 구성
var LayoutPc = ''
var LayoutMobile = ''

// 유틸리티에서 사용자가 정의한 테마 정보를 가져온다.
var localPCTheme = localStore.get(envs.systemId + 'pc-theme')
var localMobileTheme = localStore.get('mobile-theme')

// 사용자가 정의한 테마가 없을 경우 envs에 정의된 값을 가져온다.
if (!localPCTheme) {
  localPCTheme = envs.framework.template.pc
}
if (!localMobileTheme) {
  localMobileTheme = envs.framework.template.mobile
}
store.dispatch('SetTheme', { type: 'pc', theme: localPCTheme })
store.dispatch('SetTheme', { type: 'mobile', theme: localMobileTheme })

var target = ''
target = _.find(envs.framework.template.pcThemes, { id: localPCTheme })
if (target) {
  LayoutPc = target.component
} else {
  LayoutPc = () => import('@/Layout/PC')
}

target = _.find(envs.framework.template.mobileThemes, { id: localMobileTheme })
if (target) {
  LayoutMobile = target.component
} else {
  LayoutMobile = () => import('@/Layout/Mobile')
}

export default {
  name: 'App',
  components: {
    LayoutPc,
    LayoutMobile,
    ErrorConfirm,
    CommonConfirmBox
  },
  data() {
    return {
      mobileMode: false,
      isLoaded: false
    }
  },
  created() {
    this.mobileMode = isMobile() && envs.framework.template.useMobile
    // Message가 모바일에서 z-index 문제로 출력이 보이지 않는 이슈 처리
    if (this.mobileMode) {
      $('.body_scroll').addClass('mobile_message')
    }
    // 인증 처리 로직 구간
    let param = jglib.getUrlParams()
    let token = getToken()
    // console.log('param:', param, location.hash)
    // console.log('ssokey:', decodeURIComponent(param.ssokey))
    if (param.ssokey) {
      // 그룹웨어에서 ssokey 값을 부여한 경우 세션을 생성해야한다.
      store
        .dispatch('LoginBySSO', decodeURIComponent(param.ssokey))
        .then(() => {
          store.dispatch('GetMenus', this.mobileMode)
          let home = '/ess'
          // 사원하위그룹이 10일 경우 mss 우선 노출(임원)
          if (this.$store.state.user.userInfo.PERSK === '10') {
            home = '/mss'
          }
          if (this.mobileMode) {
            home = '/mobile'
          }
          router.replace(home)
        })
        .catch(() => {
          // 실패할 경우, login으로 이동 혹은 자동 로그아웃
          if (!token) {
            router.replace('/login')
          } else {
            router.replace('/logout')
          }
        })
    } else {
      // Token 값을 기준으로 로그인 여부를 확인한다.
      // Store에 토큰 값이 없으면 로그인 화면으로 이동한다.
      // 참고: 토큰 값은 쿠키에 저장됨
      if (!token) {
        router.replace('/login')
        return
      }

      // 새로고침 시 Token·세션 캐시(1시간) 또는 /account/session 으로 userInfo 복원
      store.dispatch('SetUserInfo').then(() => {
        store.dispatch('GetMenus', this.mobileMode)
      }).catch(() => {
        router.replace('/login')
      })
    }

    // IE 전용의 URL 변경 처리 기능
    if ('-ms-scroll-limit' in document.documentElement.style && '-ms-ime-align' in document.documentElement.style) {
      // detect it's IE11
      window.addEventListener(
        'hashchange',
        event => {
          var currentPath = window.location.hash.slice(1)
          if (this.$route.path !== currentPath) {
            this.$router.push(currentPath)
          }
        },
        false
      )
    }
  },
  mounted() {
    setTimeout(() => {
      this.isLoaded = true
    }, 200)
  }
}
</script>

<style lang="less">
</style>
