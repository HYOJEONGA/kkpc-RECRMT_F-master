<template>
  <div>
    <!-- 슬롯 팝업 : 내용부가 긴 팝업(모바일에서 전체화면으로 덮고 스크롤이 된다) -->
    <!-- Long contents -->
    <div :class="kind === 'slot_contents' ? 'block' : 'hidden'" class="popup_bg fixed inset-0">
      <div class="w-full lg:w-1/2 xl:w-2/5 m-auto lg:slot-popup-h">
        <div :class="kind" class="popup_box w-full lg:mt-24 h-full">
          <div class="popup_header h-16 leading-loose text-white text-xl p-3 text-left">
            {{title}}
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white float-right focus:outline-none"
            ></button>
          </div>
          <div
            class="simple_popup_body w-full bg-white px-8 py-12 text-left fixed lg:static slot-con-top bottom-0 lg:slot-con-h overflow-y-scroll"
          >
            <div class="p-6 mb-6 border border-solid">
              <slot>
                <p class="border-b border-solid pb-3">{{content}}</p>
                <p class="pt-2">
                  <span class="inline-block float-left mr-2">
                    <i class="float-left mr-2">&#183;</i>
                    {{selsectTitle}}
                  </span>
                  <select class="border border-solid p-2 w-full lg:w-3/5 xl:w-3/5">
                    <option
                      v-for="(select, idx) in selectList"
                      :key="'select_' + idx"
                    >{{select.label}}</option>
                  </select>
                </p>
              </slot>
            </div>
            <div class="popup_body pt-6 border-t border-solid text-right">
              <button
                @click="handleWrapperClick(kind, 'yes')"
                class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
              >{{yesBtn}}</button>
              <button
                @click="handleWrapperClick(kind)"
                class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
              >{{noBtn}}</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 넓이 두배 -->
    <div :class="kind === 'slot_contents2' ? 'block' : 'hidden'" class="popup_bg fixed inset-0">
      <div class="w-full lg:w-1/2 xl:w-3/5 m-auto lg:slot-popup-h">
        <div :class="kind" class="popup_box w-full lg:mt-24 h-full">
          <div class="popup_header h-16 leading-loose text-white text-xl p-3 text-left">
            {{title}}
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white float-right focus:outline-none"
            ></button>
          </div>
          <div
            class="simple_popup_body w-full bg-white px-8 py-12 text-left fixed lg:static slot-con-top bottom-0 lg:slot-con-h overflow-y-scroll"
          >
            <div class="p-6 mb-6 border border-solid">
              <slot>
                <p class="border-b border-solid pb-3">{{content}}</p>
                <p class="pt-2">
                  <span class="inline-block float-left mr-2">
                    <i class="float-left mr-2">&#183;</i>
                    {{selsectTitle}}
                  </span>
                  <select class="border border-solid p-2 w-full lg:w-3/5 xl:w-3/5">
                    <option
                      v-for="(select, idx) in selectList"
                      :key="'select_' + idx"
                    >{{select.label}}</option>
                  </select>
                </p>
              </slot>
            </div>
            <div class="popup_body pt-6 border-t border-solid text-right">
              <button
                @click="handleWrapperClick(kind, 'yes')"
                class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
              >{{yesBtn}}</button>
              <button
                @click="handleWrapperClick(kind)"
                class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
              >{{noBtn}}</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 모달 팝업 -->
    <div :class="kind === 'modal' ? 'block' : 'hidden'" class="popup_bg fixed inset-0">
      <div class="w-4/5 lg:w-2/5 xl:w-1/3 m-auto">
        <div :class="kind" class="popup_box w-full mt-32">
          <div class="popup_header h-16 leading-loose text-white text-xl p-3 text-left">
            {{title}}
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white float-right focus:outline-none"
            ></button>
          </div>
          <div class="simple_popup_body bg-white px-8 py-12 text-left">
            <div class="p-6 mb-6 border border-solid">
              <slot>
                <p class="border-b border-solid pb-3">{{content}}</p>
                <p class="pt-2">
                  <span class="inline-block float-left mr-2">
                    <i class="float-left mr-2">&#183;</i>
                    {{selsectTitle}}
                  </span>
                  <select class="border border-solid p-2 w-full lg:w-3/5 xl:w-3/5">
                    <option
                      v-for="(select, idx) in selectList"
                      :key="'select_' + idx"
                    >{{select.label}}</option>
                  </select>
                </p>
              </slot>
            </div>
            <div class="popup_body pt-6 border-t border-solid text-right">
              <button
                @click="handleWrapperClick(kind, 'yes')"
                class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
              >{{yesBtn}}</button>
              <button
                @click="handleWrapperClick(kind)"
                class="no_btn px-5 py-2 bg-white border border-solid focus:outline-none"
              >{{noBtn}}</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 컨펌 팝업 -->
    <div :class="kind === 'confirm' ? 'block' : 'hidden'" class="popup_bg fixed inset-0">
      <div class="w-4/5 lg:w-2/5 xl:w-1/3 m-auto">
        <div
          :class="kind"
          class="popup_box w-full mt-32 border border-solid overflow-heddin rounded-lg"
        >
          <div class="h-16 leading-loose text-white text-xl p-3 text-left">{{title}}</div>
          <div class="simple_popup_body bg-white px-8 py-12 text-left">
            <slot>
              <i class="h-6 w-6 float-left mr-2 el-icon-success"></i>
              {{content}}
            </slot>
          </div>
          <div class="popup_body rounded-b-lg py-6">
            <button
              @click="handleWrapperClick(kind, 'yes')"
              class="yes_btn px-5 py-2 mr-3 text-white focus:outline-none"
            >{{yesBtn}}</button>
            <button
              @click="handleWrapperClick(kind)"
              class="no_btn px-5 py-2 text-white focus:outline-none"
            >{{noBtn}}</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 에러 팝업 -->
    <div :class="kind === 'error' ? 'block' : 'hidden'" class="popup_bg fixed inset-0">
      <div class="w-4/5 lg:w-2/5 xl:w-1/3 m-auto">
        <div
          :class="kind"
          class="popup_box w-full mt-32 border border-solid overflow-heddin rounded-lg"
        >
          <div class="h-16 leading-loose text-white text-xl p-3 text-left">
            {{title}}
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white float-right focus:outline-none"
            ></button>
          </div>
          <div class="simple_popup_body bg-white rounded-b-lg px-8 py-12 text-left">
            <slot>
              <i
                class="h-6 w-6 rounded-full float-left border-2 border-solid relative overflow-hidden mr-2"
              ></i>
              {{content}}
            </slot>
          </div>
        </div>
      </div>
    </div>

    <!-- 경고 팝업(정보성) -->
    <div :class="kind === 'warning_info' ? 'block' : 'hidden'" class="popup_bg fixed inset-0">
      <div class="w-4/5 lg:w-2/5 xl:w-1/3 m-auto">
        <div
          :class="kind"
          class="popup_box w-full mt-32 border border-solid overflow-heddin rounded-lg"
        >
          <div class="h-16 leading-loose text-white text-xl p-3 text-left">
            {{title}}
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white float-right focus:outline-none"
            ></button>
          </div>
          <div class="simple_popup_body bg-white rounded-b-lg px-8 py-12 text-left">
            <slot>
              <i class="h-6 w-6 float-left mr-2 el-icon-info"></i>
              {{content}}
            </slot>
          </div>
        </div>
      </div>
    </div>

    <!-- 경고 팝업 -->
    <div :class="kind === 'warning' ? 'block' : 'hidden'" class="popup_bg fixed inset-0">
      <div class="w-4/5 lg:w-2/5 xl:w-1/3 m-auto">
        <div
          :class="kind"
          class="popup_box w-full mt-32 border border-solid overflow-heddin rounded-lg"
        >
          <div class="h-16 leading-loose text-white text-xl p-3 text-left">
            {{title}}
            <button
              @click="handleWrapperClick(kind)"
              class="el-icon-close text-white float-right focus:outline-none"
            ></button>
          </div>
          <div class="simple_popup_body bg-white rounded-b-lg px-8 py-12 text-left">
            <slot>
              <i class="h-6 w-6 float-left mr-2 el-icon-warning"></i>
              {{content}}
            </slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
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
    selsectTitle: {
      type: String,
      require: false
    },
    selects: {
      type: Array,
      require: false
    },
    yesBtn: {
      type: String,
      require: false
    },
    noBtn: {
      type: String,
      require: false
    },
    close: Function
  },
  data() {
    return {
      modal: false,
      confirm: false,
      error: false,
      warning_info: false,
      warning: false,
      selectList: []
    }
  },
  created() {
    if (!Array.isArray(this.selects)) return
    this.selectList = this.selects.filter(select => {
      return select.label && select.value
    })
  },
  methods: {
    handleWrapperClick(id, callback) {
      this.close({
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
