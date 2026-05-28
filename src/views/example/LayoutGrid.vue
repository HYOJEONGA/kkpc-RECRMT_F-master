<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">{{ $t('layoutGrid.subtitle.grid-layout') }}</h2>
    </div>
    <!-- Full width column -->
    <div class="flex mb-4">
      <div class="w-full bg-gray-400 h-12"></div>
    </div>

    <!-- Two columns -->
    <div class="flex mb-4">
      <div class="w-1/2 bg-gray-300 h-12"></div>
      <div class="w-1/2 bg-gray-400 h-12"></div>
    </div>

    <!-- Three columns -->
    <div class="flex mb-4">
      <div class="w-1/3 bg-gray-300 h-12"></div>
      <div class="w-1/3 bg-gray-400 h-12"></div>
      <div class="w-1/3 bg-gray-300 h-12"></div>
    </div>

    <!-- Four columns -->
    <div class="flex mb-4">
      <div class="w-1/4 bg-gray-400 h-12"></div>
      <div class="w-1/4 bg-gray-300 h-12"></div>
      <div class="w-1/4 bg-gray-400 h-12"></div>
      <div class="w-1/4 bg-gray-300 h-12"></div>
    </div>

    <!-- Five columns -->
    <div class="flex mb-4">
      <div class="w-1/5 bg-gray-400 h-12"></div>
      <div class="w-1/5 bg-gray-300 h-12"></div>
      <div class="w-1/5 bg-gray-400 h-12"></div>
      <div class="w-1/5 bg-gray-300 h-12"></div>
      <div class="w-1/5 bg-gray-400 h-12"></div>
    </div>

    <!-- Six columns -->
    <div class="flex">
      <div class="w-1/6 bg-gray-300 h-12"></div>
      <div class="w-1/6 bg-gray-400 h-12"></div>
      <div class="w-1/6 bg-gray-300 h-12"></div>
      <div class="w-1/6 bg-gray-400 h-12"></div>
      <div class="w-1/6 bg-gray-300 h-12"></div>
      <div class="w-1/6 bg-gray-400 h-12"></div>
    </div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 mt-4 text-left">
      <h2 class="uiframe_tlt_page">{{ $t('layoutGrid.subtitle.responsive-example')}}</h2>
    </div>
    <div class="flex flex-wrap">
      <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 mb-4 bg-gray-400 h-12"></div>
      <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 mb-4 bg-gray-300 h-12"></div>
      <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 mb-4 bg-gray-400 h-12"></div>
      <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/6 mb-4 bg-gray-300 h-12"></div>
      <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/2 xl:w-1/6 mb-4 bg-gray-400 h-12"></div>
      <div class="w-full sm:w-1/2 md:w-1/3 lg:w-1/2 xl:w-1/6 mb-4 bg-gray-300 h-12"></div>
    </div>

    <!-- 폼샘플 -->
    <!-- 아이디, 비밀번호 영역 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line flex flex-wrap">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl">{{ $t('layoutGrid.subtitle.form-example') }}</h3>
        </div>
      </div>
      <div class="flex flex-wrap">
        <!-- 아이디 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap lg:mr-3">
            <div class="w-full lg:w-1/4 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.id') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-3/4">
              <input type="text" class="uiframe_txt w-full" v-model="formExample.id">
            </div>
          </div>
        </div>
        <!-- 비밀번호 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap lg:ml-3">
            <div class="w-full lg:w-1/4 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.passowrd') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-3/4">
              <input type="password" class="uiframe_txt w-full" v-model="formExample.password">
            </div>
          </div>
        </div>
        <!-- 이름 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap lg:mr-3">
            <div class="w-full lg:w-1/4 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.name') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-3/4">
              <input type="text" class="uiframe_txt w-full" v-model="formExample.name">
            </div>
          </div>
        </div>
        <!-- 닉네임 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap lg:ml-3">
            <div class="w-full lg:w-1/4 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.nick-name') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-3/4">
              <input type="text" class="uiframe_txt w-full" v-model="formExample.nickname">
            </div>
          </div>
        </div>
        <div class="w-full text-right mt-4">
          <button type="button" class="uiframe_btn btn_con_clr1">{{ $t('common.button.search') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LayoutGrid',
  data() {
    return {
      formExample: {
        id: '',
        password: '',
        name: '',
        nickname: ''
      }
    }
  }
}
</script>

<style scoped>
</style>
