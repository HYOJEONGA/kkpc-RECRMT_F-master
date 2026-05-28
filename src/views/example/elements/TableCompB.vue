<template>
  <div class="text-white p-4 tbl_bg lg:section_h_343 text-left lg:text-lg">
    <h3 class="pt-4 pb-6 border-b border-solid border-white text-lg lg:text-xl font-normal">계통 현재발전량</h3>
    <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
      <dt class="w-1/3">SOvC</dt>
      <dd class="w-2/3 text-right">{{currentGenerationOfSystem.sovc}} kW</dd>
    </dl>
    <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
      <dt class="w-1/3">SOH</dt>
      <dd class="w-2/3 text-right">{{currentGenerationOfSystem.soh}} kW</dd>
    </dl>
    <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
      <dt class="w-1/3">배터리전압</dt>
      <dd class="w-2/3 text-right">{{currentGenerationOfSystem.batteryVoltage}} Hz</dd>
    </dl>
    <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
      <dt class="w-1/3">배터리전류</dt>
      <dd class="w-2/3 text-right">{{currentGenerationOfSystem.batteryCurrent}} %</dd>
    </dl>
    <dl class="flex py-3 lg:py-4 border-b border-solid tbl_border_color">
      <dt class="w-1/3">렉최고온도</dt>
      <dd class="w-2/3 text-right">{{currentGenerationOfSystem.rackMaximumTemperature}} MWh</dd>
    </dl>
  </div>
</template>

<script>
export default {
  name: 'TableCompB',
  data() {
    return {
      currentGenerationOfSystem: {
        sovc: 111,
        soh: 35,
        batteryVoltage: 60,
        batteryCurrent: 99.9,
        rackMaximumTemperature: 132456.8
      }
    }
  }
}
</script>

<style scoped>
</style>
