<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">VideoOverlay</h2>
    </div>
    <!-- 메뉴 설명 -->
    <div class="w-full">
      <div class="text-left bg-grey-lighter">
        <div class="px-2 py-3">
          <i class="el-icon-info"></i>
          {{$t('video.lable.video-overlay')}}
        </div>
      </div>
    </div>
    <div class="video_box">
      <video-player :options="videoOptions" :overlays="overlays" :markers="markers"></video-player>
    </div>
  </div>
</template>

<script>
import VideoPlayer from '@/components/videoPlayer/VideoPlayer.vue'
import { retrieveData } from '@/api/common/videoOverlay'

export default {
  name: 'VideoOverlay',
  components: {
    VideoPlayer
  },
  data() {
    return {
      videoOptions: {
        autoplay: true,
        sources: []
      },
      overlays: [],
      markers: []
    }
  },
  created() {},
  mounted() {
    this.initPlayerData()
  },
  computed: {},
  watch: {},
  methods: {
    initPlayerData() {
      this.retrieveData()
    },
    // 오버레이 정보를 생성한다.
    retrieveData() {
      retrieveData().then(response => {
        this.videoOptions.sources.push(response.source)
        this.overlays = response.overlays
        this.markers = response.markers
      }).catch(() => {})
    }
  },
  beforeDestroy() {}
}
</script>

<style lang="less">
.video_box {
  width: 100%;
}
</style>
