<!--
  템플릿 11 - 조직도 팝업으로 부서·사원 선택 + 그리드. 삭제: allRows 에서 empNo 제거.
-->
<template>
  <div>
    <!-- ① 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 11 - 부서/사원 조회 + 조직도 선택</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadGridExcel">엑셀다운로드</button>
      </div>
    </div>

    <!-- ② 검색(조직도) -->
    <div class="uiframe_box mb-4">
      <div class="flex flex-wrap">
        <div class="w-full lg:w-1/2 mb-2 lg:mb-0 pr-0 lg:pr-2">
          <label class="uiframe_lbl"><span class="icon_lbl">부서</span></label>
          <div class="flex items-center">
            <input v-model="searchData.deptNm" type="text" class="uiframe_txt w-full" readonly />
            <button type="button" class="uiframe_btn btn_con_clr1 ml-2" @click="openOrgDialog">조직도</button>
          </div>
        </div>
        <div class="w-full lg:w-1/2 pl-0 lg:pl-2">
          <label class="uiframe_lbl"><span class="icon_lbl">사원</span></label>
          <div class="flex items-center">
            <input v-model="searchData.empNm" type="text" class="uiframe_txt w-full" readonly />
            <button type="button" class="uiframe_btn btn_con_clr1 ml-2" @click="openOrgDialog">조직도</button>
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 그리드 -->
    <ag-grid
      ref="mainGrid"
      :columns="gridColumns"
      :height="520"
      :options="gridOption"
      @grid-ready="onGridReady"
    />

    <el-dialog :visible.sync="orgDialogVisible" title="조직도 선택" width="620px" append-to-body>
      <ul class="tpl-tree-root tpl-org-tree">
        <org-deep-tree-node
          v-for="root in orgDeepTree"
          :key="root.id"
          :node="root"
          :expanded-ids="expandedIds"
          @toggle="toggleNode"
          @select-org="onPopupSelectOrg"
          @select-emp="onPopupSelectEmp"
        />
      </ul>
    </el-dialog>
  </div>
</template>

<script>
/**
 * Template11 — 다단계 조직 트리(팝업) + 사원 그리드.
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
  name: 'Template11DeptEmpSearchWithOrgPopup',
  components: { AgGrid, OrgDeepTreeNode },
  data() {
    return {
      orgDialogVisible: false,
      expandedIds: [],
      orgDeepTree: [],
      searchData: {
        deptCd: '',
        deptNm: '',
        deptCds: null,
        empNo: '',
        empNm: ''
      },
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
      this.expandedIds = collectExpandableIds(this.orgDeepTree, [])
      this.allRows = demoOrgGridRows
    },
    onGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.addEventListener('selectionChanged', this.handleGridDeleteSelection)
      }
      this.retrieveGrid()
    },
    handleGridDeleteSelection() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const nodes = api.getSelectedNodes()
      if (!nodes.length) return
      const empNos = new Set(nodes.map((n) => n.data && n.data.empNo).filter(Boolean))
      this.allRows = this.allRows.filter((r) => !empNos.has(r.empNo))
      api.deselectAll()
      this.retrieveGrid()
    },
    downloadGridExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template11_DeptEmpSearch.xlsx',
        sheetName: 'Template11'
      })
    },
    openOrgDialog() {
      this.orgDialogVisible = true
    },
    toggleNode(id) {
      if (this.expandedIds.includes(id)) {
        this.expandedIds = this.expandedIds.filter((x) => x !== id)
      } else {
        this.expandedIds = [...this.expandedIds, id]
      }
    },
    onPopupSelectOrg(node) {
      const cds = collectDeptCdsInSubtree(node)
      this.searchData.deptCds = cds
      this.searchData.deptNm = node.name
      this.searchData.deptCd = cds.length === 1 ? cds[0] : ''
      this.searchData.empNo = ''
      this.searchData.empNm = ''
      this.orgDialogVisible = false
      this.retrieveGrid()
    },
    onPopupSelectEmp(node) {
      const row = this.allRows.find((r) => r.empNo === node.empNo)
      if (!row) return
      this.searchData.deptCd = row.deptCd
      this.searchData.deptNm = row.deptNm
      this.searchData.deptCds = [row.deptCd]
      this.searchData.empNo = row.empNo
      this.searchData.empNm = row.empNm
      this.orgDialogVisible = false
      this.retrieveGrid()
    },
    retrieveGrid() {
      getTemplateProgramList('Template11DeptEmpSearchWithOrgPopup', {
        deptCd: this.searchData.deptCd || '',
        empNo: this.searchData.empNo || ''
      })
        .then((rows) => {
          if (Array.isArray(rows) && rows.length) {
            this.allRows = rows
          }
          const filtered = this.allRows.filter((row) => {
            if (this.searchData.empNo) return row.empNo === this.searchData.empNo
            if (Array.isArray(this.searchData.deptCds)) {
              if (!this.searchData.deptCds.length) return false
              return this.searchData.deptCds.includes(row.deptCd)
            }
            if (this.searchData.deptCd) return row.deptCd === this.searchData.deptCd
            return true
          })
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(filtered)
        })
        .catch(() => {
          const filtered = this.allRows.filter((row) => {
            if (this.searchData.empNo) return row.empNo === this.searchData.empNo
            if (Array.isArray(this.searchData.deptCds)) {
              if (!this.searchData.deptCds.length) return false
              return this.searchData.deptCds.includes(row.deptCd)
            }
            if (this.searchData.deptCd) return row.deptCd === this.searchData.deptCd
            return true
          })
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(filtered)
        })
    }
  }
}
</script>

<style lang="less" scoped>
.tpl-tree-root {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 420px;
  overflow: auto;
}
</style>
