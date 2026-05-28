<template>
  <div class="pb-10">
    <div class="energy_box border-t border-solid">
      <div class="flex px-2 py-1 border-b">
        <div class="w-1/2 text-left">
          <p class="h-8 leading-loose tracking-wide">배터리</p>
        </div>
        <div class="w-1/2 text-right">
          <button class="h-6 my-1 px-2 border rounded-full text-xs"><i class="el-icon-plus mr-1 text-xs font-extrabold"></i>더보기</button>
        </div>
      </div>
      <ul class="flex flex-wrap value_list list-none p-0 overflow-hidden">
        <li v-for="(battery, idx) in batteryList" :key="'battery_' + idx"
            class="w-1/2 text-left p-2 border-b">
          <p class="pb-1 text-sm" :class="battery.color">{{ battery.value }}</p>
          <p class="text-xs">{{ battery.title }}</p>
        </li>
      </ul>
    </div>
    <div class="energy_box border-t border-b border-solid">
      <div class="flex px-2 py-1 border-b">
        <div class="w-1/2 text-left">
          <p class="h-8 leading-loose tracking-wide">태양광</p>
        </div>
        <div class="w-1/2 text-right">
          <button class="h-6 my-1 px-2 border rounded-full text-xs"><i class="el-icon-plus mr-1 text-xs font-extrabold"></i>더보기</button>
        </div>
      </div>
      <ul class="flex flex-wrap value_list list-none p-0 overflow-hidden">
        <li v-for="(sun, idx) in sunlightList" :key="'sunlight_' + idx"
            class="w-1/2 text-left p-2 border-b">
          <p class="pb-1 text-sm" :class="sun.color">{{ sun.value }}</p>
          <p class="text-xs">{{ sun.title }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Statistics',
  data () {
    return {
      batteryList: [
        { value: '0 kW', title: '대기', color: 'red_color' },
        { value: '11.5%', title: 'SOC', color: 'blue_color' }
      ],
      sunlightList: [
        { value: '47 kW', title: '현재발전', color: 'red_color' },
        { value: '42.18 MWh', title: '당월발전량', color: 'blue_color' },
        { value: '109 kWh', title: '당일발전량', color: 'blue_color' },
        { value: '669.8 MWh', title: '누적발전량', color: 'blue_color' }
      ]
    }
  }
}
</script>

<style scoped>

</style>
