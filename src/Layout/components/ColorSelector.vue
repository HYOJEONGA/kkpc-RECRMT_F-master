<template>
  <el-popover
    ref="colorPopover"
    placement="bottom-end"
    trigger="click"
    :append-to-body="true"
    :visible-arrow="false"
    popper-class="color-selector-popover-dropdown"
  >
    <div class="color-selector-panel-inner">
      <div v-if="changeThemeMode" class="mode-row">
        <span class="mode-label">화면 모드</span>
        <el-button-group>
          <el-button size="mini" :type="themeMode === 'light' ? 'primary' : 'default'" @click="setThemeMode('light')">일반</el-button>
          <el-button size="mini" :type="themeMode === 'dark' ? 'primary' : 'default'" @click="setThemeMode('dark')">다크</el-button>
        </el-button-group>
      </div>
      <el-divider v-if="changeThemeMode" class="panel-divider"></el-divider>
      <span v-if="changeThemeMode" class="mode-label accent-label">포인트 컬러</span>
      <el-button-group class="color-swatches">
        <el-button
          v-for="color in colors"
          :key="`color_${color.id}`"
          @click="changeColor(color)"
          class="color_btn rounded p-0 border-0 rounded"
          :class="`${color.mainColorClass} hover:${color.mainColorClass}`"
        ></el-button>
      </el-button-group>
    </div>
    <button
      slot="reference"
      type="button"
      class="color_box_btn py-0 px-0 border-0 text-white rounded vertical_box focus:outline-none el-icon-picture relative"
      :class="applyColorSelector"
      title="화면 모드·테마 색"
    ></button>
  </el-popover>
</template>

<script>
export default {
  name: 'ColorSelector',
  props: {
    colors: Array,
    selectedColor: String,
    changeUiColor: Function,
    themeMode: {
      type: String,
      default: 'light'
    },
    changeThemeMode: {
      type: Function,
      default: null
    }
  },
  data() {
    return {
      color: this.selectedColor
    }
  },
  watch: {
    selectedColor(val) {
      this.color = val
    }
  },
  computed: {
    applyColorSelector() {
      const id = this.selectedColor || this.color
      const currentColorObject = _.find(this.colors, { id })
      return (currentColorObject && currentColorObject.mainColorClass) || 'color_03'
    }
  },
  methods: {
    setThemeMode(mode) {
      if (typeof this.changeThemeMode === 'function') {
        this.changeThemeMode(mode)
      }
    },
    changeColor(type) {
      this.color = type.id
      this.changeUiColor(type)
      const pop = this.$refs.colorPopover
      if (pop && typeof pop.doClose === 'function') {
        pop.doClose()
      }
    }
  }
}
</script>

<style scoped>
.color-selector-panel-inner {
  padding: 2px 0;
  text-align: left;
}
.mode-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.mode-label {
  font-size: 11px;
  color: #64748b;
}
.accent-label {
  display: block;
  margin-bottom: 6px;
}
.panel-divider {
  margin: 8px 0;
}
.color-swatches {
  flex-wrap: wrap;
}
.color_btn {
  min-width: 22px;
  height: 22px;
}
</style>

<!-- append-to-body 팝업: 헤더 overflow 위로 올리고 클릭 영역 보장 -->
<style>
.color-selector-popover-dropdown {
  z-index: 5000 !important;
  padding: 10px 12px !important;
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.15) !important;
}
</style>
