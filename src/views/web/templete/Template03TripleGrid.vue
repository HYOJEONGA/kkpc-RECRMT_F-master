<!--
  템플릿 03 - 트리플 그리드 (단계 이동) — 공통 스타일·엑셀은 exportGridRowsToExcel
  - API/프록시 오류 처리: krUnivMst · 가이드 4-5-1 참고
-->
<template>
  <div>
    <!-- ① 제목 + 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 03 - 트리플 그리드</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadLeftExcel">엑셀(좌)</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadMiddleExcel">엑셀(중)</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadRightExcel">엑셀(우)</button>
      </div>
    </div>

    <!-- ② 검색 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">검색조건</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="searchData.condition1" placeholder="조건을 입력하세요" />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 3단 그리드 -->
    <div class="flex flex-row w-full items-center justify-between">
      <div style="width: 29%; min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">전체 목록 (1)</h3>
        </div>
        <ag-grid
          ref="leftGrid"
          :columns="gridColumns"
          :height="500"
          :options="gridOption"
          @grid-ready="onLeftGridReady"
        />
      </div>

      <div style="width: 6.5%; display: flex; flex-direction: column; align-items: center; gap: 10px;">
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveLeftToMiddle" style="font-size: 1.2rem;">▶</button>
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveMiddleToLeft" style="font-size: 1.2rem;">◀</button>
      </div>

      <div style="width: 29%; min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">중간 목록 (2)</h3>
        </div>
        <ag-grid ref="middleGrid" :columns="gridColumns" :height="500" :options="gridOption" />
      </div>

      <div style="width: 6.5%; display: flex; flex-direction: column; align-items: center; gap: 10px;">
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveMiddleToRight" style="font-size: 1.2rem;">▶</button>
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="moveRightToMiddle" style="font-size: 1.2rem;">◀</button>
      </div>

      <div style="width: 29%; min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">최종 목록 (3)</h3>
        </div>
        <ag-grid ref="rightGrid" :columns="gridColumns" :height="500" :options="gridOption" />
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Template03 — 3단 그리드 행 이동. 저장 본문은 우측 list + 필요 시 middle/left.
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import { tplGridTransferSelectColumn } from './tplGridDeleteSupport.js'
import { collectGridRowsForSave } from '@/utils/gridSavePayload'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

const DEMO_COL_COUNT = 10

export default {
  name: 'Template03TripleGrid',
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
    bindTripleDummyRows() {
      if (this.$refs.leftGrid && this.$refs.leftGrid.gridApi) {
        this.$refs.leftGrid.gridApi.setRowData(this.buildMockRows(4))
      }
      if (this.$refs.middleGrid && this.$refs.middleGrid.gridApi) {
        this.$refs.middleGrid.gridApi.setRowData([])
      }
      if (this.$refs.rightGrid && this.$refs.rightGrid.gridApi) {
        this.$refs.rightGrid.gridApi.setRowData([])
      }
    },
    onLeftGridReady() {
      this.bindTripleDummyRows()
    },
    retrieveGrid() {
      const params = {
        condition1: this.searchData.condition1 || ''
      }
      getTemplateProgramList('Template03TripleGrid', params)
        .then((rows) => {
          const leftApi = this.$refs.leftGrid && this.$refs.leftGrid.gridApi
          const middleApi = this.$refs.middleGrid && this.$refs.middleGrid.gridApi
          const rightApi = this.$refs.rightGrid && this.$refs.rightGrid.gridApi
          if (!leftApi || !middleApi || !rightApi) return
          if (Array.isArray(rows) && rows.length) {
            leftApi.setRowData(rows.filter((row) => row._target === 'left'))
            middleApi.setRowData(rows.filter((row) => row._target === 'middle'))
            rightApi.setRowData(rows.filter((row) => row._target === 'right'))
            return
          }
          this.bindTripleDummyRows()
        })
        .catch(() => {
          this.bindTripleDummyRows()
        })
    },
    moveLeftToMiddle() {
      this._moveSelectedRows(this.$refs.leftGrid.gridApi, this.$refs.middleGrid.gridApi)
    },
    moveMiddleToLeft() {
      this._moveSelectedRows(this.$refs.middleGrid.gridApi, this.$refs.leftGrid.gridApi)
    },
    moveMiddleToRight() {
      this._moveSelectedRows(this.$refs.middleGrid.gridApi, this.$refs.rightGrid.gridApi)
    },
    moveRightToMiddle() {
      this._moveSelectedRows(this.$refs.rightGrid.gridApi, this.$refs.middleGrid.gridApi)
    },
    _moveSelectedRows(fromApi, toApi) {
      if (!fromApi || !toApi) return
      const selected = fromApi.getSelectedRows()
      if (selected.length === 0) {
        alert('이동할 항목을 선택해주세요.')
        return
      }
      fromApi.applyTransaction({ remove: selected })
      toApi.applyTransaction({ add: selected })
    },
    saveData() {
      /** glUnivMst 기준: searchData는 명시 키 + 빈 값 '' 고정 (spread 금지). */
      const searchData = {
        condition1: this.searchData.condition1 || ''
      }
      const payload = {
        list: collectGridRowsForSave(this.$refs.rightGrid),
        middleList: collectGridRowsForSave(this.$refs.middleGrid),
        leftList: collectGridRowsForSave(this.$refs.leftGrid),
        searchData
      }
      saveTemplateProgramList('Template03TripleGrid', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template03] 저장 실패', err)
        })
    },
    downloadLeftExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.leftGrid,
        fileName: 'Template03_TripleGrid_Left.xlsx',
        sheetName: 'Left'
      })
    },
    downloadMiddleExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.middleGrid,
        fileName: 'Template03_TripleGrid_Middle.xlsx',
        sheetName: 'Middle'
      })
    },
    downloadRightExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.rightGrid,
        fileName: 'Template03_TripleGrid_Right.xlsx',
        sheetName: 'Right'
      })
    }
  }
}
</script>
