<!--
  템플릿 10 - 얕은 조직 트리 + 그리드. 체크 삭제는 allRows 에서 empNo 제거(마스터 논리삭제 패턴과 다름).
  엑셀: exportGridRowsToExcel. API 연동 시 공통 에러 처리 규칙 준수.
-->
<template>
  <div>
    <!-- ① 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 10 - 조직도 트리 + 우측 그리드</h2>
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
            <li v-for="dept in orgTree" :key="dept.deptCd">
              <div class="tpl-tree-node tpl-tree-node--dept">
                <button type="button" class="tpl-tree-toggle" @click="toggleDept(dept.deptCd)">
                  {{ isDeptExpanded(dept.deptCd) ? '-' : '+' }}
                </button>
                <span class="tpl-tree-label" @click="selectDept(dept)">{{ dept.deptNm }}</span>
              </div>
              <ul v-show="isDeptExpanded(dept.deptCd)" class="tpl-tree-child">
                <li v-for="emp in dept.employees" :key="emp.empNo">
                  <div class="tpl-tree-node tpl-tree-node--emp" @click="selectEmp(dept, emp)">
                    {{ emp.empNm }} ({{ emp.empNo }})
                  </div>
                </li>
              </ul>
            </li>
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
 * Template10 — 트리 필터 + 그리드. handleGridDeleteSelection 은 소스 데이터(allRows)에서 행 제거.
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import { tplGridDeleteColumn } from './tplGridDeleteSupport.js'
import { getTemplateProgramList } from '@/api/web/templete/templatePrograms'

export default {
  name: 'Template10OrgTreeGrid',
  components: { AgGrid },
  data() {
    return {
      selectedDeptCd: '',
      selectedEmpNo: '',
      expandedDeptCds: [],
      orgTree: [],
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
      return this.allRows.filter((row) => {
        if (this.selectedEmpNo) return row.empNo === this.selectedEmpNo
        if (this.selectedDeptCd) return row.deptCd === this.selectedDeptCd
        return true
      })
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
      this.orgTree = [
        {
          deptCd: 'D100',
          deptNm: '인사팀',
          employees: [
            { empNo: '10001', empNm: '김인사' },
            { empNo: '10002', empNm: '이채용' }
          ]
        },
        {
          deptCd: 'D200',
          deptNm: '총무팀',
          employees: [
            { empNo: '20001', empNm: '박총무' },
            { empNo: '20002', empNm: '최관리' }
          ]
        }
      ]
      this.allRows = [
        { deptCd: 'D100', deptNm: '인사팀', empNo: '10001', empNm: '김인사', position: '과장', task: '채용기획' },
        { deptCd: 'D100', deptNm: '인사팀', empNo: '10002', empNm: '이채용', position: '대리', task: '면접운영' },
        { deptCd: 'D200', deptNm: '총무팀', empNo: '20001', empNm: '박총무', position: '차장', task: '자산관리' },
        { deptCd: 'D200', deptNm: '총무팀', empNo: '20002', empNm: '최관리', position: '사원', task: '문서관리' }
      ]
      this.expandedDeptCds = this.orgTree.map((dept) => dept.deptCd)
    },
    onGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        api.addEventListener('selectionChanged', this.handleGridDeleteSelection)
      }
      this.refreshGrid()
    },
    /** 체크된 사원을 allRows 에서 제거 후 그리드 갱신 (조직 마스터 데모용) */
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
    /** 조회 버튼: API 연동 시 검색 조건 반영 후 setRowData */
    retrieveGrid() {
      getTemplateProgramList('Template10OrgTreeGrid', {
        selectedDeptCd: this.selectedDeptCd || '',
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
        fileName: 'Template10_OrgTreeGrid.xlsx',
        sheetName: 'Template10'
      })
    },
    selectDept(dept) {
      this.selectedDeptCd = dept.deptCd
      this.selectedEmpNo = ''
      this.refreshGrid()
    },
    selectEmp(dept, emp) {
      this.selectedDeptCd = dept.deptCd
      this.selectedEmpNo = emp.empNo
      this.refreshGrid()
    },
    resetSelection() {
      this.selectedDeptCd = ''
      this.selectedEmpNo = ''
      this.refreshGrid()
    },
    isDeptExpanded(deptCd) {
      return this.expandedDeptCds.includes(deptCd)
    },
    toggleDept(deptCd) {
      if (this.isDeptExpanded(deptCd)) {
        this.expandedDeptCds = this.expandedDeptCds.filter((cd) => cd !== deptCd)
        return
      }
      this.expandedDeptCds = [...this.expandedDeptCds, deptCd]
    },
    refreshGrid() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) api.setRowData(this.filteredRows)
    }
  }
}
</script>

<style lang="less" scoped>
.tpl-tree-node {
  cursor: pointer;
  padding: 4px 6px;
  display: flex;
  align-items: center;
}
.tpl-tree-node--dept {
  font-weight: 700;
}
.tpl-tree-toggle {
  width: 20px;
  height: 20px;
  margin-right: 4px;
  border: 1px solid #c9ced6;
  background: #fff;
  line-height: 1;
}
.tpl-tree-label {
  cursor: pointer;
}
</style>
