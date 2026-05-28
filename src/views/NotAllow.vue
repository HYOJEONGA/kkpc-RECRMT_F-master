<template>
  <div class="lg:w-2/3 xl:w-2/3 m-auto my-10 lg:my-20 px-2">
    <h1 class="text-base lg:text-3xl">
      <!-- 메뉴 접근 권한이 없을 경우 출력되는 HTML -->
      해당 메뉴에 접근 권한이 없습니다.
      <br>관리자에게 문의하세요.
    </h1>
    <p class="text-center my-10 text-base word_keep"></p>
    <button class="m-2 btn_small_01 lg:btn_big_01" @click="back()">
      <span>{{ $t('common.button.backward') }}</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'NotAllow',
  methods: {
    back() {
      this.$router.go(-1)
    },
    goMain() {
      this.$router.push('/')
    }
  }
}
</script>

<style lang="less" scoped>
.word_keep {
  word-break: keep-all;
}
</style>
