<template>
  <div
    :class="kind ? 'block' : 'hidden'"
    :style="`z-index: ${zIndex};`"
    v-if="visible"
    class="popup_bg fixed inset-0"
  >
    <div class="m-auto" :class="`${widths.widthM} lg:${widths.widthLg} xl:${widths.widthXl}`">
      <div
        class="error mt-16 popup_box rounded-lg border border-solid w-full"
        :class="`lg:mt_${marginTop}px`"
      >
        <div class="flex popup_header h-16 leading-loose text-white text-xl p-3">
          <div class="w-5/6 text-left">{{title}}</div>
          <div class="w-1/6 text-right">
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white focus:outline-none"
            ></button>
          </div>
        </div>
        <div class="w-full bg-white text-left rounded-b-lg static bottom-0 long_con_h">
          <vue-scroll :ops="options">
            <div
              class="simple_popup_body rounded-b-lg bg-white text-left"
              :class="`max_height_${maxHeight}`"
            >
              <div :class="contentPadding">
                <slot>
                  <p class="flex">
                    <i
                      class="h-6 w-6 rounded-full border-2 border-solid relative overflow-hidden mr-2"
                    ></i>
                    {{content}}
                  </p>
                </slot>
              </div>
            </div>
          </vue-scroll>
          <p
            v-if="yesBtn || noBtn"
            class="popup_body rounded-b-lg p-4 text-right border-t border-solid"
          >
            <slot name="footer">
              <button
                v-if="yesBtn"
                @click="handleWrapperClick(kind, 'yes')"
                class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
              >{{yesBtn}}</button>
              <button
                v-if="noBtn"
                @click="handleWrapperClick(kind)"
                class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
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
  name: 'ErrorPopup',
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
          widthM: 'w-4/5',
          widthLg: 'w-2/5',
          widthXl: 'w-1/3'
        }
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
        return '80' // px 단위
      }
    },
    maxHeight: {
      type: String,
      require: false,
      default() {
        return '160' // px 단위
      }
    },
    contentPadding: {
      type: String,
      require: false,
      default() {
        return 'p-8'
      }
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
      error: false,
      options: {}
    }
  },
  created() {
    this.scrollOps()
  },
  mounted() {
    if (this.inBody) {
      document.body.appendChild(this.$el)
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
  }
}
</script>

<style lang="less" scoped>
.block {
  animation: fadein 0.5s;
  -webkit-animation: fadein 0.5s;
  -ms-animation: fadein 0.5s;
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
