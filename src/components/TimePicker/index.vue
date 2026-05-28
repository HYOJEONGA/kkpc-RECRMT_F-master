<template>
  <div class="w-full">
    <input
      :value="value"
      type="text"
      ref="timePicker"
      class="uiframe_txt w-full text-center time_picker_h"
      @input="updateTime"
      :placeholder="placeholder"
      :disabled="disabled"
    >
  </div>
</template>

<script>
import './timepicker.js'
import './timepicker.css'

export default {
  name: 'TimePicker',
  props: {
    value: String,
    disabled: Boolean,
    'picker-options': {
      type: Object,
      default() {
        return {}
      }
    },
    placeholder: {
      type: String,
      default() {
        return '00:00'
      }
    }
  },
  mounted() {
    let option = {
      timeFormat: 'H:i',
      forceRoundTime: true
    }
    // 부모에서 온 옵션 데이터
    let pOption = this.pickerOptions

    // 범위 지정 내역 처리
    if (pOption.start) option.minTime = pOption.start
    if (pOption.end) option.maxTime = pOption.end
    if (pOption.timeFormat) option.timeFormat = pOption.timeFormat
    if (pOption.step) option.step = pOption.step

    $(this.$refs.timePicker).timepicker(option)
    $(this.$refs.timePicker).on('change', () => {
      this.updateTime()
    })
  },
  watch: {
    value(newValue, oldValue) {
      this.$refs.timePicker.value = newValue
      this.updateTime(true)
    }
  },
  methods: {
    updateTime(isHold) {
      let check = /[^0-9:]/.exec(this.$refs.timePicker.value)
      if (check) {
        // 문자열이 있을 경우 모두 제거
        this.$refs.timePicker.value = ''
      }
      if (check) throw new Error('문자열이 존재합니다. 00:00 포맷으로 입력하세요')
      if (isHold) return
      this.$emit('input', this.$refs.timePicker.value)
      this.$emit('change', this.$refs.timePicker.value)
    }
  },
  beforeDestroy() {
    $(this.$refs.timePicker).off('change')
    $(this.$refs.timePicker).timepicker('remove')
  }
}
</script>

<style lang="less" scoped>
.time_picker_css {
  .time_picker_h {
    height: 2rem;
    line-height: 1;
    margin-top: calc(2px / 2);
    &:disabled {
      background: none;
      border: none;
      opacity: 1;
    }
  }
}
</style>
