<template>
  <div class="w-full">
    <dl class="banner_item banner_by_item relative text-center lg:banner_bg">
      <dt>To do list</dt>
      <dd class="banner_redcolor">
        {{toDoList}}
        <i
          class="fas fa-envelope hidden lg:inline-block opacity-25 absolute banner_icon"
        ></i>
      </dd>
    </dl>
  </div>
</template>

<script>
export default {
  name: 'BannerD',
  data() {
    return {
      toDoList: 4859
    }
  }
}
</script>

<style scoped>
</style>
