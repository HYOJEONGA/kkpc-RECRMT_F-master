<template>
  <!-- 해더, 푸터, 메뉴 등 레이아웃 구성 없이 페이지만 출력되는 테마 -->
  <div :class="color">
    <vue-scroll :ops="options">
      <div class="w-full">
        <div class="mt-2">
          <!-- <router-view></router-view> -->
          <div class="uiframe_box">
            <viewer class="text-left table_thead_none" ref="viewer" v-model="viewerContent"/>
          </div>
        </div>
      </div>
    </vue-scroll>
  </div>
</template>

<script>
import 'codemirror/lib/codemirror.css'
import { Viewer } from '@/components/editor'
import envs from '@/envs'
import jglib from '@/utils/jglib'
import { getScrollOption } from '@/utils/scroll'
import axios from 'axios'

export default {
  name: 'HrViewer',
  components: {
    Viewer
  },
  data() {
    return {
      locales: envs.framework.supportLocales,
      options: {},
      color: 'default', // 사용하는 기본 컬러값을 셋팅해야 합니다. 사용되는 Layout 타입에 맞춰 재 변경 바랍니다.
      viewerContent: ''
    }
  },
  created() {
    this.scrollOps()
  },
  computed: {
    request() {
      let baseUrl = envs.buildUrl

      // axios를 셋팅
      if (process.env.NODE_ENV === 'development') {
        // 개발 환경일 경우 API위치를 셋팅한 곳으로 정의한다.
        baseUrl = `/${envs.framework.localReverseProxy.prefix}`
        baseUrl = baseUrl + envs.devUrl
      }

      return axios.create({
        baseURL: baseUrl,
        timeout: 60000 // timeout은 5초로 설정
      })
    }
  },
  mounted() {
    let html = `조회된 내용이 없습니다.`
    let params = jglib.getUrlParams()

    this.request({
      url: `/api/common/apply/detail`,
      method: 'get',
      params
    }).then(res => {
      try {
        html = res.data.dataSet.CONTENTS
      } catch (e) {
        console.error('[Viewer ERR]', e)
      } finally {
        this.viewerContent = html
      }
      // if (res && res.data && res.data.dataSet) {
      //   html = res.data.dataSet.CONTENTS
      // }
      // this.viewerContent = html
    }).catch(() => {})
  },
  methods: {
    scrollOps() {
      this.options = getScrollOption()
    }
  }
}
</script>

<style lang="less">
@import '../../assets/main.less';

@tailwind base;
@tailwind components;
@tailwind utilities;

#app {
  font-family: 'Malgun Gothic', 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  width: 100%;
}
</style>
