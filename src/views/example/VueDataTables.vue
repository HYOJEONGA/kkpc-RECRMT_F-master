<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">VueDataTables</h2>
    </div>
    <!-- 메뉴 설명 -->
    <div class="w-full">
      <div class="text-left bg-grey-lighter">
        <div class="px-2 py-3">
          <i class="el-icon-info"></i>
          {{$t('vueDataTable.label.default-example-created')}}
        </div>
      </div>
    </div>
    <!-- 테이블 -->
    <div class="w-full mt-2">
      <!-- vue-data-tables -->
      <data-tables
        :data="data"
        :pagination-props="{ pageSizes: [5, 10, 15], background: true }"
        :current-page="2"
        :filters="filters"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column
          v-for="title in titles"
          :prop="title.prop"
          :label="title.label"
          :key="title.label"
          sortable="custom"
        ></el-table-column>
      </data-tables>
    </div>
  </div>
</template>

<script>
import { getMenus } from '@/api/common/menu'
export default {
  name: 'VueDataTables',
  components: {},
  data() {
    return {
      // 테이블에 들어갈 데이터
      data: [],
      // 테이블 컬럼 정의
      titles: [
        {
          prop: 'href',
          label: 'URL주소'
        },
        {
          prop: 'menu_id',
          label: '메뉴 ID'
        },
        {
          prop: 'prnt_menu_id',
          label: '상위 메뉴 ID'
        },
        {
          prop: 'menulevel',
          label: '메뉴 레벨'
        },
        {
          prop: 'title',
          label: '메뉴 명'
        }
      ],
      // 필터링 기능 정의
      filters: [
        {
          prop: 'title',
          value: ''
        },
        {
          prop: 'menulevel',
          value: []
        }
      ]
    }
  },
  created() {},
  mounted() {
    // 테이블에 표시할 데이터를 가져온다.
    getMenus().then(res => {
      this.data = res
    }).catch(() => {})
  },
  computed: {},
  methods: {}
}
</script>

<style scoped>
</style>
