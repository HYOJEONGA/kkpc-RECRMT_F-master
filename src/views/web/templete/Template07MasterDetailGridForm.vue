<!--
  템플릿 07 - 마스터·디테일 그리드 + 우측 폼 (공통 스타일)
  - 엑셀: exportGridRowsToExcel. 저장 후 retrieveGrid() 패턴 권장.
-->
<template>
  <div>
    <!-- ① 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 07 - 마스터·디테일 그리드 + 상세폼</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="addMasterRow">마스터 추가</button>
        <button type="button" class="uiframe_btn btn_pg_clr2" @click="addDetailRow" :disabled="!selectedMasterId">디테일 추가</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadMasterExcel">엑셀(마스터)</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadDetailExcel">엑셀(디테일)</button>
      </div>
    </div>

    <!-- ② 마스터/디테일 그리드 + ③ 상세 폼 -->
    <div class="flex flex-row w-full gap-4 items-stretch">
      <div class="w-full lg:w-1/2 flex flex-col gap-4">
        <div style="min-height: 240px;">
          <div class="uiframe_tlt_pnl_linep mb-2">
            <h3 class="uiframe_tlt_pnl">마스터</h3>
          </div>
          <ag-grid
            ref="masterGrid"
            :columns="masterColumns"
            :height="260"
            :options="masterGridOption"
            @grid-ready="onMasterGridReady"
          ></ag-grid>
        </div>
        <div style="min-height: 240px;">
          <div class="uiframe_tlt_pnl_linep mb-2">
            <h3 class="uiframe_tlt_pnl">디테일 (선택된 마스터 하위)</h3>
          </div>
          <ag-grid
            ref="detailGrid"
            :columns="detailColumns"
            :height="260"
            :options="detailGridOption"
            @grid-ready="onDetailGridReady"
          ></ag-grid>
        </div>
      </div>

      <div class="w-full lg:w-1/2 uiframe_box" style="min-height: 300px;">
        <div class="uiframe_tlt_pnl_linep mb-4">
          <h3 class="uiframe_tlt_pnl">{{ formTitle }}</h3>
        </div>

        <template v-if="formMode === 'master'">
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2">
              <label class="uiframe_lbl"><span class="icon_lbl">프로젝트 코드</span></label>
            </div>
            <div class="w-2/3">
              <input type="text" class="uiframe_txt w-full" v-model="masterForm.projectCode" :disabled="!selectedMasterId" />
            </div>
          </div>
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2">
              <label class="uiframe_lbl"><span class="icon_lbl">프로젝트명</span></label>
            </div>
            <div class="w-2/3">
              <input type="text" class="uiframe_txt w-full" v-model="masterForm.projectName" :disabled="!selectedMasterId" />
            </div>
          </div>
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2">
              <label class="uiframe_lbl"><span class="icon_lbl">상태</span></label>
            </div>
            <div class="w-2/3">
              <common-select-filter
                v-model="masterForm.status"
                :options="statusOptions"
                :multiple="false"
                :include-all-option="false"
                :disabled="!selectedMasterId"
                :select-class="'w-full'"
                placeholder="상태"
              />
            </div>
          </div>
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2">
              <label class="uiframe_lbl"><span class="icon_lbl">예산(만원)</span></label>
            </div>
            <div class="w-2/3">
              <input type="number" class="uiframe_txt w-full" v-model.number="masterForm.budgetMan" :disabled="!selectedMasterId" />
            </div>
          </div>
        </template>

        <template v-else-if="formMode === 'detail'">
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2">
              <label class="uiframe_lbl"><span class="icon_lbl">항목명</span></label>
            </div>
            <div class="w-2/3">
              <input type="text" class="uiframe_txt w-full" v-model="detailForm.itemName" :disabled="!selectedDetailId" />
            </div>
          </div>
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2">
              <label class="uiframe_lbl"><span class="icon_lbl">수량</span></label>
            </div>
            <div class="w-2/3">
              <input type="number" class="uiframe_txt w-full" v-model.number="detailForm.qty" :disabled="!selectedDetailId" />
            </div>
          </div>
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2">
              <label class="uiframe_lbl"><span class="icon_lbl">단가</span></label>
            </div>
            <div class="w-2/3">
              <input type="number" class="uiframe_txt w-full" v-model.number="detailForm.unitPrice" :disabled="!selectedDetailId" />
            </div>
          </div>
          <div class="flex flex-wrap w-full mb-3">
            <div class="w-1/3 text-left pr-2 align-top">
              <label class="uiframe_lbl"><span class="icon_lbl">비고</span></label>
            </div>
            <div class="w-2/3">
              <textarea class="uiframe_txt w-full" rows="3" v-model="detailForm.note" :disabled="!selectedDetailId"></textarea>
            </div>
          </div>
        </template>

        <p v-else class="text-gray-500">마스터 또는 디테일 행을 선택하세요.</p>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Template07 — 마스터 선택 시 디테일 그리드·폼 연동. API 에러 전파·조회 .catch 는 krUnivMst 참고.
 */
import AgGrid from '@/components/grid/AgGrid'
import CommonSelectFilter from '@/components/CommonSelectFilter'
import { exportGridRowsToExcel } from '@/utils/excel'
import { collectGridRowsForSave } from '@/utils/gridSavePayload'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

let _seq = 200

function nextId(prefix) {
  _seq += 1
  return `${prefix}-${_seq}`
}

export default {
  name: 'Template07MasterDetailGridForm',
  components: { AgGrid, CommonSelectFilter },
  data() {
    return {
      allDetailRows: [],
      statusOptions: ['계획', '진행', '완료'],
      formMode: null,
      selectedMasterId: null,
      selectedDetailId: null,
      syncingForm: false,
      masterForm: {
        projectCode: '',
        projectName: '',
        status: '계획',
        budgetMan: 0
      },
      detailForm: {
        itemName: '',
        qty: 0,
        unitPrice: 0,
        note: ''
      },
      masterColumns: [],
      detailColumns: [],
      masterGridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: false,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      },
      detailGridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: false,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      }
    }
  },
  computed: {
    formTitle() {
      if (this.formMode === 'master') return '마스터 상세'
      if (this.formMode === 'detail') return '디테일 상세'
      return '상세 입력'
    }
  },
  watch: {
    masterForm: {
      deep: true,
      handler() {
        if (this.syncingForm || this.formMode !== 'master' || !this.selectedMasterId) return
        this.applyMasterFormToGrid()
      }
    },
    detailForm: {
      deep: true,
      handler() {
        if (this.syncingForm || this.formMode !== 'detail' || !this.selectedDetailId) return
        this.applyDetailFormToGrid()
      }
    }
  },
  mounted() {
    // 그리드 컬럼 정의만; 데이터는 onMasterGridReady 등에서 바인딩
    this.initColumns()
  },
  methods: {
    initColumns() {
      this.masterColumns = [
        { field: 'projectCode', headerName: '프로젝트 코드', flex: 1 },
        { field: 'projectName', headerName: '프로젝트명', flex: 1.4 },
        { field: 'status', headerName: '상태', flex: 0.8 },
        {
          field: 'budgetMan',
          headerName: '예산(만원)',
          flex: 1,
          valueFormatter: (p) => (p.value == null ? '' : Number(p.value).toLocaleString())
        }
      ]
      this.detailColumns = [
        { field: 'itemName', headerName: '항목', flex: 1.2 },
        { field: 'qty', headerName: '수량', flex: 0.7 },
        {
          field: 'unitPrice',
          headerName: '단가',
          flex: 1,
          valueFormatter: (p) => (p.value == null ? '' : Number(p.value).toLocaleString())
        },
        { field: 'note', headerName: '비고', flex: 1.3 }
      ]
    },
    buildMockMaster() {
      return [
        {
          id: 'PRJ-A1',
          projectCode: 'P-2026-001',
          projectName: '인사 시스템 고도화',
          status: '진행',
          budgetMan: 45000
        },
        {
          id: 'PRJ-A2',
          projectCode: 'P-2026-002',
          projectName: '모바일 결재 연동',
          status: '계획',
          budgetMan: 28000
        },
        {
          id: 'PRJ-A3',
          projectCode: 'P-2026-003',
          projectName: '그룹웨어 SSO',
          status: '완료',
          budgetMan: 12000
        }
      ]
    },
    buildMockDetails() {
      return [
        {
          id: 'D-1',
          masterId: 'PRJ-A1',
          itemName: '요구사항 정리',
          qty: 1,
          unitPrice: 2000000,
          note: '1차 더미'
        },
        {
          id: 'D-2',
          masterId: 'PRJ-A1',
          itemName: '화면 설계',
          qty: 2,
          unitPrice: 3500000,
          note: 'UI/UX'
        },
        {
          id: 'D-3',
          masterId: 'PRJ-A2',
          itemName: 'API 명세',
          qty: 1,
          unitPrice: 1500000,
          note: ''
        },
        {
          id: 'D-4',
          masterId: 'PRJ-A3',
          itemName: '인증 모듈',
          qty: 3,
          unitPrice: 4000000,
          note: 'OAuth'
        }
      ]
    },
    bindGrids() {
      const mApi = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      const dApi = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (mApi) {
        mApi.setRowData(this.buildMockMaster())
      }
      this.allDetailRows = this.buildMockDetails()
      if (dApi) {
        dApi.setRowData([])
      }
    },
    refreshDetailGrid() {
      const dApi = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!dApi || !this.selectedMasterId) {
        if (dApi) dApi.setRowData([])
        return
      }
      const filtered = this.allDetailRows.filter((r) => r.masterId === this.selectedMasterId)
      dApi.setRowData(filtered)
    },
    onMasterGridReady() {
      this.$nextTick(() => {
        this.bindGrids()
        const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
        if (api) {
          api.addEventListener('selectionChanged', this.onMasterSelectionChanged)
        }
        const first = this.buildMockMaster()[0]
        if (first) {
          this.$nextTick(() => this.selectMasterById(first.id))
        }
      })
    },
    onDetailGridReady() {
      this.$nextTick(() => {
        const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
        if (api) {
          api.addEventListener('selectionChanged', this.onDetailSelectionChanged)
        }
        this.refreshDetailGrid()
      })
    },
    selectMasterById(id) {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api) return
      api.deselectAll()
      api.forEachNode((node) => {
        if (node.data && node.data.id === id) {
          node.setSelected(true, true)
        }
      })
    },
    selectDetailById(id) {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!api) return
      api.deselectAll()
      api.forEachNode((node) => {
        if (node.data && node.data.id === id) {
          node.setSelected(true, true)
        }
      })
    },
    onMasterSelectionChanged() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api) return
      const nodes = api.getSelectedNodes()
      if (!nodes.length) {
        this.selectedMasterId = null
        this.formMode = null
        this.refreshDetailGrid()
        return
      }
      const data = nodes[0].data
      this.selectedMasterId = data.id
      this.syncingForm = true
      this.formMode = 'master'
      this.selectedDetailId = null
      this.masterForm = {
        projectCode: data.projectCode || '',
        projectName: data.projectName || '',
        status: data.status || '계획',
        budgetMan: data.budgetMan != null ? data.budgetMan : 0
      }
      this.$nextTick(() => {
        this.syncingForm = false
      })
      this.refreshDetailGrid()
      const dApi = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (dApi) {
        dApi.deselectAll()
      }
    },
    onDetailSelectionChanged() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!api) return
      const nodes = api.getSelectedNodes()
      if (!nodes.length) {
        if (this.selectedMasterId) {
          this.formMode = 'master'
          this.selectedDetailId = null
          const mApi = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
          if (mApi) {
            const mn = mApi.getSelectedNodes()
            if (mn.length) {
              const d = mn[0].data
              this.syncingForm = true
              this.masterForm = {
                projectCode: d.projectCode || '',
                projectName: d.projectName || '',
                status: d.status || '계획',
                budgetMan: d.budgetMan != null ? d.budgetMan : 0
              }
              this.$nextTick(() => {
                this.syncingForm = false
              })
            }
          }
        }
        return
      }
      const data = nodes[0].data
      this.selectedDetailId = data.id
      this.formMode = 'detail'
      this.syncingForm = true
      this.detailForm = {
        itemName: data.itemName || '',
        qty: data.qty != null ? data.qty : 0,
        unitPrice: data.unitPrice != null ? data.unitPrice : 0,
        note: data.note || ''
      }
      this.$nextTick(() => {
        this.syncingForm = false
      })
    },
    applyMasterFormToGrid() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api || !this.selectedMasterId) return
      api.forEachNode((node) => {
        if (!node.data || node.data.id !== this.selectedMasterId) return
        const updated = {
          ...node.data,
          projectCode: this.masterForm.projectCode,
          projectName: this.masterForm.projectName,
          status: this.masterForm.status,
          budgetMan: this.masterForm.budgetMan
        }
        node.setData(updated)
      })
      api.refreshCells({ force: true })
    },
    applyDetailFormToGrid() {
      const dApi = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!dApi || !this.selectedDetailId) return
      dApi.forEachNode((node) => {
        if (!node.data || node.data.id !== this.selectedDetailId) return
        const updated = {
          ...node.data,
          itemName: this.detailForm.itemName,
          qty: this.detailForm.qty,
          unitPrice: this.detailForm.unitPrice,
          note: this.detailForm.note
        }
        node.setData(updated)
      })
      const idx = this.allDetailRows.findIndex((r) => r.id === this.selectedDetailId)
      if (idx >= 0) {
        this.allDetailRows[idx] = {
          ...this.allDetailRows[idx],
          itemName: this.detailForm.itemName,
          qty: this.detailForm.qty,
          unitPrice: this.detailForm.unitPrice,
          note: this.detailForm.note
        }
      }
      dApi.refreshCells({ force: true })
    },
    addMasterRow() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api) return
      const id = nextId('PRJ')
      const row = {
        id,
        projectCode: '',
        projectName: '',
        status: '계획',
        budgetMan: 0
      }
      api.applyTransaction({ add: [row] })
      this.$nextTick(() => this.selectMasterById(id))
    },
    addDetailRow() {
      if (!this.selectedMasterId) return
      const id = nextId('D')
      const row = {
        id,
        masterId: this.selectedMasterId,
        itemName: '',
        qty: 1,
        unitPrice: 0,
        note: ''
      }
      this.allDetailRows.push(row)
      this.refreshDetailGrid()
      this.$nextTick(() => this.selectDetailById(id))
    },
    retrieveGrid() {
      getTemplateProgramList('Template07MasterDetailGridForm', {})
        .then((rows) => {
          const mApi = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
          if (!mApi) return
          if (Array.isArray(rows) && rows.length) {
            this.allDetailRows = []
            const masters = rows.map((row) => {
              const details = Array.isArray(row.details) ? row.details : []
              details.forEach((d) => this.allDetailRows.push(d))
              return {
                ...row,
                details: undefined
              }
            })
            mApi.setRowData(masters)
            this.selectedDetailId = null
            const first = masters[0]
            if (first) this.$nextTick(() => this.selectMasterById(first.id))
            return
          }
          this.bindGrids()
          this.selectedDetailId = null
          const first = this.buildMockMaster()[0]
          if (first) this.$nextTick(() => this.selectMasterById(first.id))
        })
        .catch(() => {
          this.bindGrids()
          this.selectedDetailId = null
          const first = this.buildMockMaster()[0]
          if (first) this.$nextTick(() => this.selectMasterById(first.id))
        })
    },
    /**
     * 저장: 폼 편집분을 그리드/메모리에 머지한 뒤 마스터·디테일 전체를 한 번에 전달
     */
    saveData() {
      if (this.formMode === 'master') this.applyMasterFormToGrid()
      if (this.formMode === 'detail') this.applyDetailFormToGrid()

      const masters = collectGridRowsForSave(this.$refs.masterGrid)

      if (this.selectedMasterId) {
        const dApi = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
        if (dApi) {
          const slice = []
          dApi.forEachNode((n) => {
            if (n.data) slice.push(n.data)
          })
          this.allDetailRows = this.allDetailRows
            .filter((r) => r.masterId !== this.selectedMasterId)
            .concat(slice)
        }
      }

      const payload = { masters, details: this.allDetailRows }
      saveTemplateProgramList('Template07MasterDetailGridForm', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template07] 저장 실패', err)
        })
    },
    downloadMasterExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.masterGrid,
        fileName: 'Template07_Master.xlsx',
        sheetName: 'Master'
      })
    },
    downloadDetailExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.detailGrid,
        fileName: 'Template07_Detail.xlsx',
        sheetName: 'Detail'
      })
    }
  }
}
</script>
