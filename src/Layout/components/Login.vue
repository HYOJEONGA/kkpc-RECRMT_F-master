<template>
  <form
    v-loading="isLoading"
    element-loading-text="로그인 중 입니다..."
    element-loading-spinner="el-icon-loading"
    element-loading-backgr
    @submit.prevent
  >
    <div class="w-full h-full absolute inset-0">
      <!-- 모바일 -->
      <div class="w-full h-full fixed inset-0 bg-white login_bg_box">
        <div class="login_head flex flex-wrap items-center justify-center w-full block lg:hidden">
          <h1 class="login_title lg:login_title_style">
            <router-link to="/">채용관리서비스</router-link>
          </h1>
        </div>
      </div>
      <div class="fixed login_box w-full login_box_style_m lg:login_box_style_lg">
        <!-- pc -->
        <div
          class="hidden lg:login_head lg:flex-wrap lg:items-center lg:justify-center lg:w-full lg:flex lg:login_head_style lg:justify-start"
        >
          <h1 class="login_title lg:login_title_style">
            <router-link to="/">채용관리서비스</router-link>
          </h1>
        </div>
        <div class="login_cont flex flex-wrap w-full lg:login_cont_style">
          <!-- 인풋영역 -->
          <div class="flex flex-wrap w-full lg:login_input_style h-full">
            <!-- 아이디 -->
            <div class="flex flex-wrap w-full">
              <div class="w-full lg:w-1/5 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">아이디</span>
                </label>
              </div>
              <div class="w-full lg:w-4/5">
                <input
                  type="text"
                  class="uiframe_txt w-full"
                  v-model="userId"
                  placeholder="아이디"
                  @keyup.enter="signIn"
                >
              </div>
            </div>
            <!-- 비밀번호 -->
            <div class="flex flex-wrap w-full mt-4">
              <div class="w-full lg:w-1/5 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">비밀번호</span>
                </label>
              </div>
              <div class="w-full lg:w-4/5">
                <input
                  type="password"
                  class="uiframe_txt w-full"
                  v-model="userPassword"
                  placeholder="비밀번호"
                  @keyup.enter="signIn"
                >
              </div>
            </div>
          </div>
          <button
            type="button"
            class="uiframe_btn uiframe_btn_con_clr3 btn_login w-full mt-5 lg:btn_login_style lg:mt-0"
            @click="signIn"
          >Sign In</button>
          <!-- 체크 도움말 -->
          <div
            v-if="idEmpty || pwEmpty || idPwCheck"
            class="relative w-full lg:login_msg text-left font-bold text-red-600"
          >
            <p v-if="idEmpty" class="lg:absolute pt-4">아이디를 입력해주세요.</p>
            <p v-if="pwEmpty" class="lg:absolute pt-4">비밀번호를 입력해주세요.</p>
            <p v-if="idPwCheck" class="lg:absolute pt-4">
              아이디 또는 비밀번호를 다시 확인하세요.
              <br>등록되지 않은 아이디이거나, 아이디 또는 비밀번호를 잘못 입력하셨습니다.
            </p>
          </div>
        </div>
        <!-- 비밀번호 변경 버튼 -->
        <div class="w-full mt-8 lg:mt-0 px-5 lg:px-0 lg:password_change">
          <button
            type="button"
            class="w-full lg:text-lg lg:shadow-2xl password_change_btn"
            @click="openPasswordChangePopup"
          >비밀번호 변경</button>
        </div>
      </div>
    </div>
    <custom-popup
      :visible="passwordChange.visible"
      @close="popupRes"
      kind="visible"
      title="비밀번호 변경"
      :widths="passwordChange.contentPopupWidths"
      yesBtn="저장"
      noBtn="닫기"
      boxPX="px-4"
      boxPY="pt-4"
      marginTop="355"
      maxHeight="300"
      :zIndex="100000"
      :uiframeBox="false"
    >
      <div class="flex flex-wrap w-full uiframe_box_custom_popup">
        <!-- 아이디 -->
        <div class="flex flex-wrap w-full">
          <div class="w-full lg:w-1/3 text-left">
            <label class="uiframe_lbl uiframe_lbl_red">
              <span class="icon_lbl">사용자 아이디</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3">
            <input
              type="text"
              class="uiframe_txt w-full"
              maxlength="8"
              v-model="passwordChange.retrieveData.userId"
              @keydown.enter.prevent="nextFocus('prevPasswordInput')"
            >
          </div>
        </div>
        <!-- 이전 비밀번호 -->
        <div class="flex flex-wrap w-full mt-4">
          <div class="w-full lg:w-1/3 text-left">
            <label class="uiframe_lbl uiframe_lbl_red">
              <span class="icon_lbl">이전 비밀번호</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3">
            <input
              ref="prevPasswordInput"
              type="password"
              class="uiframe_txt w-full"
              maxlength="30"
              v-model="passwordChange.retrieveData.pastPasword"
              @keydown.enter.prevent="nextFocus('newPasswordInput')"
            >
          </div>
        </div>
        <!-- 신규 비밀번호 -->
        <div class="flex flex-wrap w-full mt-4">
          <div class="w-full lg:w-1/3 text-left">
            <label class="uiframe_lbl uiframe_lbl_red">
              <span class="icon_lbl">신규 비밀번호</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3">
            <input
              ref="newPasswordInput"
              type="password"
              class="uiframe_txt w-full"
              maxlength="30"
              v-model="passwordChange.retrieveData.newPassword"
              @keydown.enter.prevent="nextFocus('confirmPasswordInput')"
            >
          </div>
        </div>
        <!-- 비밀번호 확인 -->
        <div class="flex flex-wrap w-full mt-4">
          <div class="w-full lg:w-1/3 text-left">
            <label class="uiframe_lbl uiframe_lbl_red">
              <span class="icon_lbl">비밀번호 확인</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3">
            <input
              ref="confirmPasswordInput"
              type="password"
              class="uiframe_txt w-full"
              maxlength="30"
              v-model="passwordChange.retrieveData.newPasswordCheck"
              @keydown.enter.prevent="checkAndStartChangePassword"
            >
          </div>
        </div>
      </div>
      <!-- 체크 도움말 -->
      <div class="w-full mb-3 mx-3 text-red-600">
        <p>{{ passwordChange.validationMessage }}</p>
      </div>
    </custom-popup>
  </form>
</template>

<script>
import store from '@/store'
import Message from '@/utils/message'
import { CustomPopup } from '@/components/popupSet'
import { changePassword } from '@/api/common/login'
import { isMobile } from '@/utils/check'

import envs from '@/envs'
const uuidv4 = require('uuid/v4')

export default {
  name: 'Login',
  components: {
    CustomPopup
  },
  data() {
    return {
      userId: '',
      userPassword: '',
      idEmpty: false,
      pwEmpty: false,
      idPwCheck: false,
      isLoading: false,

      // 컨텐츠 팝업 높이
      // 30% ~ 90% 까지 10단위로 정의되어 있음
      // con_popup_h_ 뒤에 숫자 기입
      contentPopupHeights: {
        heightLg: 'con_popup_h_40',
        heightXl: 'con_popup_h_50'
      },
      // 비밀번호 변경 팝업
      passwordChange: {
        visible: false,
        // 컨텐츠 팝업 가로
        contentPopupWidths: {
          widthLg: 'w-2/5',
          widthXl: 'w-3/10'
        },
        // 저장 클릭시 파라미터
        retrieveData: {
          userId: '', // 사용자 아이디
          pastPasword: '', // 이전 비밀번호
          newPassword: '', // 신규 비밀번호
          newPasswordCheck: '' // 비밀번호 확인
        },
        validationMessage: '' // 체크 도움말
      }
    }
  },
  validators: {
    'passwordChange.retrieveData.userId': function(value) {
      return Validator.value(value).required('아이디 혹은 비밀번호를 입력해 주세요')
    },
    'passwordChange.retrieveData.pastPasword': function(value) {
      return Validator.value(value).required('이전 비밀번호를 입력해주세요.')
    },
    'passwordChange.retrieveData.newPassword': function(value) {
      return Validator.value(value).required('신규 비밀번호를 입력해주세요.')
    },
    'passwordChange.retrieveData.newPasswordCheck': function(value) {
      return Validator.value(value)
        .required('비밀번호 확인을 입력해주세요.')
        .custom(() => {
          if (value === this.passwordChange.retrieveData.userId) {
            return this.$t('common.msg.reset-password')
          }
          if (this.passwordChange.retrieveData.newPassword !== value) {
            return '비밀번호가 일치하지 않습니다.'
          }
        })
    }
  },
  mounted: () => {
    // 로그인 화면에서 바디 스크롤을 막아주는 클래스 넣기
    let bodyElement = document.getElementById('app')
    bodyElement.classList.add('not_scroll')
  },
  methods: {
    /**
     * Sign In: 입력 검증 후 Vuex LoginByPassword → api/common/login.js loginByPassword 호출.
     * 성공 시 메뉴 로드·홈 라우팅, 실패 시 idPwCheck 메시지 표시.
     */
    signIn() {
      if (this.userId === '') {
        this.idEmpty = true
        this.pwEmpty = false
        this.idPwCheck = false
        return
      }

      if (this.userPassword === '') {
        this.idEmpty = false
        this.pwEmpty = true
        this.idPwCheck = false
        return
      }

      if (this.userId === this.userPassword) {
        Message.warn(this.$t('common.msg.reset-password'))
        this.openPasswordChangePopup()
        return
      }

      // RECRMT LoginVO: userId, password(평문) — login.js /account/login
      this.isLoading = true

      store
        .dispatch('LoginByPassword', {
          userId: this.userId.trim(),
          userPassword: this.userPassword
        })
        .then(response => {
          // Login이 완료될 경우
          this.pwEmpty = false
          this.idEmpty = false
          this.idPwCheck = false

          // user 정보를 가져온다.
          // store.dispatch('SetUserInfo').then(response => {
          // user 정보를 가져온 이후에 이동 및 메뉴 적용
          let mobileMode = isMobile() && envs.framework.template.useMobile
          this.$store.dispatch('GetMenus', mobileMode)
          // 로그인이 완료되면, 기본 홈 설정으로 이동한다.
          let home = envs.framework.template.home
          // 사원하위그룹이 10일 경우 mss 우선 노출(임원)
          if (this.$store.state.user.userInfo.PERSK === '10') {
            home = envs.framework.template.mssHome
          }
          // 모바일로 들어올 경우 홈 위치를 변경
          if (mobileMode) {
            home = envs.framework.template.mobileHome
          }
          this.$router.push({ name: home })
          // 로그인 화면에서 바디 스크롤을 막아주는 클래스 지우기
          let bodyElement = document.getElementById('app')
          bodyElement.classList.remove('not_scroll')
          // })
        })
        .catch(reject => {
          console.error('login fail:', reject)
          this.idEmpty = false
          this.pwEmpty = false
          this.idPwCheck = true
          const msg =
            (reject && reject.message) ||
            (reject && reject.ErrorMessage) ||
            ''
          if (msg) {
            Message.warn(msg)
          }
        })
        .then(() => {
          // API 성공/실패 모든 경우에서도 실행되는 로직
          this.isLoading = false
        }).catch(() => {})
    },
    goPhoneCertificatePage() {
      this.$router.push('/phoneCertificate')
    },
    // 비밀번호 변경 팝업 열기
    openPasswordChangePopup() {
      this.passwordChange.visible = true
    },
    // 비밀번호 변경 팝업 닫기
    popupRes(result) {
      // 저장 클릭시
      if (result.ok) {
        this.save().then(() => {
          // 팝업 input 초기화
          this.passwordChange.retrieveData.userId = ''
          this.passwordChange.retrieveData.pastPasword = ''
          this.passwordChange.retrieveData.newPassword = ''
          this.passwordChange.retrieveData.newPasswordCheck = ''
          this.passwordChange.validationMessage = ''
          // 팝업 닫기
          this.passwordChange[result.id] = false
        }).catch(() => {})
      } else {
        this.passwordChange.retrieveData.userId = ''
        this.passwordChange.retrieveData.pastPasword = ''
        this.passwordChange.retrieveData.newPassword = ''
        this.passwordChange.retrieveData.newPasswordCheck = ''
        this.passwordChange.validationMessage = ''

        this.passwordChange[result.id] = false
      }
    },
    // 비밀번호 변경 저장
    save() {
      return new Promise((resolve, reject) => {
        this.$validate().then(success => {
          if (success) {
            let reqObj = {
              old_passwd: btoa(uuidv4() + '-' + this.passwordChange.retrieveData.pastPasword + '-' + uuidv4()),
              passwd1: btoa(uuidv4() + '-' + this.passwordChange.retrieveData.newPassword + '-' + uuidv4()),
              passwd2: btoa(uuidv4() + '-' + this.passwordChange.retrieveData.newPasswordCheck + '-' + uuidv4()),
              pernr: this.passwordChange.retrieveData.userId
            }

            this.$store
              .dispatch('ShowConfirm')
              .then(() => {
                changePassword(reqObj).then(res => {
                  Message.success('저장이 완료되었습니다.')
                  resolve()
                })
              })
              .catch(err => {
                // catch를 만들지 않으면 에러가 출력됩니다.
                // 상관없는 에러긴 하나 이렇게 빈공간을 만들어 줘도 되요.
                if (err) {
                }
              })
          } else {
            this.passwordChange.validationMessage = '※ ' + this.validation.firstError()
            reject(this.validation.firstError())
          }
        }).catch(() => {})
      })
    },
    nextFocus(nextTarget) {
      this.$refs[nextTarget].focus()
    },
    checkAndStartChangePassword() {
      this.popupRes({ ok: true })
    }
  }
}
</script>

<style lang="less" scoped>
@import '../../assets/main';
// 배경박스와 로그인 박스 z-index
.login_bg_box {
  z-index: 9999;
  background-image: url('../../assets/image/background2.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.login_box {
  z-index: 10000;
}
// 로그인 top 영역
.login_head {
  height: 70px;
  border-bottom: 3px solid @mainColor01;
}

// 타이틀
.login_title {
  color: @blackColor_02;
  font-size: 24px;
  a {
    @apply align-middle;
  }
}

// 로고 이미지 크기
.login_logo {
  height: 22px;
}

// 로그인 content 영역
.login_cont {
  padding: 60px 15px 0;
}

// Sign In 버튼
.btn_login {
  @apply mb-0 ml-0;
  height: 32px;
  line-height: 30px;
}

// 로그인 영역 하단 버튼 영역
.login_btn_group {
  border-top: 1px solid @subColor_08;
}

// 아이디, 비밀번호 아이콘 삭제
.icon_lbl {
  padding-left: 0;
  &::before {
    content: none;
  }
}

@responsive {
  // screen lg일 경우 스타일
  .login_head {
    height: 70px;
    border-bottom: 3px solid @mainColor01;
  }
  // 로그인 배경 이미지
  .login_area_style {
    @apply bg-no-repeat bg-cover;
    background-image: url(../../assets/image/bg_login.jpg);
  }

  // 로그인 box
  .login_box_style_m {
    left: 0;
    top: 30px;
  }
  .login_box_style_lg {
    width: 600px;
    // height: 410px;
    border-radius: 10px;
    background: @subColor_09;
    transform: translate(-50%, -50%);
    top: 40%;
    left: 50%;
    // position: fixed;
    // overflow: hidden;
  }

  // 로그인 top 영역
  .login_head_style {
    height: 100px;
    padding: 0 40px;
  }

  // 타이틀
  .login_title_style {
    font-size: 31px;
  }

  // 로고 이미지 크기
  .login_logo_style {
    height: 29px;
  }

  // 로그인 content 영역
  .login_cont_style {
    padding: 60px 40px 90px;
  }

  // 입력 영역 너비
  .login_input_style {
    width: calc(100% - 100px);
  }

  // Sign In 버튼
  .btn_login_style {
    width: 90px;
    height: 72px;
    margin-left: 10px;
    line-height: 72px;
  }

  // 메시지 노출 영역
  .login_msg {
    padding-left: calc((100% - 100px) / 10 * 2);
  }

  // 비밀번호 변경
  .password_change {
    position: absolute;
    border: 1px solid #eff3f6;
    margin-top: 2rem;
    border-radius: 5px;
    button {
      margin-top: 0;
      height: 36px;
      line-height: 36px;
      border: 0;
      background: rgba(0, 0, 0, 0.3);
      color: @subColor_09;
      &::before {
        content: none;
      }
    }
  }
}

.password_change_btn {
  position: relative;
  margin-top: 2rem;
  height: 32px;
  border: 1px solid @subColor_05;
  line-height: 30px;
  color: @subColor_04;
  &::before {
    content: '';
    position: absolute;
    top: -2rem;
    left: 0;
    width: 100%;
    height: 1px;
    background: @subColor_07;
  }
}
</style>
