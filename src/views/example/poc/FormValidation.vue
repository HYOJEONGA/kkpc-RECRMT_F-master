<template>
  <!-- HTML 정의하는 부분 -->
  <!-- 1차 퍼블리셔가 작업 영역 -->
  <!-- 2차 개발자가 Template 화 작업 진행-->
  <div>
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">Form Validation</h2>
      </div>
      <!-- 버튼 -->
      <div class="w-full lg:w-1/2 text-right mt-2 lg:mt-0">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="validate">검증</button>
      </div>
    </div>

    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line flex flex-wrap">
        <div class="w-full lg:w-1/2 text-left">
          <h3 class="uiframe_tlt_pnl">Form 기본</h3>
        </div>
        <div class="w-full lg:w-1/2 text-right">
          <button type="button" class="uiframe_btn btn_con_clr1">Button</button>
          <button
            type="button"
            class="uiframe_btn btn_con_clr1 hidden lg:inline-block"
            disabled
          >Button</button>
          <button type="button" class="uiframe_btn btn_con_clr2 hidden lg:inline-block">Button</button>
          <button type="button" class="uiframe_btn btn_con_clr2 hidden" disabled>Button</button>
        </div>
      </div>
      <div class="w-full pt-4 text-left text-lg font-medium">{{ $t('form.label.explanation') }}</div>
      <div class="flex flex-wrap">
        <!-- 아이디 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl uiframe_lbl_red">
                <span class="icon_lbl">{{ $t('common.label.id') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="text"
                class="uiframe_txt w-full"
                :class="{'err_input': validation.hasError('form.id')}"
                v-model="form.id"
              >
            </div>
            <div class="err_message">{{ validation.firstError('form.id') }}</div>
          </div>
        </div>
        <!-- 비밀번호 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl uiframe_lbl_red">
                <span class="icon_lbl">{{ $t('common.label.passowrd') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="password"
                class="uiframe_txt w-full"
                :class="{'err_input': validation.hasError('form.password')}"
                v-model="form.password"
              >
            </div>
            <div class="err_message">{{ validation.firstError('form.password') }}</div>
          </div>
        </div>
        <!-- 필수값 입력 : 아이디 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">휴대폰 번호</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="text"
                class="uiframe_txt w-full"
                :class="{'err_input': validation.hasError('form.phoneNumber')}"
                v-model="form.phoneNumber"
              >
            </div>
            <div class="err_message">{{ validation.firstError('form.phoneNumber') }}</div>
          </div>
        </div>
        <!-- 필수값 입력 : 비밀번호 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">e-Mail</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="text"
                class="uiframe_txt w-full"
                :class="{'err_input': validation.hasError('form.email')}"
                v-model="form.email"
              >
            </div>
            <div class="err_message">{{ validation.firstError('form.email') }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
// 스크립트를 정의하는 부분
// 개발자 작업 영역
import Message from '@/utils/message'
import { isPhoneNumber } from '@/utils/check'
// [ECMA6] export default 된 부분이 외부에서 import로 사용할 수 있게 된다.
export default {
  // .vue 내부에서 사용되는 model
  // model 기반으로 vue는 동작된다.
  data() {
    return {
      form: {
        id: '',
        password: '',
        phoneNumber: '',
        email: ''
      }
    }
  },
  created() {
    // DOM이 만들어 지기 전 실행 되는 곳
    // Data를 사전에 준비할 경우 사용된다.
  },
  mounted() {
    // DOM에 해당 .vue가 들어가게 되면 실행 되는 곳
    // onload 상태와 동일하다. DOM 이후에 조작할 경우 이곳에서 수행
  },
  computed: {},
  validators: {
    'form.id': function(value) {
      return Validator.value(value).required('아이디는 필수 입력입니다.')
    },
    'form.password': function(value) {
      return Validator.value(value)
        .required('패스워드는 필수 입력입니다.')
        .minLength(4, '패스워드는 4자 이상입니다.')
    },
    'form.phoneNumber': function(value) {
      return Validator.value(value).custom(() => {
        if (!Validator.isEmpty(value)) {
          if (!isPhoneNumber(value, true)) {
            return '휴대폰 번호 형식이 맞지 않습니다.'
          }
        }
      })
    },
    'form.email': function(value) {
      return Validator.value(value).email('이메일 형식이 맞지 않습니다.')
    }
  },
  methods: {
    validate() {
      this.$validate().then(success => {
        console.log('validate result:', success)
        if (success) {
          Message.success('검증 성공')
        } else {
          console.log('this.validators :', this.validation.allErrors())
          Message.err(this.validation.firstError())
        }
      }).catch(() => {})
    }
  }
}
</script>

<style lang="less" scoped>
/* css 혹은 less로 스타일 정의하는 부분 */
/* 퍼블리셔 작업 영역 */

// lang="less"로 <style> 태그에 속성으로 넣어야 less를 사용할 수 있다.
.err_message {
  color: red;
  margin-left: 10px;
  line-height: 30px;
}
.err_input {
  border-color: red;
}
</style>
