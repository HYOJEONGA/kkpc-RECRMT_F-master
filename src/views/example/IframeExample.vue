<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full text-left mb-2">
      <h2 class="uiframe_tlt_page">Iframe Example</h2>
    </div>
    <!-- url 입력 영역 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line mb-4">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl text-lg">Iframe Components</h3>
        </div>
      </div>
      <!-- url input -->
      <div class="flex flex-wrap">
        <div class="w-full mt-4">
          <div class="flex flex-wrap">
            <div class="flex flex-wrap w-full lg:w-5/6">
              <!-- label -->
              <div class="w-full lg:w-32 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">URL</span>
                </label>
              </div>
              <!-- input type="text" -->
              <div class="w-full lg:w-4/5">
                <input
                  type="text"
                  class="uiframe_txt w-full"
                  v-model="url"
                  placeholder="http:// or https:// 으로 시작해주세요."
                  @keyup.enter="iframeUrl"
                >
                <p class="text-left text-red px-2 py-4" v-if="initFlag">{{ urlMessage }}</p>
              </div>
            </div>
            <!-- button -->
            <div class="w-full lg:w-1/6 text-right btn_vrtcl_align">
              <button type="button" class="uiframe_btn btn_con_clr1" @click="iframeUrl">GO</button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- iframe 영역 -->
    <iframe-view ref="ifr" :propsUrl="propsUrl"/>
  </div>
</template>

<script>
import IframeView from '@/components/IframeView'
import { isUrl } from '@/utils/check'

export default {
  name: 'IframeExample',
  components: {
    IframeView
  },
  data() {
    return {
      url: '', // 입력한 url
      propsUrl: '', // 넘겨줄 url
      initFlag: false, // 참, 거짓으로 정규식 문구 보여짐
      urlMessage: '' // 정규식 체크 메시지
    }
  },
  methods: {
    iframeUrl() {
      this.initFlag = true
      if (this.url === '') {
        // url이 비어있을 때
        this.urlMessage = this.$t('common.mag.please-url')
      } else if (!isUrl(this.url)) {
        // url이 정규식에 어긋날때
        this.urlMessage = this.$t('common.mag.only-url-form')
      } else if (this.url === this.propsUrl) {
        // 이미 넘겨준 url과 재작성한 url이 같을때
        this.initFlag = false
        this.$refs.ifr.iframeRefresh()
      } else {
        this.initFlag = false
        this.propsUrl = this.url
      }
    }
  }
}
</script>

<style lang="less" scoped>
</style>
