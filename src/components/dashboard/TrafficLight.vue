<template>
  <div>
    <img v-if="raceInfo == 'red'" src="@/assets/image/light-red.jpg">
    <img v-else-if="raceInfo == 'yellow'" src="@/assets/image/light-yellow.jpg">
    <img v-else src="@/assets/image/light-green.jpg">
  </div>
</template>

<script>
export default {
  name: 'TrafficLightComponent',
  props: {
    raceInfo: String
  }
}
</script>

<style scoped>

</style>
