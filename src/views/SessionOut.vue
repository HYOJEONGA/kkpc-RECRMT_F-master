<template>
  <div class="lg:w-2/3 xl:w-2/3 m-auto my-10 lg:my-20 px-2">
    <h1 class="text-base lg:text-3xl">
      <!-- {{ $t('404.label.service-not-work') }} -->
      세션이 종료되었습니다.
      <br>
      <!-- {{ $t('404.label.page-not-found') }} -->
      그룹웨어에서 다시 접속해 주세요.
    </h1>
    <p class="text-center my-10 text-base word_keep"></p>
    <button class="m-2 btn_small_01 lg:btn_big_01" @click="logout()">
      <span>{{ $t('logout') }}</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'SessionOut',
  methods: {
    logout() {
      this.$router.push('/logout')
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
