<template>
  <div v-if="$store.state.ui.applyModalView" class="pop-loading-section w-screen h-screen">
    <div class="pop-loading">
      <div>
        <i class="el-icon-loading text-5xl"></i>
        <p class="mt-4 text-xl">기안 팝업 출력 중입니다.</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PopLoading',
  data() {
    return {}
  }
}
</script>

<style lang="less" scoped>
.pop-loading-section {
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.7);
  position: absolute;
  z-index: 100001;

  .pop-loading {
    position: fixed;
    color: white;
    // width: 150px !important;
    width: 100% !important;
    height: 130px !important;
    top: calc((100vh - 130px) / 2) !important;
    // left: calc((100% - 150px) / 2) !important;
    z-index: 110000;
  }
}
</style>
