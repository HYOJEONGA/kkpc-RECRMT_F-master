<template>
  <div>
    <content-popup
      :visible="true"
      @close="closeSignpad"
      kind="contents"
      title="서명"
      content="서명란입니다."
      yesBtn="서명"
      noBtn="취소"
      :widths="options.widths"
      :heights="options.heights"
      :boxPX="options.boxPX"
      :boxPY="options.boxPY"
      :uiframeBox="true"
    >
      <div>
        <canvas id="signpad" ref="signpad"></canvas>
      </div>
      <!-- 버튼 커스텀 시 slot으로 사용 -->
      <div slot="footer">
        <p class="popup_body text-right">
          <button
            @click="closeSignpad(true)"
            class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
          >서명</button>
          <button
            @click="closeSignpad(false)"
            class="no_btn px-5 py-2 bg-white text-gray-700 border border-solid focus:outline-none"
          >취소</button>
        </p>
      </div>
    </content-popup>
  </div>
</template>

<script>
import html2canvas from 'html2canvas' // 스크린 캡쳐 사용
import { ContentPopup } from '@/components/popupSet' // 팝업
export default {
  name: 'Signpad',
  props: {
    options: {
      type: Object,
      default: {}
    }
  },
  components: {
    ContentPopup
  },
  data() {
    return {
      signpad: null, // 필요없을 수 있음 확인필요
      context: null,
      pos: {
        drawable: false,
        x: -1,
        y: -1
      }
    }
  },
  created() {},
  mounted() {
    this.init()
  },
  computed: {},
  watch: {},
  methods: {
    init() {
      // set signpad size
      this.$refs.signpad.height = this.$refs.signpad.offsetParent.offsetHeight
      this.$refs.signpad.width = this.$refs.signpad.offsetParent.offsetWidth
      this.signpad = this.$refs.signpad
      this.context = this.signpad.getContext('2d')

      this.$refs.signpad.addEventListener('mousedown', this.initDraw)
      this.$refs.signpad.addEventListener('mousemove', this.draw)
      this.$refs.signpad.addEventListener('mouseout', this.finishDraw)
      this.$refs.signpad.addEventListener('mouseup', this.finishDraw)

      this.$refs.signpad.addEventListener('touchstart', this.initDraw)
      this.$refs.signpad.addEventListener('touchmove', this.draw)
      this.$refs.signpad.addEventListener('touchcancel', this.finishDraw)
      this.$refs.signpad.addEventListener('touchend', this.finishDraw)
    },
    initDraw(event) {
      this.context.beginPath()
      this.pos.drawable = true
      var coors = this.getPosistion(event)
      this.pos.x = coors.x
      this.pos.y = coors.y
      this.context.moveTo(this.pos.x, this.pos.y)
    },
    draw(event) {
      if (this.pos.drawable) {
        var coors = this.getPosistion(event)
        this.context.lineTo(coors.x, coors.y)
        this.pos.x = coors.x
        this.pos.y = coors.y
        this.context.stroke()
      }
    },
    finishDraw(event) {
      this.pos.drawable = false
      this.pos.x = -1
      this.pos.y = -1
    },
    getPosistion(event) {
      let eventX = event.pageX || event.touches[0].pageX
      let eventY = event.pageY || event.touches[0].pageY
      var x = eventX - $('#signpad').offset().left
      var y = eventY - $('#signpad').offset().top
      return { x: x, y: y }
    },
    closeSignpad(callback) {
      if (callback) {
        this.$emit('sign', this.$refs.signpad.toDataURL('image/png'))
      }
      this.$emit('close')
    }
  },
  beforeDestroy() {}
}
</script>

<style>
</style>
