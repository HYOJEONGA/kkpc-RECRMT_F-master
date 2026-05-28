<template>
  <div>
    <video ref="videoPlayer" class="video-js" controls></video>
  </div>
</template>

<script>
import videojs from 'video.js'
import 'videojs-overlay/dist/videojs-overlay.js'
import 'video.js/dist/video-js.css'
import 'videojs-overlay/dist/videojs-overlay.css'

export default {
  name: 'VideoPlayer',
  props: {
    options: {
      type: Object,
      default() {
        return {}
      }
    },
    overlays: {
      type: Array,
      default() {
        return []
      }
    },
    markers: {
      type: Array,
      default() {
        return []
      }
    }
  },
  components: {},
  data() {
    return {
      player: null
    }
  },
  created() {},
  mounted() {},
  computed: {},
  watch: {
    'options.sources'(value) {
      if (value.length > 0) {
        this.init()
      }
    }
  },
  methods: {
    init() {
      // 플레이어 생성
      this.player = videojs(
        this.$refs.videoPlayer,
        this.options,
        function onPlayerReady() {
          console.log('onPlayerReady', this)
        }
      )

      this.player.fluid(true)

      // 비디오 데이터가 로드되면 오버레이와 마크 정보를 설정한다.
      this.player.on('loadeddata', v => {
        this.setOverlays()
        this.setMarkers()
      })

      // 플레이어 사이즈가 변경되면 오버레이 위치를 다시 설정한다.
      this.player.on('playerresize', v => {
        this.setOverlays()
      })
    },
    // 오버레이를 세팅한다.
    setOverlays() {
      this.player.overlay({
        showBackground: false,
        overlays: this.transOverlays(this.overlays)
      })
    },
    transOverlays(overlays) {
      let transed = []
      overlays.forEach(o => {
        let x1 = parseInt(
          (o.positionX1 * this.player.currentWidth()) / o.originWidth
        )
        let y1 = parseInt(
          (o.positionY1 * this.player.currentHeight()) / o.originHeight
        )
        let x2 = parseInt(
          (o.positionX2 * this.player.currentWidth()) / o.originWidth
        )
        let w = x2 - x1
        let overlay = {
          start: o.start,
          end: o.end,
          content:
            '<div class="overlay_box" style="left:' +
            x1 +
            'px; top:' +
            y1 +
            'px; width:' +
            w +
            'px; height:' +
            w +
            'px;"><div class="tag">' +
            o.tag +
            '</div></div>'
        }
        transed.push(overlay)
      })
      return transed
    },
    // 마커를 세팅한다.
    setMarkers() {
      var progressControl = document.getElementsByClassName(
        'vjs-progress-control vjs-control'
      )[0]
      let duration = this.player.duration()
      for (let i = 0; i < this.markers.length; i++) {
        let start = (this.markers[i].start / duration) * 100
        let end = (this.markers[i].end / duration) * 100
        var div = document.createElement('div')
        div.className = 'markers'
        div.style.left = start + '%'
        div.style.width = end - start + '%'
        progressControl.appendChild(div)
      }
    }
  },
  beforeDestroy() {
    // 플레이어를 제거한다.
    if (this.player) {
      this.player.dispose()
    }
  }
}
</script>

<style>
.markers {
  position: absolute;
  height: 30px;
  background: yellow;
}
.overlay_box {
  position: absolute;
  border: 3px solid blue;
}
.overlay_box .tag {
  background: blue;
  color: #fff;
  padding: 3px 5px;
  position: absolute;
  bottom: -30px;
  left: -3px;
}
</style>
