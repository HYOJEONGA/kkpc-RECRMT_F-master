<template>
  <div class="lg:w-2/3 xl:w-2/3 m-auto my-10 lg:my-20 px-2">
    <h1 class="text-base lg:text-3xl">권한이 없어 접근할 수 없습니다.</h1>
    <p class="text-center my-10 text-base word_keep"></p>
    <button class="m-2 btn_small_01 lg:btn_big_01" @click="back()">
      <span>{{ $t('404.label.back-to-page') }}</span>
    </button>
    <button class="m-2 btn_small_02 lg:btn_big_02" @click="goMain()">
      <span>{{ $t('404.label.go-to-main') }}</span>
    </button>
  </div>
</template>

<script>
export default {
  name: 'Unauthorized',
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
