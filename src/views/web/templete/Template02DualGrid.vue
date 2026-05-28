<!--
  템플릿 02 - 듀얼 그리드 (좌: 대기 / 우: 확정) — 마스터 화면과 동일한 코딩 스타일
  - 체크 컬럼은 tplGridTransferSelectColumn (이동용 선택, 삭제 컬럼명은 '선택')
  - API 연동 시: request.js 인터셉터, 조회 실패 시 그리드 비우기(.catch) 패턴 권장 (glUnivMst retrieveGrid 참고)
-->
<template>
  <div>
    <!-- ① 제목 + 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 02 - 듀얼 그리드</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadLeftExcel">엑셀(좌)</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadRightExcel">엑셀(우)</button>
      </div>
    </div>

    <!-- ② 검색 조건 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">조건 1</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="searchData.condition1" placeholder="조건을 입력하세요" />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 좌·우 그리드 + 이동 버튼 -->
    <div class="flex flex-row w-full items-center justify-between">
      <div style="width: 45%; min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">전체 목록</h3>
        </div>
        <ag-grid
          ref="leftGrid"
          :columns="gridColumns"
          :height="500"
          :options="gridOption"
          @grid-ready="onLeftGridReady"
        />
      </div>

      <div style="width: 10%; display: flex; flex-direction: column; align-items: center; gap: 10px;">
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveToRight" style="font-size: 1.2rem;">▶</button>
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveToLeft" style="font-size: 1.2rem;">◀</button>
      </div>

      <div style="width: 45%; min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">선택된 목록</h3>
        </div>
        <ag-grid
          ref="rightGrid"
          :columns="gridColumns"
          :height="500"
          :options="gridOption"
        />
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Template02 — 듀얼 그리드 + 행 이동
 * 저장 시 보통 우측(확정) 목록을 본문으로 하고 좌측은 필요 시 함께 전달.
 * API 모듈에서 axios 에러를 빈 .catch 로 삼키지 말 것.
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import { tplGridTransferSelectColumn } from './tplGridDeleteSupport.js'
import { collectGridRowsForSave } from '@/utils/gridSavePayload'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

const DEMO_COL_COUNT = 10

export default {
  name: 'Template02DualGrid',
  components: {
    AgGrid
  },
  data() {
    return {
      searchData: {
        condition1: ''
      },
      gridColumns: [],
      gridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      }
    }
  },
  mounted() {
    this.initGrid()
  },
  methods: {
    initGrid() {
      const cols = []
      cols.push({ ...tplGridTransferSelectColumn })
      cols.push({
        field: 'col1',
        headerName: '항목 1',
        flex: 1
      })
      for (let i = 2; i <= DEMO_COL_COUNT; i++) {
        cols.push({
          field: `col${i}`,
          headerName: `컬럼 ${i}`,
          flex: 1,
          editable: false
        })
      }
      this.gridColumns = cols
    },
    buildMockRows(rowCount = 4) {
      const rows = []
      for (let i = 1; i <= rowCount; i++) {
        const row = {}
        for (let j = 1; j <= DEMO_COL_COUNT; j++) {
          row[`col${j}`] = `데이터 ${i}-${j}`
        }
        rows.push(row)
      }
      return rows
    },
    bindLeftDummyRows() {
      if (this.$refs.leftGrid && this.$refs.leftGrid.gridApi) {
        this.$refs.leftGrid.gridApi.setRowData(this.buildMockRows(4))
      }
      if (this.$refs.rightGrid && this.$refs.rightGrid.gridApi) {
        this.$refs.rightGrid.gridApi.setRowData([])
      }
    },
    onLeftGridReady() {
      this.bindLeftDummyRows()
    },
    retrieveGrid() {
      const params = {
        condition1: this.searchData.condition1 || ''
      }
      getTemplateProgramList('Template02DualGrid', params)
        .then((rows) => {
          const leftApi = this.$refs.leftGrid && this.$refs.leftGrid.gridApi
          const rightApi = this.$refs.rightGrid && this.$refs.rightGrid.gridApi
          if (!leftApi || !rightApi) return
          if (Array.isArray(rows) && rows.length) {
            const leftList = rows.filter((row) => row._target !== 'right')
            const rightList = rows.filter((row) => row._target === 'right')
            leftApi.setRowData(leftList)
            rightApi.setRowData(rightList)
            return
          }
          this.bindLeftDummyRows()
        })
        .catch(() => {
          this.bindLeftDummyRows()
        })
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
    /**
     * 저장: 확정 데이터는 우측 그리드 기준. API 후 this.retrieveGrid() 로 재조회 권장.
     */
    saveData() {
      /** glUnivMst 기준: searchData는 명시 키 + 빈 값 '' 고정 (spread 금지). */
      const searchData = {
        condition1: this.searchData.condition1 || ''
      }
      const payload = {
        list: collectGridRowsForSave(this.$refs.rightGrid),
        leftList: collectGridRowsForSave(this.$refs.leftGrid),
        searchData
      }
      saveTemplateProgramList('Template02DualGrid', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template02] 저장 실패', err)
        })
    },
    downloadLeftExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.leftGrid,
        fileName: 'Template02_DualGrid_Left.xlsx',
        sheetName: 'Left'
      })
    },
    downloadRightExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.rightGrid,
        fileName: 'Template02_DualGrid_Right.xlsx',
        sheetName: 'Right'
      })
    }
  }
}
</script>
