<template>
  <div
    :class="kind ? 'block' : 'hidden'"
    :style="`z-index: ${zIndex};`"
    v-if="visible"
    class="popup_bg fixed inset-0"
  >
    <div
      class="bg-white m-auto"
      :class="`${widths.widthM} lg:${widths.widthLg} xl:${widths.widthXl}`"
    >
      <div class="modal popup_box w-full mt-24">
        <div class="flex popup_header h-16 leading-loose text-white text-xl p-3">
          <div class="w-5/6 text-left">{{title}}</div>
          <div class="w-1/6 text-right">
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white focus:outline-none"
            ></button>
          </div>
        </div>
        <div class="simple_popup_body px-8 py-12 bg-white text-left">
          <div class="uiframe_box p-6 mb-6">
            <slot>
              <p>{{content}}</p>
            </slot>
          </div>
          <p
            v-if="yesBtn"
            class="popup_body text-right pt-6 border-t border-solid uiframe_border_color"
          >
            <button
              @click="handleWrapperClick(kind, 'yes')"
              class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
            >{{yesBtn}}</button>
            <button
              @click="handleWrapperClick(kind)"
              class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
            >{{noBtn}}</button>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ModalPopup',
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
      modal: false
    }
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
