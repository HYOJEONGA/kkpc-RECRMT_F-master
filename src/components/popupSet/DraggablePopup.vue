<template>
  <div :style="`z-index: ${zIndex};`" :class="getPopupPosition" v-if="visible">
    <div class>
      <div
        class="m-auto mobile_size"
        :class="`draggable_width_${widthLg} draggable_height_${heightLg}`"
      >
        <div class="draggable popup_box w-full h-full">
          <div class="flex popup_header h-16 leading-loose text-white text-xl p-3">
            <div class="w-5/6 text-left">{{title}}</div>
            <div class="w-1/6 text-right">
              <button
                @click="handleWrapperClick(kind)"
                class="el-icon-close text-white focus:outline-none"
              ></button>
            </div>
          </div>
          <div
            class="simple_popup_body w-full bg-white text-left static long_con_top bottom-0 long_con_h draggable_content_border"
          >
            <div :class="yesBtn || noBtn ? 'content_box_h' : 'h-full'">
              <div
                :class="isMobile ? (yesBtn || noBtn ? 'content_box_m_h' : '') : ''"
                class="h-full"
              >
                <div :class="`${boxPX} ${boxPY}`" class="h-full">
                  <div :class="uiframeBox ? 'uiframe_box' : ''" class="h-full px-2">
                    <vue-scroll :ops="options">
                      <div class="mr-4 pl-2 content_h content_h_auto">
                        <slot>
                          <p>{{content}}</p>
                        </slot>
                      </div>
                    </vue-scroll>
                  </div>
                </div>
              </div>
            </div>
            <p
              v-if="yesBtn || noBtn"
              class="static w-full text-right px-4 bottom-0 popup_body height_50 mobile_footer"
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
  </div>
</template>

<script>
import { getScrollOption } from '@/utils/scroll'
import { isMobile } from '@/utils/check'

export default {
  name: 'DraggablePopup',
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
    draggable: {
      type: String,
      require: false
    },
    content: {
      type: String,
      require: false
    },
    widthLg: {
      type: String,
      require: false,
      default() {
        return '350'
      }
    },
    heightLg: {
      type: String,
      require: false,
      default() {
        return '400'
      }
    },
    zIndex: {
      type: Number,
      require: false,
      default() {
        return 99999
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
      isMobile: isMobile()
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
  computed: {
    getPopupPosition() {
      return this.isMobile ? 'draggable_popup_mobile' : ''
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
.height_50 {
  height: 50px;
}
@responsive {
  .content_box_h {
    height: calc(100% - 50px);
  }
  .content_box_h_lg {
    height: 100%;
  }
  .content_box_m_h {
    height: calc(100vh - 64px - 50px);
  }
  .content_h {
    max-height: calc(100vh - 100px - 46px);
  }
  .content_h_auto {
    height: auto;
  }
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
