<!--
  템플릿 17 - 좌(마스터) / 우(하위) 듀얼 그리드
  - 좌측 마스터 행 선택에 따라 우측 하위 목록이 즉시 변경되는 기준 템플릿
  - 상단 [추가]/[저장] 버튼은 "현재 포커스된 그리드" 기준으로 동작
    * 마스터 그리드 포커스 상태: 마스터 행 추가 / 마스터 저장
    * 하위 그리드 포커스 상태: 하위 행 추가 / 하위 저장
  - API 연동 시 request.js 인터셉터 기반 에러 처리와 화면 .catch 후처리 패턴 사용 권장
-->
<template>
  <div>
    <!-- ① 페이지 제목 + 공통 액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 17 - 마스터/하위 듀얼 그리드</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="addRowByFocus">추가</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveByFocus">저장</button>
      </div>
    </div>

    <!-- ② 동작 안내 -->
    <div class="uiframe_box mb-4">
      <p class="text-sm">
        현재 포커스: <strong>{{ currentFocusLabel }}</strong>
        <span class="ml-3">선택 마스터: {{ selectedMasterName || '-' }}</span>
      </p>
      <p class="text-xs text-gray-600 mt-1">
        행을 클릭하면 해당 그리드가 포커스로 전환됩니다. [추가]/[저장]은 포커스된 그리드를 기준으로 실행됩니다.
      </p>
    </div>

    <!-- ③ 좌: 마스터 / 우: 하위 그리드 -->
    <div class="flex flex-row w-full" style="gap: 12px;">
      <div class="w-1/2">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">마스터 목록</h3>
        </div>
        <ag-grid
          ref="masterGrid"
          :columns="masterColumns"
          :height="520"
          :options="masterGridOption"
          @grid-ready="onMasterGridReady"
        />
      </div>
      <div class="w-1/2">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">하위 목록 (선택 마스터 기준)</h3>
        </div>
        <ag-grid
          ref="detailGrid"
          :columns="detailColumns"
          :height="520"
          :options="detailGridOption"
          @grid-ready="onDetailGridReady"
        />
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Template17MasterDetailDualGrid
 *
 * 목적:
 * - 마스터 선택에 따른 하위 목록 동기화
 * - 단일 [추가]/[저장] 버튼을 포커스 그리드 기준으로 분기 처리
 *
 * 데이터 모델:
 * - masterRows: 좌측 그리드 원본
 * - detailRows: 전체 하위 원본(모든 masterId 포함)
 * - detailGrid 표시 데이터는 selectedMasterId 기반 필터 결과
 *
 * 주의:
 * - 현재는 더미 데이터/콘솔 저장 샘플이며, API 연결 시 saveByFocus에서 분기별 API를 호출하도록 교체
 */
import AgGrid from '@/components/grid/AgGrid'
import {
  collectGridRowsForSave,
  applyGridCheckboxSelectionDelete,
  GRID_DELETE_SELECTION_TEMPLATE_OPTS
} from '@/utils/gridSavePayload'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

let template17Seq = 1000

function nextTemplate17Id(prefix) {
  template17Seq += 1
  return `${prefix}-${template17Seq}`
}

export default {
  name: 'Template17MasterDetailDualGrid',
  components: { AgGrid },
  data() {
    return {
      /**
       * 현재 사용자 포커스 그리드.
       * - master: 좌측 마스터
       * - detail: 우측 하위
       */
      currentFocusGrid: 'master',
      /** 현재 선택된 마스터 키 */
      selectedMasterId: '',
      /** 선택 마스터명 안내 텍스트 */
      selectedMasterName: '',
      /** 마스터 원본 데이터 */
      masterRows: [],
      /** 하위 전체 원본 데이터 (masterId FK 포함) */
      detailRows: [],
      /** 마스터 컬럼 정의 */
      masterColumns: [],
      /** 하위 컬럼 정의 */
      detailColumns: [],
      /** 좌측 마스터 그리드 옵션 (삭제 체크박스 다중 선택 지원) */
      masterGridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 130
        }
      },
      /** 우측 하위 그리드 옵션 (삭제 체크박스 다중 선택 지원) */
      detailGridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 130
        }
      }
    }
  },
  computed: {
    /** 화면 배지용 포커스 라벨 */
    currentFocusLabel() {
      return this.currentFocusGrid === 'detail' ? '하위 그리드' : '마스터 그리드'
    }
  },
  mounted() {
    this.initColumns()
  },
  methods: {
    /**
     * 마스터/하위 컬럼 정의.
     * 실제 업무 화면에서는 필드명만 API DTO 규격에 맞게 교체한다.
     */
    initColumns() {
      this.masterColumns = [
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
        { field: 'mstCode', headerName: '마스터코드', flex: 1 },
        { field: 'mstName', headerName: '마스터명', flex: 1.2, editable: true },
        { field: 'useYn', headerName: '사용여부', flex: 0.7, editable: true }
      ]

      this.detailColumns = [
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
        { field: 'dtlCode', headerName: '하위코드', flex: 1 },
        { field: 'dtlName', headerName: '하위명', flex: 1.3, editable: true },
        { field: 'sortNo', headerName: '정렬순서', flex: 0.7, editable: true }
      ]
    },
    /**
     * 더미 마스터 데이터 생성.
     * __rowState='R'로 조회행 상태를 명시해 템플릿 저장 샘플과 일관성을 유지한다.
     */
    buildMockMasters() {
      return [
        { id: 'M-001', mstCode: 'GRP001', mstName: '구분코드 A', useYn: 'Y', __rowState: 'R' },
        { id: 'M-002', mstCode: 'GRP002', mstName: '구분코드 B', useYn: 'Y', __rowState: 'R' },
        { id: 'M-003', mstCode: 'GRP003', mstName: '구분코드 C', useYn: 'N', __rowState: 'R' }
      ]
    },
    /**
     * 더미 하위 데이터 생성.
     * masterId를 기준으로 우측 하위 그리드를 동적으로 필터링한다.
     */
    buildMockDetails() {
      return [
        { id: 'D-001', masterId: 'M-001', dtlCode: 'A01', dtlName: 'A-상세 01', sortNo: 1, __rowState: 'R' },
        { id: 'D-002', masterId: 'M-001', dtlCode: 'A02', dtlName: 'A-상세 02', sortNo: 2, __rowState: 'R' },
        { id: 'D-003', masterId: 'M-002', dtlCode: 'B01', dtlName: 'B-상세 01', sortNo: 1, __rowState: 'R' },
        { id: 'D-004', masterId: 'M-003', dtlCode: 'C01', dtlName: 'C-상세 01', sortNo: 1, __rowState: 'R' }
      ]
    },
    /**
     * 조회 처리.
     * - 더미 원본 재생성 후 마스터/하위 그리드를 초기 상태로 재바인딩
     * - 첫 마스터를 자동 선택해 우측 하위 데이터가 즉시 보이도록 한다.
     */
    retrieveGrid() {
      getTemplateProgramList('Template17MasterDetailDualGrid', {})
        .then((rows) => {
          if (Array.isArray(rows) && rows.length) {
            const serverMasterRows = rows.map((row) => ({
              ...row,
              __rowState: row.__rowState || 'R'
            }))
            this.masterRows = serverMasterRows
            this.detailRows = []
            serverMasterRows.forEach((row) => {
              const lines = Array.isArray(row.detailRows) ? row.detailRows : []
              lines.forEach((line) => {
                this.detailRows.push({
                  ...line,
                  masterId: row.id,
                  __rowState: line.__rowState || 'R'
                })
              })
            })
          } else {
            this.masterRows = this.buildMockMasters()
            this.detailRows = this.buildMockDetails()
          }
        })
        .catch(() => {
          this.masterRows = this.buildMockMasters()
          this.detailRows = this.buildMockDetails()
        })
        .finally(() => {
          const masterApi = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
          if (masterApi) {
            masterApi.setRowData(this.masterRows)
          }
          this.selectedMasterId = ''
          this.selectedMasterName = ''
          this.bindDetailBySelectedMaster()

          if (this.masterRows.length > 0) {
            this.$nextTick(() => {
              this.selectMasterById(this.masterRows[0].id)
            })
          }
          this.currentFocusGrid = 'master'
        })
    },
    /**
     * 마스터 그리드 준비 시 이벤트 바인딩.
     * - selectionChanged: 선택 마스터 변경 감지
     * - cellClicked: 포커스 그리드 상태를 master로 전환
     */
    onMasterGridReady() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (api) {
        api.addEventListener('cellClicked', this.handleMasterCellClicked)
        api.addEventListener('selectionChanged', this.handleMasterDeleteSelectionChanged)
      }
      this.retrieveGrid()
    },
    /**
     * 하위 그리드 준비 시 cellClicked로 포커스 전환 이벤트를 등록한다.
     * 실제 데이터 바인딩은 마스터 선택 이벤트에서 수행한다.
     */
    onDetailGridReady() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (api) {
        api.addEventListener('cellClicked', this.handleDetailCellClicked)
        api.addEventListener('selectionChanged', this.handleDetailDeleteSelectionChanged)
      }
      this.bindDetailBySelectedMaster()
    },
    /**
     * 마스터 셀 클릭 처리.
     * - 포커스를 master로 전환
     * - 클릭한 행을 기준으로 선택 마스터를 갱신해 우측 하위 목록을 즉시 동기화
     */
    handleMasterCellClicked(event) {
      this.currentFocusGrid = 'master'
      if (!event || !event.data) return
      this.selectedMasterId = event.data.id || ''
      this.selectedMasterName = event.data.mstName || ''
      this.bindDetailBySelectedMaster()
    },
    /** 하위 셀 클릭 시 [추가]/[저장] 대상 그리드를 하위로 지정 */
    handleDetailCellClicked() {
      this.currentFocusGrid = 'detail'
    },
    /** 마스터 삭제 체크박스 선택 변화 반영 (신규 즉시삭제 / 기존 DEL_YN='Y' 마킹) */
    handleMasterDeleteSelectionChanged() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
      this.syncMasterRowsFromGrid()
      /**
       * 선택 중이던 마스터가 물리삭제된 경우를 대비해 상태를 재동기화한다.
       * (논리삭제 행은 그리드에 남으므로 선택 유지 가능)
       */
      if (this.selectedMasterId) {
        const exists = this.masterRows.some((row) => row && row.id === this.selectedMasterId)
        if (!exists) {
          this.selectedMasterId = ''
          this.selectedMasterName = ''
        }
      }
      this.bindDetailBySelectedMaster()
    },
    /** 하위 삭제 체크박스 선택 변화 반영 (신규 즉시삭제 / 기존 DEL_YN='Y' 마킹) */
    handleDetailDeleteSelectionChanged() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
      this.syncSelectedMasterDetailsFromGrid()
    },
    /**
     * 선택된 마스터에 해당하는 하위 행만 우측 그리드에 바인딩한다.
     * 선택 마스터가 없으면 우측 그리드는 빈 목록으로 처리한다.
     */
    bindDetailBySelectedMaster() {
      const detailApi = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!detailApi) return
      if (!this.selectedMasterId) {
        detailApi.setRowData([])
        return
      }
      const filtered = this.detailRows.filter((row) => row.masterId === this.selectedMasterId)
      detailApi.setRowData(filtered)
    },
    /**
     * 그리드 API 기준 현재 표시 행을 수집한다.
     * selection/delete/applyTransaction 이후 메모리 원본(masterRows/detailRows) 동기화에 사용한다.
     */
    collectRowsFromGridApi(gridApi) {
      if (!gridApi) return []
      const rows = []
      gridApi.forEachNode((node) => {
        if (node && node.data) rows.push(node.data)
      })
      return rows
    },
    /** 마스터 그리드 상태를 masterRows 원본으로 동기화한다. */
    syncMasterRowsFromGrid() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      this.masterRows = this.collectRowsFromGridApi(api)
    },
    /**
     * 현재 선택 마스터의 하위 그리드 상태를 detailRows 원본에 반영한다.
     * 선택된 masterId 구간만 교체하고 나머지 masterId 구간은 유지한다.
     */
    syncSelectedMasterDetailsFromGrid() {
      if (!this.selectedMasterId) return
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      const currentRows = this.collectRowsFromGridApi(api)
      this.detailRows = this.detailRows
        .filter((row) => row.masterId !== this.selectedMasterId)
        .concat(currentRows)
    },
    /**
     * 마스터 id로 특정 행을 선택한다.
     * 조회 직후 첫 행 자동 선택, 신규 마스터 추가 직후 포커싱 등에 사용한다.
     */
    selectMasterById(masterId) {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api) return
      let selectedRow = null
      api.forEachNode((node) => {
        if (!selectedRow && node.data && node.data.id === masterId) {
          selectedRow = node.data
        }
      })
      if (selectedRow) {
        this.selectedMasterId = selectedRow.id || ''
        this.selectedMasterName = selectedRow.mstName || ''
        this.bindDetailBySelectedMaster()
      }
    },
    /**
     * 현재 포커스된 그리드 기준으로 행 추가를 분기한다.
     * 하위 포커스에서 마스터가 미선택이면 하위 추가가 불가능하므로 안내 후 중단한다.
     */
    addRowByFocus() {
      if (this.currentFocusGrid === 'detail') {
        this.addDetailRow()
        return
      }
      this.addMasterRow()
    },
    /**
     * 마스터 행 추가.
     * 신규행은 __rowState='C'로 생성해 저장 시 신규 입력 데이터로 식별한다.
     */
    addMasterRow() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api) return
      const id = nextTemplate17Id('M')
      const row = {
        id,
        mstCode: '',
        mstName: '',
        useYn: 'Y',
        __rowState: 'C'
      }
      this.masterRows.push(row)
      api.applyTransaction({ add: [row] })
      this.currentFocusGrid = 'master'
      this.$nextTick(() => {
        this.selectMasterById(id)
      })
    },
    /**
     * 하위 행 추가.
     * 현재 선택된 마스터의 masterId를 FK로 부여해 오른쪽 그리드와 저장 payload 연결을 유지한다.
     */
    addDetailRow() {
      if (!this.selectedMasterId) {
        alert('하위 행을 추가하려면 먼저 마스터 행을 선택하세요.')
        return
      }
      const detailApi = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!detailApi) return
      const id = nextTemplate17Id('D')
      const row = {
        id,
        masterId: this.selectedMasterId,
        dtlCode: '',
        dtlName: '',
        sortNo: 1,
        __rowState: 'C'
      }
      this.detailRows.push(row)
      detailApi.applyTransaction({ add: [row] })
      this.currentFocusGrid = 'detail'
    },
    /**
     * 현재 포커스된 그리드 기준 저장.
     * - master 포커스: 마스터 목록 전체 저장 payload 생성
     * - detail 포커스: 선택 마스터 하위 목록 저장 payload 생성
     *
     * 실제 화면 연결 시 console.log 대신 분기별 API 함수 호출로 교체한다.
     */
    saveByFocus() {
      if (this.currentFocusGrid === 'detail') {
        this.saveDetailData()
        return
      }
      this.saveMasterData()
    },
    /**
     * 마스터 저장 샘플.
     * collectGridRowsForSave를 사용해 그리드 최종 상태(편집 반영)를 그대로 수집한다.
     */
    saveMasterData() {
      this.syncMasterRowsFromGrid()
      const list = collectGridRowsForSave(this.$refs.masterGrid)
      const payload = {
        target: 'master',
        list
      }
      saveTemplateProgramList('Template17MasterDetailDualGrid', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template17] 마스터 저장 실패', err)
        })
    },
    /**
     * 하위 저장 샘플.
     * 선택된 마스터 기준의 우측 그리드 데이터만 수집해 payload를 만든다.
     */
    saveDetailData() {
      if (!this.selectedMasterId) {
        alert('하위 저장을 하려면 먼저 마스터 행을 선택하세요.')
        return
      }
      this.syncSelectedMasterDetailsFromGrid()
      const list = collectGridRowsForSave(this.$refs.detailGrid)
      const payload = {
        target: 'detail',
        masterId: this.selectedMasterId,
        list
      }
      saveTemplateProgramList('Template17MasterDetailDualGrid', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template17] 하위 저장 실패', err)
        })
    }
  }
}
</script>
