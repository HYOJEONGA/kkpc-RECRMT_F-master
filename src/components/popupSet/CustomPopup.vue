<template>
  <div
    :class="kind ? 'block' : 'hidden'"
    :style="`z-index: ${zIndex};`"
    v-if="visible"
    class="popup_bg fixed inset-0"
  >
    <div :class="popupWidthsClass" class="m-auto w-full bg-white">
      <div class="custom popup_box w-full h-full" :class="`lg:mt_${marginTop}px`">
        <div class="flex popup_header h-16 leading-loose text-white text-xl p-3">
          <div class="w-5/6 text-left">{{title}}</div>
          <div class="w-1/6 text-right">
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white focus:outline-none"
            ></button>
          </div>
        </div>
        <div class="w-full bg-white text-left fixed lg:static long_con_top bottom-0 lg:long_con_h">
          <div class="content_h" :class="popupBodyClass">
            <vue-scroll :ops="options">
              <div class="simple_popup_body" :class="`lg:max_height_${maxHeight}`">
                <div :class="`${boxPX} ${boxPY}`">
                  <div :class="uiframeBox ? 'uiframe_box_custom_popup' : ''">
                    <slot>
                      <p>{{content}}</p>
                    </slot>
                  </div>
                </div>
              </div>
            </vue-scroll>
          </div>
          <p
            v-if="yesBtn || noBtn"
            class="absolute lg:relative w-full text-right px-4 bottom-0 popup_body height_60"
          >
            <slot name="footer">
              <button
                v-if="yesBtn"
                @click="handleWrapperClick(kind, 'yes')"
                class="yes_btn px-5 py-1 mr-3 text-white focus:outline-none"
              >{{yesBtn}}</button>
              <button
                v-if="noBtn"
                @click="handleWrapperClick(kind)"
                class="no_btn px-5 py-1 bg-white border border-solid focus:outline-none"
              >{{noBtn}}</button>
            </slot>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getScrollOption } from '@/utils/scroll'

export default {
  name: 'CustomPopup',
  props: {
    visible: {
      type: Boolean,
      require: true,
      default: false
    },
    title: {
      type: String,
      require: true
    },
    kind: {
      type: String,
      require: true
    },
    content: {
      type: String,
      require: false
    },
    widths: {
      type: Object,
      require: false,
      default() {
        return {
          widthLg: 'w-1/2',
          widthXl: 'w-2/5'
        }
      }
    },
    widthMin: {
      type: String,
      require: false,
      default() {
        return 'min_width_300'
      }
    },
    zIndex: {
      type: Number,
      require: false,
      default() {
        return 99999
      }
    },
    marginTop: {
      type: String,
      require: false,
      default() {
        return '40' // px 단위
      }
    },
    maxHeight: {
      type: String,
      require: false,
      default() {
        return '80' // px 단위
      }
    },
    boxPX: {
      type: String,
      require: false,
      default() {
        return 'px-4'
      }
    },
    boxPY: {
      type: String,
      require: false,
      default() {
        return 'py-8'
      }
    },
    uiframeBox: {
      type: Boolean,
      require: false,
      default: true
    },
    yesBtn: {
      type: String,
      require: false
    },
    noBtn: {
      type: String,
      require: false
    },
    close: Function,
    inBody: {
      type: Boolean,
      require: false,
      default: false
    }
  },
  data() {
    return {
      contents: false,
      options: {},
      customKey: '',
      firstCustom: false
    }
  },
  created() {
    this.scrollOps()
    let customKey = jglib.getUniqueKey()
    this.customKey = customKey + '-custom'
    if (this.$store.state.ui.restrictScrollTarget.length === 0) {
      this.firstCustom = true
    }
    this.$store.dispatch('PushRestrictScrollTarget', this.customKey)
  },
  mounted() {
    if (this.inBody) {
      document.body.appendChild(this.$el)
    }
  },
  computed: {
    preventScroll() {
      let last = _.last(this.$store.state.ui.restrictScrollTarget)
      return last !== this.customKey
    },
    popupBodyClass() {
      let classObj = {}
      classObj['overflow_y_hidden'] = this.preventScroll
      return classObj
    },
    popupWidthsClass() {
      let classObj = {}
      classObj[`lg:${this.widths.widthLg}`] = true
      classObj[`xl:${this.widths.widthXl}`] = true
      classObj[`min_width_${this.widthMin}`] = true
      return classObj
    }
  },
  methods: {
    handleWrapperClick(id, callback) {
      this.$emit('close', {
        id: id,
        ok: callback === 'yes'
      })
    },
    scrollOps() {
      this.options = getScrollOption()
    }
  },
  beforeDestroy() {
    this.$store.dispatch('PopRestrictScrollTarget', this.firstCustom)
  }
}
</script>

<style lang="less" scoped>
.block {
  animation: fadein 0.5s;
  -webkit-animation: fadein 0.5s;
  -ms-animation: fadein 0.5s;
}
.height_60 {
  height: 60px;
  padding-top: 10px;
  &::before {
    content: '';
    position: absolute;
    top: -1px;
    left: 0;
    margin: 0 1rem;
    width: calc(100% - 2rem);
    height: 1px;
    background: #eff3f6;
  }
}
.content_h {
  height: calc(100% - 50px);
}
@keyframes fadein {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@-webkit-keyframes fadein {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@-ms-keyframes fadein {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
