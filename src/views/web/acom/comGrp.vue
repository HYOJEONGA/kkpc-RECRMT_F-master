<template>
  <div>
    <!-- 헤더 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">공통코드 그룹 관리</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
      </div>
    </div>

    <!-- 조회영역 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <!-- 조회조건 1 -->
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">그룹코드/명</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="searchData.condition1" placeholder="코드 또는 그룹명을 입력하세요" />
          </div>
        </div>
      </div>
    </div>

    <!-- 듀얼그리드 영역 -->
    <div class="flex flex-row w-full items-center justify-between">
      <!-- 좌측 그리드 (그룹) -->
      <div style="width: 45%; min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">공통코드 그룹 목록</h3>
        </div>
        <ag-grid
          ref="leftGrid"
          :columns="groupColumns"
          :height="500"
          :options="gridOption"
        ></ag-grid>
      </div>

      <!-- 가운데 이동 버튼 -->
      <div style="width: 10%; display: flex; flex-direction: column; align-items: center; gap: 10px;">
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveToRight" style="font-size: 1.2rem;">▶</button>
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveToLeft" style="font-size: 1.2rem;">◀</button>
      </div>

      <!-- 우측 그리드 (코드) -->
      <div style="width: 45%; min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">선택된 코드 목록</h3>
        </div>
        <ag-grid
          ref="rightGrid"
          :columns="codeColumns"
          :height="500"
          :options="gridOption"
        ></ag-grid>
      </div>
    </div>
  </div>
</template>

<script>
import AgGrid from '@/components/grid/AgGrid'

export default {
  name: 'ComGrp',
  components: {
    AgGrid
  },
  data() {
    return {
      searchData: {
        condition1: ''
      },
      groupColumns: [],
      codeColumns: [],
      gridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true
      }
    }
  },
  mounted() {
    this.initGrid()
  },
  methods: {
    initGrid() {
      // 그룹 그리드 컬럼 설정
      this.groupColumns = [
        {
          field: 'grpCd',
          headerName: '그룹코드',
          headerCheckboxSelection: true,
          checkboxSelection: true,
          flex: 1
        },
        { field: 'grpNm', headerName: '그룹명', flex: 1.5 },
        { field: 'useYn', headerName: '사용여부', flex: 0.8 }
      ]

      // 상세 코드 그리드 컬럼 설정
      this.codeColumns = [
        {
          field: 'cd',
          headerName: '코드',
          headerCheckboxSelection: true,
          checkboxSelection: true,
          flex: 1
        },
        { field: 'cdNm', headerName: '코드명', flex: 1.5 },
        { field: 'sort', headerName: '정렬', flex: 0.8 }
      ]
    },
    retrieveGrid() {
      console.log('공통코드 그룹 조회')

      const mockGroups = [
        { grpCd: 'G001', grpNm: '채용관리상태', useYn: 'Y' },
        { grpCd: 'G002', grpNm: '직급구분', useYn: 'Y' },
        { grpCd: 'G003', grpNm: '부서구분', useYn: 'Y' },
        { grpCd: 'G004', grpNm: '지역코드', useYn: 'N' }
      ]

      if (this.$refs.leftGrid && this.$refs.leftGrid.gridApi) {
        this.$refs.leftGrid.gridApi.setRowData(mockGroups)
      }
      if (this.$refs.rightGrid && this.$refs.rightGrid.gridApi) {
        this.$refs.rightGrid.gridApi.setRowData([])
      }
    },
    moveToRight() {
      const leftApi = this.$refs.leftGrid.gridApi
      const rightApi = this.$refs.rightGrid.gridApi
      if (!leftApi || !rightApi) return

      const selectedRows = leftApi.getSelectedRows()
      if (selectedRows.length === 0) {
        alert('왼쪽에서 이동할 항목을 선택해주세요.')
        return
      }

      leftApi.applyTransaction({ remove: selectedRows })
      rightApi.applyTransaction({ add: selectedRows })
    },
    moveToLeft() {
      const leftApi = this.$refs.leftGrid.gridApi
      const rightApi = this.$refs.rightGrid.gridApi
      if (!leftApi || !rightApi) return

      const selectedRows = rightApi.getSelectedRows()
      if (selectedRows.length === 0) {
        alert('오른쪽에서 되돌릴 항목을 선택해주세요.')
        return
      }

      rightApi.applyTransaction({ remove: selectedRows })
      leftApi.applyTransaction({ add: selectedRows })
    },
    saveData() {
      console.log('공통코드 그룹 및 코드 저장')
      alert('저장되었습니다.')
    }
  }
}
</script>
