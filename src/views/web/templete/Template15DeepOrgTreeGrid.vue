<!--
  템플릿 15 - 다단계 조직 트리(OrgDeepTreeNode) + 그리드. 삭제 UX는 Template10 과 동일(allRows 필터).
-->
<template>
  <div>
    <!-- ① 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 15 - 다단계 조직도 트리 + 우측 그리드</h2>
        <p class="text-sm text-gray-600 mt-1">
          회사 → 최상위 조직 → 상위 조직 → 중간 조직 → 부서 → 사원 구조 샘플 (연결선 없음)
        </p>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadGridExcel">엑셀다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="resetSelection">선택초기화</button>
      </div>
    </div>

    <!-- ② 트리 / ③ 그리드 -->
    <div class="flex flex-wrap">
      <div class="w-full lg:w-1/3 pr-0 lg:pr-2 mb-4 lg:mb-0">
        <div class="uiframe_box" style="min-height: 560px;">
          <div class="uiframe_tlt_pnl_linep mb-2">
            <h3 class="uiframe_tlt_pnl">조직도</h3>
          </div>
          <ul class="tpl-tree-root tpl-org-tree">
            <org-deep-tree-node
              v-for="root in orgDeepTree"
              :key="root.id"
              :node="root"
              :expanded-ids="expandedIds"
              @toggle="toggleNode"
              @select-org="selectOrg"
              @select-emp="selectEmp"
            />
          </ul>
        </div>
      </div>
      <div class="w-full lg:w-2/3 pl-0 lg:pl-2">
        <div class="uiframe_box" style="min-height: 560px;">
          <div class="uiframe_tlt_pnl_linep mb-2">
            <h3 class="uiframe_tlt_pnl">사원목록 {{ filteredRows.length }} 건</h3>
          </div>
          <ag-grid
            ref="mainGrid"
            :columns="gridColumns"
            :height="500"
            :options="gridOption"
            @grid-ready="onGridReady"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Template15 — 깊은 조직 트리 + 필터 그리드 (demoOrgDeepTree / demoOrgGridRows).
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import OrgDeepTreeNode from './OrgDeepTreeNode.vue'
import {
  collectExpandableIds,
  collectDeptCdsInSubtree,
  demoOrgDeepTree,
  demoOrgGridRows
} from './orgDeepTreeDemo.js'
import { tplGridDeleteColumn } from './tplGridDeleteSupport.js'
import { getTemplateProgramList } from '@/api/web/templete/templatePrograms'

export default {
  name: 'Template15DeepOrgTreeGrid',
  components: { AgGrid, OrgDeepTreeNode },
  data() {
    return {
      selectedDeptCds: null,
      selectedEmpNo: '',
      expandedIds: [],
      orgDeepTree: [],
      allRows: [],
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
  computed: {
    filteredRows() {
      if (this.selectedEmpNo) {
        return this.allRows.filter((row) => row.empNo === this.selectedEmpNo)
      }
      if (this.selectedDeptCds !== null) {
        if (!this.selectedDeptCds.length) return []
        const set = new Set(this.selectedDeptCds)
        return this.allRows.filter((row) => set.has(row.deptCd))
      }
      return this.allRows
    }
  },
  mounted() {
    this.initColumns()
    this.initData()
  },
  methods: {
    initColumns() {
      this.gridColumns = [
        {
          colId: 'tplRowSelect',
          headerName: '삭제',
          width: 110,
          maxWidth: 120,
          minWidth: 100,
          flex: 0,
          sortable: false,
          filter: false,
          resizable: false,
          suppressMenu: true,
          checkboxSelection: true,
          headerCheckboxSelection: true,
          headerCheckboxSelectionFilteredOnly: false
        },
        { field: 'deptNm', headerName: '부서', minWidth: 140 },
        { field: 'empNo', headerName: '사번', minWidth: 120 },
        { field: 'empNm', headerName: '사원명', minWidth: 120 },
        { field: 'position', headerName: '직급', minWidth: 120 },
        { field: 'task', headerName: '업무', minWidth: 180 }
      ]
    },
    initData() {
      this.orgDeepTree = demoOrgDeepTree
      this.allRows = demoOrgGridRows
      this.expandedIds = collectExpandableIds(this.orgDeepTree, [])
    },
    onGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.addEventListener('selectionChanged', this.handleGridDeleteSelection)
      }
      this.refreshGrid()
    },
    handleGridDeleteSelection() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const nodes = api.getSelectedNodes()
      if (!nodes.length) return
      const empNos = new Set(nodes.map((n) => n.data && n.data.empNo).filter(Boolean))
      this.allRows = this.allRows.filter((r) => !empNos.has(r.empNo))
      api.deselectAll()
      this.refreshGrid()
    },
    retrieveGrid() {
      getTemplateProgramList('Template15DeepOrgTreeGrid', {
        selectedEmpNo: this.selectedEmpNo || ''
      })
        .then((rows) => {
          if (Array.isArray(rows) && rows.length) {
            this.allRows = rows
          }
          this.refreshGrid()
        })
        .catch(() => {
          this.refreshGrid()
        })
    },
    downloadGridExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template15_DeepOrgTreeGrid.xlsx',
        sheetName: 'Template15'
      })
    },
    toggleNode(id) {
      if (this.expandedIds.includes(id)) {
        this.expandedIds = this.expandedIds.filter((x) => x !== id)
      } else {
        this.expandedIds = [...this.expandedIds, id]
      }
    },
    selectOrg(node) {
      this.selectedEmpNo = ''
      this.selectedDeptCds = collectDeptCdsInSubtree(node)
      this.refreshGrid()
    },
    selectEmp(node) {
      this.selectedDeptCds = null
      this.selectedEmpNo = node.empNo
      this.refreshGrid()
    },
    resetSelection() {
      this.selectedDeptCds = null
      this.selectedEmpNo = ''
      this.refreshGrid()
    },
    refreshGrid() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) api.setRowData(this.filteredRows)
    }
  }
}
</script>

<style lang="less" scoped>
.tpl-tree-root {
  list-style: none;
  margin: 0;
  padding: 0;
}
</style>
