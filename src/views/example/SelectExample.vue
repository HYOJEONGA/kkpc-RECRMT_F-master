<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full text-left mb-2">
      <h2 class="uiframe_tlt_page">Select 샘플</h2>
    </div>
    <!-- 기본 Select -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line mb-4">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl text-lg">기본 Select</h3>
        </div>
      </div>
      <!-- select input -->
      <div class="flex flex-wrap">
        <!-- 선택 영역 1 활성화 -->
        <div class="flex flex-wrap mt-4 w-full lg:w-1/2">
          <div class="w-full lg:w-32 text-left">
            <label class="uiframe_lbl">
              <span class="icon_lbl">카테고리1</span>
            </label>
          </div>
          <div class="w-full lg:w-64">
            <select class="uiframe_cbo w-full">
              <option
                v-for="select in basics.selectList1"
                :key="`select_${select.id}`"
                :value="select.value"
              >{{ select.value }}</option>
            </select>
          </div>
        </div>
        <!-- 선택 영역 2 비활성화 -->
        <div class="flex flex-wrap mt-4 w-full lg:w-1/2">
          <div class="w-full lg:w-32 text-left">
            <label class="uiframe_lbl">
              <span class="icon_lbl">카테고리1-1</span>
            </label>
          </div>
          <div class="w-full lg:w-64">
            <select class="uiframe_cbo w-full" disabled>
              <option
                v-for="select in basics.selectList2"
                :key="`select_${select.id}`"
                :value="select.value"
              >{{ select.value }}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
    <!-- 셀렉트페이지 multselect -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line mb-4">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl text-lg">Multi Select</h3>
        </div>
      </div>
      <!-- select input -->
      <div class="flex flex-wrap">
        <!-- 선택 영역 1 활성화 -->
        <div class="flex flex-wrap mt-4 w-full lg:w-1/2">
          <div class="w-full lg:w-32 text-left">
            <label class="uiframe_lbl">
              <span class="icon_lbl">카테고리4</span>
            </label>
          </div>
          <div class="w-full lg:w-64 select2_custom_style">
            <multiselect
              v-model="multiSelect.value"
              :options="multiSelect.options"
              :options-limit="3"
              :per-page="3"
            ></multiselect>
          </div>
        </div>
        <!-- 선택 영역 2 비활성화 -->
        <div class="flex flex-wrap mt-4 w-full lg:w-1/2">
          <div class="w-full lg:w-32 text-left">
            <label class="uiframe_lbl">
              <span class="icon_lbl">카테고리4-1</span>
            </label>
          </div>
          <div class="w-full lg:w-64 select2_custom_style">
            <multiselect
              v-model="multiSelect.value"
              :options="multiSelect.options"
              :options-limit="5"
              disabled
            ></multiselect>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Multiselect from 'vue-multiselect'

export default {
  name: 'SelectExample',
  components: { Multiselect },
  data() {
    return {
      multiSelect: {
        value: [],
        options: [
          'list',
          'of',
          'options1',
          'options2',
          'options3',
          'options4',
          'options5',
          'options6',
          'options7',
          { name: 'Phoenix', language: 'Elixir' },
          {
            title: 'Explorer',
            desc: 'Discovering new species!',
            img: 'static/posters/creatures.png'
          }
        ]
      },
      basics: {
        selectList1: [
          { id: '1', value: '카테고리1-A' },
          { id: '2', value: '카테고리1-B' }
        ],
        selectList2: [
          { id: '1', value: '카테고리1-A' },
          { id: '2', value: '카테고리1-B' }
        ]
      }
    }
  },
  created: () => {},
  mounted: () => {},
  computed: {},
  methods: {}
}
</script>

<style lang="less" scoped>
</style>
