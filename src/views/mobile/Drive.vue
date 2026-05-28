<template>
  <div class="pb-10">
    <div class="flex title_box border-t border-b border-solid">
      <form name="" class="title_select_box w-2/5 h-8 py-1">
        <select class="frame_cbo h-full mx-2 border-0 leading-normal max-w-full p-0">
          <option value="hidden">태양광 인버터</option>
          <option value="">태양광 인버터</option>
        </select>
      </form>
      <div class="flex w-3/5">
        <p class="w-1/2">
          <router-link to="/mobile/breakdown" class="block h-8 py-1 text-sm no-underline border-r border-l">고장이력</router-link>
        </p>
        <p class="w-1/2">
          <router-link to="/mobile/drive" class="block h-8 py-1 text-sm no-underline a_select">운전이력</router-link>
        </p>
      </div>
    </div>
    <div class="flex p-1 pt-2 date_box">
      <div class="w-1/2">
        <input type="date" name="bday" v-model="date" placeholder="연도-월-일"
          class="uiframe_txt w-full h-8 rounded-sm leading-normal text-sm px-1">
      </div>
      <div class="flex w-1/2">
        <button class="border-solid border rounded-sm py-1 h-8 text-sm"><i class="el-icon-date"></i>조회</button>
        <button class="border-solid border rounded-sm py-1 h-8 text-sm"><i class="el-icon-document"></i>다운</button>
      </div>
    </div>
    <div class="select_box">
      <form name="" class="w-full p-1">
        <select class="frame_cbo w-full h-8 border border-solid rounded-sm leading-normal max-w-full px-1">
          <option value="hidden">태양광 인버터</option>
          <option value="">태양광 인버터</option>
        </select>
      </form>
    </div>
    <div class="data_box p-1">
      <table class="w-full border border-b-0">
        <tr class="border-b text-sm">
          <th class="font-normal w-1/5 py-1 border-r">일자</th>
          <th class="font-normal w-1/5 py-1 border-r">시간</th>
          <th class="font-normal w-1/5 py-1 border-r">NO</th>
          <th class="font-normal w-1/5 py-1">고장이력</th>
        </tr>
        <tbody v-if="dataList.length">
          <tr class="text-sm border-b" v-for="(data, idx) in dataList" :key="'data_' + idx">
            <td class="py-1 border-r">{{ data.date }}</td>
            <td class="py-1 border-r">{{ data.time }}</td>
            <td class="py-1 border-r">{{ data.no }}</td>
            <td class="py-1">{{ data.breakdown }}</td>
          </tr>
        </tbody>
        <tr v-else class="text-sm border-b">
          <td colspan="4" class="py-4"><i class="el-icon-warning"></i>조회된 데이터가 없습니다.</td>
        </tr>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Drive',
  data () {
    return {
      dataList: [
        // { date: '2019-02-01', time: '09:00', no: 1, breakdown: 0 },
        // { date: '2019-02-08', time: '18:00', no: 2, breakdown: 0 },
        // { date: '2019-02-12', time: '21:00', no: 3, breakdown: 0 }
      ],
      date: new Date()
    }
  }
}
</script>

<style scoped>

</style>
