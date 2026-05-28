<template>
  <div>
    <!-- 폼샘플 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full text-left">
        <h2 class="uiframe_tlt_page">Table Component</h2>
      </div>
    </div>
    <!-- el table component 영역 -->
    <div class="w-full">
      <!-- 검색 -->
      <div class="bbs_search mb-2 text-right">
        <input type="text" class="uiframe_txt tui_select" title="검색어">
        <button type="button" class="uiframe_btn btn_con_clr1 align-top lg:uiframe_btn_srch_lg">검색</button>
      </div>
      <el-table-pagination
        ref="elTablePaginationSample"
        :columns="tableColumns"
        :retrieveData="retrieveData"
        :retrieveApi="retrieveTableApi"
        :heights="339"
      ></el-table-pagination>
    </div>
  </div>
</template>
<script>
import { getMenus } from '@/api/common/menu.js'
import ElTablePagination from '@/components/ElementUITable.vue'

export default {
  name: 'ElementUITableCompnentExample',
  components: {
    ElTablePagination
  },
  data() {
    return {
      tableColumns: [
        { prop: 'menu_id', label: '메뉴 ID', minWidth: 150, align: 'center' },
        { prop: 'title', label: '메뉴명', minWidth: 200 },
        { prop: 'href', label: 'href', minWidth: 150 }
      ],
      retrieveData: {}
    }
  },
  computed: {
    retrieveTableApi() {
      return getMenus
    }
  },
  created() {},
  mounted() {
    this.onSubmit()
  },
  methods: {
    onSubmit() {
      this.$refs.elTablePaginationSample.retrieve()
    }
  }
}
</script>
