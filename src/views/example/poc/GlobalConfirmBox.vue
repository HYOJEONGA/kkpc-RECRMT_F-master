<template>
  <div>
    <h2 class="text-4xl mb-4">Global Confirm Box 예제</h2>
    <div class="w-full">
      <div class="uiframe_box">
        <p class="text-center xl:text-left xl:px-10">
          <button type="button" class="m-2 btn_con_clr2" @click="callConfirm">
            <i class="el-icon-check mr-1 text-sm"></i>
            컨펌 출력
          </button>
          <button type="button" class="m-2 btn_con_clr2" @click="callCustomMsgConfirm">
            <i class="el-icon-check mr-1 text-sm"></i>
            커스텀 메시지 컨펌 출력
          </button>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GlobalConfirmBox',
  methods: {
    callConfirm() {
      this.$store
        .dispatch('ShowConfirm')
        .then(() => {
          console.log('확인버튼 눌렀어요!')
        })
        .catch(err => {
          // catch를 만들지 않으면 에러가 출력됩니다.
          // 상관없는 에러긴 하나 이렇게 빈공간을 만들어 줘도 되요.
          if (err) {
            console.log('취소입니다.')
          }
        })
    },
    callCustomMsgConfirm() {
      this.$store
        .dispatch('ShowConfirm', '저장을 할까요? 말까요?')
        .then(() => {
          console.log('확인버튼 눌렀어요!')
        })
        .catch(err => {
          // catch를 만들지 않으면 에러가 출력됩니다.
          // 상관없는 에러긴 하나 이렇게 빈공간을 만들어 줘도 되요.
          if (err) {
            console.log('취소입니다.')
          }
        })
    }
  }
}
</script>

<style scoped>
</style>
