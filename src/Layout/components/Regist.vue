<template>
  <div>
    <form class="flex flex-wrap w-full justify-center" @submit.prevent>
      <div class="py-8 px-8 lg:w-1/2 xl:w-1/3">
        <h2 class="text-2xl">회원가입</h2>
        <br>
        <div class="w-full text-left pb-4">
          <label class="uiframe_lbl">
            <span class="icon_lbl">ID</span>
          </label>
          <input type="text" class="uiframe_txt w-full" placeholder="아이디" v-model="inptData.id">
        </div>
        <p class="text-left text-red" v-if="initFlag">{{validationMessage.idMessage}}</p>
        <div class="w-full text-left pb-4">
          <label class="uiframe_lbl">
            <span class="icon_lbl">비밀번호</span>
          </label>
          <input
            type="password"
            class="uiframe_txt w-full"
            placeholder="비밀번호(8자 이상)"
            v-model="inptData.password"
          >
        </div>
        <p class="text-left text-red" v-if="initFlag">{{validationMessage.pwMessage}}</p>
        <div class="w-full text-left pb-4">
          <label class="uiframe_lbl">
            <span class="icon_lbl">비밀번호 재확인</span>
          </label>
          <input
            type="password"
            class="uiframe_txt w-full"
            placeholder="비밀번호 재확인"
            v-model="inptData.passwordConfirm"
          >
        </div>
        <p class="text-left text-red" v-if="initFlag">{{validationMessage.pwConfirmMessage}}</p>
        <div class="w-full text-left pb-4">
          <label class="uiframe_lbl">
            <span class="icon_lbl">이름</span>
          </label>
          <input
            type="text"
            class="uiframe_txt w-full"
            placeholder="이름"
            v-model="inptData.name"
            :disabled="!isfixValueEmpty"
          >
        </div>
        <p class="text-left text-red" v-if="initFlag">{{validationMessage.nameConfirmMessage}}</p>
        <div class="w-full text-left pb-4">
          <label class="uiframe_lbl">
            <span class="icon_lbl">그룹</span>
          </label>
          <select class="uiframe_cbo w-full">
            <option
              v-for="(company, idx) in inptData.companys"
              :key="`company_${idx}`"
              :value="company.code"
            >{{company.name}}</option>
          </select>
        </div>
        <p class="text-left text-red" v-if="initFlag">{{validationMessage.deptMessage}}</p>
        <div class="w-full text-left pb-4">
          <label class="uiframe_lbl">
            <span class="icon_lbl">휴대폰 번호</span>
          </label>
          <input
            type="text"
            class="uiframe_txt w-full"
            placeholder="휴대폰 번호"
            v-model="inptData.phoneNumber"
            :disabled="!isfixValueEmpty"
          >
        </div>
        <p class="text-left text-red" v-if="initFlag">{{validationMessage.phoneConfirmMessage}}</p>
        <div class="w-full text-left pb-4">
          <label class="uiframe_lbl">
            <span class="icon_lbl">이메일</span>
          </label>
          <input type="text" class="uiframe_txt w-full" placeholder="이메일" v-model="inptData.email">
        </div>
        <p class="text-left text-red" v-if="initFlag">{{validationMessage.emailMessage}}</p>
        <button type="button" class="w-full btn_con_clr1 h-12 my-5" @click="join">가입하기</button>
      </div>
    </form>
    <!-- 팝업이 form 안에 있으면 팝업 종료시 화면이 refresh 되는 이슈가 있어 form 밖에 위치 -->
    <error-popup
      :visible="popup.error.ok"
      @close="popupRes"
      kind="error"
      title="Error Message"
      :content="popup.error.message"
      :widths="popupWidths"
    >
      <!-- slot 영역 : 사용자가 추가하여 사용 (content영역에 들어감) -->
    </error-popup>
    <confirm-popup
      :visible="popup.confirm.ok"
      @close="popupRes"
      kind="confirm"
      title="Confirm message"
      :content="popup.confirm.message"
      yesBtn="YES"
      noBtn="NO"
      :widths="popupWidths"
    ></confirm-popup>
  </div>
</template>

<script>
import store from '@/store'
import { registUserDataChk } from '@/api/common/user'
import { isUserId, isPw, isEmail } from '@/utils/check'
import { getCompanySample } from '@/api/common/sample.js'
import { ConfirmPopup, ErrorPopup } from '@/components/popupSet'

export default {
  name: 'RegistUser',
  components: {
    ConfirmPopup,
    ErrorPopup
  },
  data() {
    return {
      // 사용자 입력 데이터
      inptData: {
        id: '',
        password: '',
        passwordConfirm: '',
        name: '',
        company: '',
        phoneNumber: '',
        email: '',
        companys: []
      },
      // 각 항목 validation 체크 flag
      // true가 validation 성공
      // false가 validation 실패
      // 휴대폰인증 완료시 기본으로 넘어오는 이름, 전화번호는 기본값으로 셋팅하고 validation 성공 처리
      validationFlags: {
        isIdCheck: false,
        isPwCheck: false,
        isPwConfirmCheck: false,
        isNameCheck: false,
        isDeptCheck: false,
        isPhoneCheck: false,
        isEmailCheck: false
      },
      isfixValueEmpty: false, // 인증정보(이름,전화번호) 고정으로 입력/수정 불가능
      initFlag: false,
      // validation false 일 때 메시지 초기값들
      validationMessage: {
        idMessage: '필수 정보입니다.',
        pwMessage: '필수 정보입니다.',
        pwConfirmMessage: '필수 정보입니다.',
        deptMessage: '필수 정보입니다.',
        emailMessage: '필수 정보입니다.',
        nameConfirmMessage: '필수 정보입니다.',
        phoneConfirmMessage: '필수 정보입니다.'
      },
      // 팝업 호출을 위한 변수
      popup: {
        // 에러 팝업 호출
        error: {
          ok: false, // 팝업 호출여부 true이면 호출됨
          message: '' // 팝업에 표시할 메시지
        },
        // 컨펌 팝업 호출(버튼은 확인 버튼 한개)
        confirm: {
          ok: false, // 팝업 호출여부 true이면 호출됨
          message: '' // 팝업에 표시할 메시지
        }
      },
      popupWidths: {
        widthM: 'w-4/5',
        widthLg: 'w-2/5',
        widthXl: 'w-1/3'
      }
    }
  },
  created: () => {},
  mounted: function() {
    // 휴대폰 인증 완료시 store.state.user 에 이름, 핸드폰번호 저장됨
    // 해당 값을 불러와 고정값으로 셋팅하고, 두가지 값은 수정 불가능
    if (
      store.state.user.registName !== '' &&
      store.state.user.registPhoneNumber !== ''
    ) {
      this.inptData.name = store.state.user.registName
      this.inptData.phoneNumber = store.state.user.registPhoneNumber
      this.isfixValueEmpty = false
    }

    // 회사 셀렉트박스 샘플 데이터 셋팅
    getCompanySample().then(res => {
      if (res && res.length > 0) {
        this.inptData.companys = res
        this.inptData.company = res[0].code // 기본값 셋팅
      } else {
        this.inptData.companys = []
        this.inptData.company = ''
      }
    }).catch(() => {})
  },
  // computed 가 아닌 watch 를 쓰는 이유는 computed 내부에 dataSet이 들어가면 안됨
  watch: {
    // 이름 입력여부 체크
    'inptData.name': function(newVlaue) {
      // 인증 후 넘어오는 이름 체크
      if (newVlaue === '') {
        this.validationMessage.nameConfirmMessage = '필수 정보입니다.'
        this.validationFlags.isNameCheck = false
      } else {
        // 이름이 정상적으로 입력되었을때
        this.validationMessage.nameConfirmMessage = '' // 이름 validation 메시지 지움
        this.validationFlags.isNameCheck = true
      }
    },
    // 전화번호 입력여부 체크
    'inptData.phoneNumber': function(newVlaue) {
      // 인증 후 넘어오는 값 체크
      if (newVlaue === '') {
        this.validationMessage.phoneConfirmMessage = '필수 정보입니다.'
        this.validationFlags.isPhoneCheck = false
      } else {
        // 전화번호가 정상적으로 입력되었을때
        this.validationMessage.phoneConfirmMessage = '' // 전화번호 validation 메시지 지움
        this.validationFlags.isPhoneCheck = true
      }
    },
    // id 유효성검사
    'inptData.id': function(newVlaue) {
      if (newVlaue === '') {
        // 필수값 메시지 표시
        this.validationMessage.idMessage = '필수 정보입니다.'
        this.validationFlags.isIdCheck = false
      } else if (!isUserId(newVlaue)) {
        // 아이디가 정규식에 어긋날때
        this.validationMessage.idMessage =
          '아이디는 4~12자의 영문 대소문자와 숫자로만 입력 가능합니다.'
        this.validationFlags.isIdCheck = false
      } else {
        // 아이디가 정상적으로 입력되었을때
        this.validationMessage.idMessage = '' // 아이디 validation 메시지 지움
        this.validationFlags.isIdCheck = true // 아이디 validation 메시지 영역 숨김
      }
    },
    'inptData.password': function(newVlaue) {
      // 아이디와 같으면 안됨
      if (newVlaue === '') {
        this.validationMessage.pwMessage = '필수 정보입니다.'
        this.validationFlags.isPwCheck = false
      } else if (newVlaue === this.inptData.id) {
        this.validationMessage.pwMessage =
          '아이디와 비밀번호는 같을 수 없습니다.'
        this.validationFlags.isPwCheck = false
      } else if (!isPw(newVlaue)) {
        this.validationMessage.pwMessage =
          '비밀번호는 8~20자의 영문 대소문자와 숫자로만 입력 가능합니다.'
        this.validationFlags.isPwCheck = false
      } else {
        // 패스워드가 정상적으로 입력 되었을때
        this.validationMessage.pwMessage = '' // 비밀번호 validation 메시지 지움
        this.validationFlags.isPwCheck = true // 비밀번호 validation 메시지 영역 숨김
      }
    },
    'inptData.passwordConfirm': function(newVlaue) {
      // 패스워드 확인 validation 항목들
      if (newVlaue === '') {
        this.validationMessage.pwConfirmMessage = '필수 정보입니다.'
        this.validationFlags.isPwConfirmCheck = false
      } else if (this.inptData.password !== newVlaue) {
        // 패스워드와 패스워드 확인 이 같지 않을경우
        this.validationMessage.pwConfirmMessage =
          '비밀번호가 일치하지 않습니다.'
        this.validationFlags.isPwConfirmCheck = false
      } else {
        // 패스워드 확인이 정상적으로 입력 되었을때
        this.validationMessage.pwConfirmMessage = '' // 패스워드 확인 validation 메시지 지움
        this.validationFlags.isPwConfirmCheck = true // 패스워드 확인 validation 메시지 영역 숨김
      }
    },
    'inptData.company': function(newVlaue) {
      // 회사 입력 validation 항목들
      if (newVlaue === '') {
        this.validationMessage.deptMessage = '그룹을 선택하세요.'
        this.validationFlags.isDeptCheck = false
      } else {
        this.validationMessage.deptMessage = '' // 회사 validation 메시지 지움
        this.validationFlags.isDeptCheck = true // 회사 validation 메시지 영역 숨김
      }
    },
    'inptData.email': function(newVlaue) {
      // 이메일 입력 validation 항목들
      if (newVlaue === '') {
        this.validationMessage.emailMessage = '필수 정보입니다.'
        this.validationFlags.isEmailCheck = false
      } else if (!isEmail(newVlaue)) {
        this.validationMessage.emailMessage = '적합하지 않은 이메일 형식입니다.'
        this.validationFlags.isEmailCheck = false
      } else {
        // 이메일 형식이 정상적이면
        this.validationMessage.emailMessage = '' // 이메일 validation 메시지 지움
        this.validationFlags.isEmailCheck = true // 이메일 validation 메시지 영역 숨김
      }
    }
  },
  methods: {
    join() {
      this.initFlag = true
      if (this.validate()) {
        // 입력된 사용자 아이디를 체크한다.
        registUserDataChk(this.inptData.id)
          .then(response => {
            if (response) {
              // 아이디 중복 체크 후 동일한 아이디가 존재하면 에러 팝업 띄움
              this.popup.error.message = '이미 존재하는 아이디 입니다.'
              this.popup.error.ok = true
            }
          })
          .catch(reject => {
            // 사용자 아이디와 이메일이 중복되지 않으면
            // 신규 사용자를 등록한다.
            var saveData = { created: [] }
            saveData.created.push({
              user_id: this.inptData.id,
              kor_nm: this.inptData.name,
              phone: this.inptData.phoneNumber,
              password: this.inptData.password,
              email: this.inptData.email,
              company: this.inptData.company
            })
            store
              .dispatch('RegistUser', saveData)
              .then(response => {
                // 회원가입 성공시 팝업 띄움
                // 팝업 종료 후 로그인 페이지로 이동
                this.popup.confirm.message =
                  '가입을 축하합니다. 로그인 페이지로 이동합니다.'
                this.popup.confirm.ok = true
              })
              .catch(reject => {
                // 회원가입 실패시 에러 팝업 띄움
                this.popup.error.message =
                  '가입에 실패했습니다. 잠시후 다시 시도해주세요.'
                this.popup.error.ok = true
              })
          })
      }
    },
    // 뒤로가기
    back() {
      this.$router.go(-1)
    },
    validate() {
      var returnFlag = true
      Object.keys(this.validationFlags).forEach(key => {
        if (this.validationFlags[key] === false) {
          returnFlag = false
        }
      })
      return returnFlag
    },
    // 가입이 완료되면 로그인 화면으로 돌아간다.
    goLoginPage() {
      // 회원가입 창으로 돌아가지 않기 위해 replace 사용
      // push 사용시 쿠키가 남아 뒤로가기가 가능하다.
      this.$router.replace('/login')
    },
    // 팝업을 닫는 함수
    popupRes(result) {
      this.popup[result.id].ok = false
      // 컨펌 메시지일때는 로그인 페이지로 이동한다.
      if (result.id === 'confirm') {
        this.goLoginPage()
      }
    }
  }
}
</script>

<style lang="less" scoped>
</style>
