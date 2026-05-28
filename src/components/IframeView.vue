<template>
  <div class="uiframe_box">
    <!-- 타이틀 -->
    <div class="uiframe_tlt_pnl_line mb-4">
      <div class="w-full text-left">
        <h3 class="uiframe_tlt_pnl text-lg">Iframe View</h3>
      </div>
    </div>
    <div v-if="!propsUrl" class="text-lg text-gray-500 py-2">
      <i class="el-icon-warning mr-2"></i>
      {{$t('iframe.lable.iframe-area')}}
    </div>
    <iframe
      v-if="!reloadFlag && propsUrl"
      :src="propsUrl"
      width="100%"
      height="600px"
      frameborder="0"
    ></iframe>
  </div>
</template>

<script>
export default {
  naeme: 'IframeView',
  props: {
    propsUrl: String
  },
  data() {
    return {
      iframeUrl: '',
      reloadFlag: false
    }
  },
  methods: {
    iframeRefresh() {
      this.reloadFlag = true
      this.$nextTick(() => {
        this.reloadFlag = false
      })
    }
  }
}
</script>

<style lang="less" scoped>
</style>
