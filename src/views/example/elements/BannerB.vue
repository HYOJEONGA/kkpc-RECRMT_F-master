<template>
  <div class="w-full">
    <dl class="banner_item banner_by_item relative text-center lg:banner_bg">
      <dt>
        Solar power
        <span class="hidden absolute overflow-hidden xl:inline-block">&nbsp;generation</span>
      </dt>
      <dd>
        {{solarPowerGeneration}}
        <span class="unit">kW</span>
        <i class="fas fa-solar-panel hidden lg:inline-block opacity-25 absolute banner_icon"></i>
      </dd>
    </dl>
  </div>
</template>

<script>
export default {
  name: 'BannerB',
  data() {
    return {
      solarPowerGeneration: 2755
    }
  }
}
</script>

<style scoped>
</style>
