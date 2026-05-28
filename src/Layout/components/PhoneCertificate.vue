<template>
  <form class="flex flex-wrap justify-center">
    <div class="w-full py-8 px-8 lg:w-1/2 xl:w-1/3 overflow-hidden">
      <h2 class="text-2xl">휴대폰인증</h2>
      <br>
      <!-- 인증 정보 입력 부분 -->
      <div class="w-full text-left pb-4">
        <label class="uiframe_lbl">
          <span class="icon_lbl">이름</span>
        </label>
        <input
          type="text"
          class="uiframe_txt w-full"
          placeholder="이름"
          v-model="inptData.name"
          :disabled="validationFlags.isVerifying"
        >
      </div>
      <div class="w-full text-left pb-4">
        <label class="uiframe_lbl">
          <span class="icon_lbl">송신자 핸드폰번호</span>
        </label>
        <input
          type="text"
          class="uiframe_txt w-full"
          v-model="inptData.fromPhoneNumber"
          maxlength="11"
          placeholder="- 제외하고 입력"
          :disabled="validationFlags.isVerifying"
        >
      </div>
      <div class="w-full text-left pb-4">
        <label class="uiframe_lbl">
          <span class="icon_lbl">수신자 핸드폰번호</span>
        </label>
        <input
          type="text"
          class="uiframe_txt w-full"
          v-model="inptData.toPhoneNumber"
          maxlength="11"
          placeholder="- 제외하고 입력"
          :disabled="validationFlags.isVerifying"
        >
      </div>
      <p
        class="text-left"
        v-if="validationFlags.isToPhoneNumberEmpty"
        :class="{'text-red': validationFlags.isToPhoneNumberEmpty && validationFlags.redStyle}"
      >{{message.toPhoneNumber}}</p>
      <button
        type="button"
        class="w-full btn_con_clr1 h-12 my-5"
        @click="sendNumber"
        :disabled="validationFlags.isVerifying"
      >인증번호발송</button>
      <!-- 인증번호 입력부분 -->
      <div class="w-full text-left pb-4">
        <label class="uiframe_lbl">
          <span class="icon_lbl">인증번호</span>
        </label>
        <input
          type="text"
          class="uiframe_txt w-full"
          v-model="inptData.certificateNumber"
          maxlength="6"
          :disabled="validationFlags.isCertificateOk"
        >
      </div>
      <p
        class="text-left"
        v-if="validationFlags.isCertificateNumberEmpty"
        :class="{'text-red': validationFlags.isCertificateNumberEmpty && validationFlags.redStyle}"
      >{{message.certificate}}</p>
      <button
        type="button"
        v-if="validationFlags.isSendNumber == true"
        class="w-full btn_con_clr1 h-12 my-5"
        @click="certificate"
        :disabled="validationFlags.isCertificateOk"
      >인증</button>
      <div class="flex flex-wrap">
        <div class="w-1/2">
          <div class="mr-1">
            <button type="button" class="w-full btn_con_clr1 h-12" @click="back">뒤로가기</button>
          </div>
        </div>
        <div class="w-1/2">
          <div class="ml-1">
            <button
              type="button"
              class="w-full btn_con_clr1 h-12"
              @click="goRegistPage"
              :disabled="!validationFlags.isPass"
            >가입하기</button>
          </div>
        </div>
      </div>
    </div>
    <confirm-popup
      :visible="popup.confirm.ok"
      @close="closePopup"
      kind="confirm.ok"
      title="Confirm message"
      :content="popup.confirm.message"
      yesBtn="YES"
      noBtn="NO"
      :widths="popup.popupWidths"
    >
      <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
    </confirm-popup>
  </form>
</template>

<script>
import store from '@/store'
import { isPhoneNumber } from '@/utils/check'
import { ConfirmPopup } from '@/components/popupSet'
import { certificateNumberComplete } from '@/api/common/user'

export default {
  name: 'PhoneCertificate',
  components: {
    ConfirmPopup
  },
  data() {
    return {
      inptData: {
        // 사용자 입력항목
        name: '', // 이름
        fromPhoneNumber: '', // 송신자 전화번호
        toPhoneNumber: '', // 수신자 전화번호
        certificateNumber: '' // 인증번호
      },
      validationFlags: {
        isNameEmpty: false, // 이름 validation flag
        isFromPhoneNumberEmpty: false, // 송신자 전화번호 validation flag
        isToPhoneNumberEmpty: false, // 수신자 전화번호 validation flag
        redStyle: false, // font 색을 빨강으로 변경하기 위한 flag
        isCertificateNumberEmpty: false, // 인증번호 validation flag
        isSendNumber: false, // 인증번호 발송시 인증번호 입력 영역 컨트롤을 위한 flag
        isPass: false, // 인증 완료시 가입하기 버튼 비활성화 flag
        isVerifying: false, // 인증중, 인증 완료시 이름, 전화번호 입력창 비활성화 flag
        isCertificateOk: false // 인증 완료 후 인증버튼, 인증번호발송버튼, 인증번호 입력창 비활성화
      },
      message: {
        name: '이름을 다시 확인해주세요.',
        fromPhoneNumber: '전화번호를 다시 확인해주세요.',
        toPhoneNumber: '전화번호를 다시 확인해주세요.',
        certificate: ''
      },
      popup: {
        confirm: {
          ok: false,
          message: '이미 등록된 사용자입니다. 로그인 페이지로 이동하시겠습니까?'
        },
        popupWidths: {
          widthM: 'w-4/5',
          widthLg: 'w-2/5',
          widthXl: 'w-1/3'
        }
      }
    }
  },
  created: () => {},
  mounted: () => {},
  computed: {},
  methods: {
    // 필수 입력 값 validation 체크
    validation() {
      // 이름 필수 입력 체크
      if (this.inptData.name === '') {
        // 이름 필수 입력 메시지 표시
        this.validationFlags.isNameEmpty = true
        // 이름 필수 입력 메시지 색 처리
        this.validationFlags.redStyle = true

        setTimeout(() => {
          this.validationFlags.redStyle = false
        }, 200)

        return false
      }
      // 송신자 핸드폰번호 필수 입력 체크
      if (this.inptData.fromPhoneNumber === '') {
        // 전화번호 validation 걸리면 이름 필수 입력 메시지 숨김
        this.validationFlags.isNameEmpty = false
        // 전화번호 필수 입력 메시지 표시
        this.validationFlags.isFromPhoneNumberEmpty = true
        // 전화번호 필수 입력 메시지 색 처리
        this.validationFlags.redStyle = true

        setTimeout(() => {
          this.validationFlags.redStyle = false
        }, 200)

        return false
      } else {
        // 전화번호 유효성 검사를 위한 정규식
        // 전화번호가 11자리가 아니거나, 유효성에 어긋날경우 메시지 표시
        if (!isPhoneNumber(this.inptData.fromPhoneNumber)) {
          this.validationFlags.isFromPhoneNumberEmpty = true
          this.validationFlags.redStyle = true

          setTimeout(() => {
            this.validationFlags.redStyle = false
          }, 200)

          return false
        }
      }

      // 수신자 핸드폰번호 필수 입력 체크
      if (this.inptData.toPhoneNumber === '') {
        // 전화번호 validation 걸리면 이름 필수 입력 메시지 숨김
        this.validationFlags.isNameEmpty = false
        // 전화번호 필수 입력 메시지 표시
        this.validationFlags.isToPhoneNumberEmpty = true
        // 전화번호 필수 입력 메시지 색 처리
        this.validationFlags.redStyle = true

        setTimeout(() => {
          this.validationFlags.redStyle = false
        }, 200)

        return false
      } else {
        // 전화번호 유효성 검사를 위한 정규식
        // 전화번호가 11자리가 아니거나, 유효성에 어긋날경우 메시지 표시
        if (!isPhoneNumber(this.inptData.toPhoneNumber)) {
          this.validationFlags.isToPhoneNumberEmpty = true
          this.validationFlags.redStyle = true

          setTimeout(() => {
            this.validationFlags.redStyle = false
          }, 200)

          return false
        }
      }
      // validation pass시 문구 숨김
      this.validationFlags.isNameEmpty = false
      this.validationFlags.isFromPhoneNumberEmpty = false
      this.validationFlags.isToPhoneNumberEmpty = false
      this.validationFlags.redStyle = false
      return true
    },
    sendNumber() {
      if (this.validation()) {
        // 핸드폰 번호에 대한 체크를 마치면 sms 를 발송한다.
        // store에 정의한 regist를 사용한다.
        // 인증번호 전송하고 성공하면 store.state.regist 에 사용자이름, 핸드폰번호, 인증번호를 담아둔다.
        // store.state.regist 에 값을 담아두는 이유는 회원가입에서 디폴트 값으로 셋팅해주기 위함(수정못하도록)
        store
          .dispatch('SendCertificateNumber', {
            name: this.inptData.name,
            fromPhoneNumber: this.inptData.fromPhoneNumber.toString(), // 송신자 핸드폰번호를 string 으로 변환해 보낸다
            toPhoneNumber: this.inptData.toPhoneNumber.toString() // 수신자 핸드폰번호를 string 으로 변환해보낸다.
          })
          .then(response => {
            this.message.certificate = '인증번호가 발송되었습니다.'
            this.validationFlags.isCertificateNumberEmpty = true
            this.validationFlags.isSendNumber = true // 인증번호를 한번이라도 발송하면 true로 변경
            this.validationFlags.isVerifying = true // 인증번호발송 및 입력하는 시간동안 잠시 이름, 핸드폰번호 수정 못하도록 처리
            this.validationFlags.isCertificateOk = false
            setTimeout(() => {
              this.validationFlags.isVerifying = false
            }, 3000)
          })
          .catch(reject => {
            // 인증번호 발송이 실패한경우 인증번호 입력부분 숨김
            this.inptData.certificateNumber = null
            this.validationFlags.isPass = false
            this.validationFlags.isCertificateOk = false
          })
      }
    },
    // 뒤로가기 버튼 클릭시 실행되는 함수
    // router.push 로 이동하면 캐시가 남아 처리 가능하나
    back() {
      this.$router.go(-1)
    },
    // 회원가입 페이지로 이동하는 함수 (인증 성공시)
    goRegistPage() {
      this.$router.push('/regist')
    },
    // 로그인 페이지로 이동하는 함수 (이미 가입된 번호일때)
    goLoginPage() {
      this.$router.push('/login')
    },
    // 인증 버튼 클릭시 실행되는 함수
    certificate() {
      // store.state에 있는 인증번호를 발급받을 당시의 값과 현재 인증 화면에 입력된 값 비교
      // 조건중 하나라도 부합하지 않으면 회원가입 진행할 수 없음
      if (
        this.inptData.certificateNumber &&
        store.state.user.registName === this.inptData.name &&
        store.state.user.registPhoneNumber === this.inptData.toPhoneNumber
      ) {
        certificateNumberComplete(this.inptData.certificateNumber)
          .then(response => {
            // 인증이 완료되면 가입하기 버튼 활성화
            this.validationFlags.isPass = true
            // 인증 완료시 인증완료 문구 표시
            this.message.certificate =
              '인증이 완료되었습니다. 회원가입을 진행해주세요'
            this.validationFlags.isCertificateNumberEmpty = true
            // 인증이 완료되면 인증번호발송 버튼, 인증 버튼, 인증번호 입력창 비활성화
            this.validationFlags.isCertificateOk = true
            // 인증이 완료되면 이름, 전화번호 입력창 비활성화
            this.validationFlags.isVerifying = true
          })
          .catch(reject => {
            // 인증 실패시 가입하기 버튼 비활성화
            this.validationFlags.isPass = false
            // 인증 실행 경고문구 표시
            this.message.certificate = '인증번호를 다시 확인해주세요.'
            this.validationFlags.isCertificateNumberEmpty = true
            // 경고문구의 색깔을 잠깐동안 바꿈
            this.validationFlags.redStyle = true
            setTimeout(() => {
              this.validationFlags.redStyle = false
            }, 200)
          })
      }
    },
    closePopup(result) {
      this[result.id] = false
    }
  }
}
</script>

<style lang="less" scoped>
// 버튼 높이 조정
.button-style {
  height: 34px;
}
</style>
