<template>
  <div>
    <!-- 폼샘플 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">Table Component</h2>
      </div>
      <!-- 버튼 -->
      <div class="w-full lg:w-1/2 text-right mt-2 lg:mt-0">
        <button type="button" class="uiframe_btn btn_pg_clr1">Button</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" disabled>Button</button>
        <button type="button" class="uiframe_btn btn_pg_clr2">Cancel</button>
        <button type="button" class="uiframe_btn btn_pg_clr1 hidden" disabled>Cancel</button>
      </div>
    </div>
    <!-- el table -->
    <div class="w-full">
      <el-table :data="tableData" height="400">
        <el-table-column prop="no" label="no."></el-table-column>
        <el-table-column prop="title" label="제목"></el-table-column>
        <el-table-column prop="name" label="작성자"></el-table-column>
        <el-table-column prop="date" label="작성일"></el-table-column>
        <el-table-column prop="searchCnt" label="조회수"></el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script>
// 스크립트를 정의하는 부분
// 개발자 작업 영역

// [ECMA6] export default 된 부분이 외부에서 import로 사용할 수 있게 된다.
export default {
  name: 'TableComponent',
  data() {
    return {
      tableData: [
        {
          no: '1',
          title: 'Tom',
          name: 'Tom',
          date: 'Tom',
          searchCnt: 'Tom'
        }
      ]
    }
  },
  created() {},
  mounted() {},
  computed: {},
  methods: {}
}
</script>

<style lang="less" scoped>
/* css 혹은 less로 스타일 정의하는 부분 */
/* 퍼블리셔 작업 영역 */
</style>
