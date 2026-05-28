<template>
  <div class="w-full">
    <dl class="banner_item banner_by_item relative text-center lg:banner_bg">
      <dt>Message</dt>
      <dd class="banner_redcolor">
        {{message}}
        <i
          class="fas fa-sticky-note hidden lg:inline-block opacity-25 absolute banner_icon"
        ></i>
      </dd>
    </dl>
  </div>
</template>

<script>
export default {
  name: 'BannerC',
  data() {
    return {
      message: 1038
    }
  }
}
</script>

<style scoped>
</style>
