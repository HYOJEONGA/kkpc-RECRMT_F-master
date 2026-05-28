<template>
  <div class="ag-grid-wrapper" :style="computedStyle">
    <ag-grid-vue
      style="width: 100%; height: 100%;"
      ref="agGrid"
      class="ag-theme-alpine"
      :columnDefs="columnDefs"
      :rowData="rowData"
      :defaultColDef="defaultColDef"
      :rowHeight="rowHeight"
      :headerHeight="headerHeight"
      :pagination="pagination"
      :paginationPageSize="paginationPageSize"
      :domLayout="domLayout"
      :rowSelection="rowSelection"
      :rowClassRules="rowClassRules"
      :suppressLoadingOverlay="suppressLoadingOverlay"
      :suppressNoRowsOverlay="suppressNoRowsOverlay"
      :enableCellTextSelection="enableCellTextSelection"
      :suppressRowClickSelection="suppressRowClickSelection"
      :animateRows="animateRows"
      :suppressMenuHide="suppressMenuHide"
      :suppressClickEdit="suppressClickEdit"
      :suppressKeyboardEvent="suppressKeyboardEvent"
      :suppressHorizontalScroll="suppressHorizontalScroll"
      :suppressVerticalScroll="suppressVerticalScroll"
      :onGridReady="onGridReady"
      :onRowDataUpdated="onRowDataUpdated"
      @grid-ready="handleGridReady"
      @row-double-clicked="handleRowDoubleClick">
    </ag-grid-vue>
  </div>
</template>

<script>
import { AgGridVue } from 'ag-grid-vue'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'
import Message from '@/utils/message'
import AgGridFactory from '@/utils/aggrid'
import {
  applyGridCheckboxSelectionDelete,
  confirmGridSave,
  isGridSaveCancelled
} from '@/utils/gridSavePayload'

export default {
  name: 'AgGrid',
  components: {
    AgGridVue
  },
  props: {
    // 조회 전용 API
    retrieveApi: Function,
    // 저장 (추가/수정/삭제) 대응하는 전용 API
    saveApi: Function,
    // AG-Grid 옵션
    options: {
      type: Object,
      required: false,
      default() {
        return {}
      }
    },
    // 조회 시, 사용되는 옵션 값
    retrieveData: Object,
    // AG-Grid 컬럼 정의
    columns: Array,
    // AG-Grid의 Height 지정 (Number 또는 String 모두 허용)
    height: {
      type: [Number, String],
      required: false,
      default: 500
    }
  },
  data() {
    return {
      columnDefs: [],
      rowData: [],
      retrieveOriginData: {},
      inited: false,
      gridApi: null,
      columnApi: null,
      gridFactory: null, // Factory 인스턴스
      suppressCellStateTracking: false,
      // 기본 옵션
      defaultColDef: {
        // 공통 정책: 헤더 클릭 정렬은 기본 비활성화.
        // 필요한 컬럼만 화면 컬럼 정의에서 `sortable: true`로 명시적으로 활성화한다.
        sortable: true,
        filter: true,
        resizable: true,
        minWidth: 50,
        flex: 1, // 반응형 너비
        wrapHeaderText: true,
        autoHeaderHeight: true,
        filterParams: {
          suppressAndOrCondition: true
        },
        cellStyle: {
          'border-right': '1px solid #e0e0e0',
          'border-bottom': '1px solid #e0e0e0',
          padding: '0 10px'
        }
      },
      rowHeight: 35,
      headerHeight: 40,
      suppressRowVirtualisation: false, // 가상 스크롤링 활성화 (성능 최적화)
      pagination: false,
      paginationPageSize: 10,
      domLayout: 'normal', // 기린 높이 대신 데이터에 맞춰 높이 조정
      suppressLoadingOverlay: false,
      suppressNoRowsOverlay: false,
      enableCellTextSelection: true,
      rowSelection: 'single',
      suppressRowClickSelection: false,
      animateRows: true,
      suppressMenuHide: false, // CE 버전: 메뉴 비활성화
      suppressClickEdit: false,
      suppressKeyboardEvent: false,
      suppressHorizontalScroll: false,
      suppressVerticalScroll: false, // 우측 수직 스크롤바 활성화
      showRowStateColumn: true,
      showRowNumberColumn: true,
      rowClassRules: {
        'ag-row-selected': (params) => params.node.selected
      }
    }
  },
  mounted() {
    // Factory 생성 (gridRef는 나중에 제공됨)
    this.gridFactory = new AgGridFactory(null, this.options)
    console.log('[AgGrid Component] Factory 생성 완료')

    // columns이 이미 전달되었으면 initGrid 호출
    if (this.columns && this.columns.length > 0) {
      this.initGrid()
    } else {
      console.log('[AgGrid Component] mounted - columns 아직 전달 안됨, watch에서 처리될 예정')
    }
  },
  beforeDestroy() {
    // 그리드 정리
    if (this.gridApi) {
      this.gridApi.destroy()
    }
  },
  computed: {
    computedStyle() {
      let h = this.height
      if (!h) h = '500px'
      else if (typeof h === 'number') h = h + 'px'
      else if (typeof h === 'string') {
        const hasUnit = /[a-zA-Z%]$/.test(h)
        if (!hasUnit && !isNaN(h)) h = h + 'px'
      }

      return {
        height: h,
        minHeight: '300px', // 100% 사용 시 부모 컨테이너가 축소되는 버그 방지용 최소 높이
        width: '100%',
        display: 'flex',
        flexDirection: 'column'
      }
    }
  },
  watch: {
    // 외부에서 전달된 columns 변경 감지
    columns: {
      handler(newColumns) {
        console.log('[AgGrid Component] watch - columns 변경 감지:', newColumns.length, '개')
        if (newColumns && newColumns.length > 0) {
          // columns이 전달되었을 때 initGrid 호출
          this.initGrid()
          console.log('[AgGrid Component] watch - initGrid 호출 완료')

          // gridApi가 이미 생성되었으면 (grid-ready 이미 발생) columnDefs 적용
          if (this.gridApi && this.columnDefs && this.columnDefs.length > 0) {
            console.log('[AgGrid Component] watch - gridApi 이미 생성됨, setColumnDefs 호출')
            this.gridApi.setColumnDefs(this.columnDefs)
            console.log('[AgGrid Component] watch - columnDefs 설정 완료:', this.columnDefs.length, '개')
          }
        }
      },
      deep: false
    }
  },
  methods: {
    /**
     * 공통 정렬 금지 컬럼 보정.
     * - 화면에서 별도 옵션을 넣지 않아도 `상태/순번/삭제` 헤더 클릭 정렬을 막는다.
     * - 삭제/상태/순번 컬럼은 필터/메뉴도 함께 비활성화하여 UX 혼선을 줄인다.
     * - 삭제/상태/순번 컬럼은 헤더 드래그 이동도 공통으로 비활성화한다.
     */
    applyCommonHeaderSortPolicy(columns = []) {
      const NON_SORTABLE_HEADERS = new Set(['상태', '순번', '삭제'])
      const NON_SORTABLE_COL_IDS = new Set(['__rowState', '__index__', '__rowNum', 'tplRowSelect'])
      columns.forEach((col) => {
        if (!col || typeof col !== 'object') return
        const headerName = String(col.headerName || '').trim()
        const colId = String(col.colId || col.field || '').trim()
        const isNonSortableTarget =
          NON_SORTABLE_HEADERS.has(headerName) || NON_SORTABLE_COL_IDS.has(colId)
        if (!isNonSortableTarget) return
        col.sortable = false
        col.filter = false
        col.suppressMenu = true
        col.suppressMovable = true
        col.lockPosition = true
      })
    },
    /**
     * 부모 :options에 넣은 AG Grid 그리드 옵션을 컴포넌트 상태에 반영한다.
     * (기존에는 gridView / defaultColDef만 반영되어 rowSelection 등이 무시되는 경우가 있었음)
     */
    applyPassThroughGridOptions() {
      if (!this.options) return
      const keys = [
        'rowSelection',
        'suppressRowClickSelection',
        'animateRows',
        'domLayout',
        'pagination',
        'paginationPageSize',
        'rowHeight',
        'headerHeight',
        'suppressLoadingOverlay',
        'suppressNoRowsOverlay',
        'enableCellTextSelection',
        'suppressMenuHide',
        'suppressClickEdit',
        'suppressKeyboardEvent',
        'suppressHorizontalScroll',
        'suppressVerticalScroll',
        'showRowStateColumn',
        'showRowNumberColumn'
      ]
      keys.forEach((k) => {
        if (this.options[k] !== undefined) {
          this[k] = this.options[k]
        }
      })
    },
    initGrid() {
      if (!this.columns) {
        console.warn('[AgGrid Component] columns를 정의하지 않았습니다.')
        return
      }

      // 컬럼 형식 감지: 레거시 포맷 vs AG-Grid
      const isLegacyColumnFormat = this.columns.length > 0 && (
        this.columns[0].fieldName ||
        this.columns[0].name ||
        (this.columns[0].header && this.columns[0].header.text)
      ) && !this.columns[0].field

      console.log('[AgGrid Component] 컬럼 형식:', isLegacyColumnFormat ? 'legacy' : 'AG-Grid', 'columns:', this.columns)

      let processingColumns = []

      if (isLegacyColumnFormat) {
        // 레거시 형식: Factory.initGrid()로 변환 필요
        if (this.gridFactory) {
          this.gridFactory.initGrid([], this.columns)
          // Factory에서 설정된 columnDefs를 Vue component로 복사
          const factoryColumnDefs = this.gridFactory.getColumnDefs()
          processingColumns = JSON.parse(JSON.stringify(factoryColumnDefs))
          console.log('[AgGrid Component] Factory columnDefs 복사 완료:', processingColumns.length, '개')
        }
      } else {
        // AG-Grid 형식: 바로 columnDefs에 설정
        /**
         * IMPORTANT:
         * - 기존에는 JSON.stringify/parse로 deep copy를 하면서, cellRenderer/valueFormatter 등 "함수" 속성이
         *   전부 제거되는 문제가 발생할 수 있습니다.
         * - 이 프로젝트는 applCalc 등에서 cellRenderer를 사용해 체크박스/링크 UI를 렌더링하므로,
         *   함수가 보존되는 얕은 복사 방식으로 변경합니다.
         */
        processingColumns = Array.isArray(this.columns) ? this.columns.map((col) => ({ ...col })) : []
        console.log('[AgGrid Component] columnDefs 직접 설정 완료 (AG-Grid 형식):', processingColumns.length, '개')
      }

      // 타임스탐프 포매팅 적용 (13자리 숫자는 타임스탐프로 간주)
      processingColumns.forEach(col => {
        if (col.checkboxSelection || col.headerCheckboxSelection) {
          const headerClass = Array.isArray(col.headerClass)
            ? col.headerClass
            : (col.headerClass ? [col.headerClass] : [])
          const cellClass = Array.isArray(col.cellClass)
            ? col.cellClass
            : (col.cellClass ? [col.cellClass] : [])
          if (!headerClass.includes('tpl-checkbox-header')) headerClass.push('tpl-checkbox-header')
          if (!cellClass.includes('tpl-checkbox-cell')) cellClass.push('tpl-checkbox-cell')
          col.headerClass = headerClass
          col.cellClass = cellClass
          col.wrapHeaderText = false
          col.autoHeaderHeight = false
          col.width = 95
          col.minWidth = 95
          col.maxWidth = 95
          col.cellStyle = Object.assign({}, col.cellStyle || {}, {
            padding: '0',
            textAlign: 'center'
          })
        }
        if (col.checkboxSelection) return
        if (!col.valueFormatter && !col.cellRenderer) {
          col.valueFormatter = (params) => {
            const value = params.value
            // 13자리 숫자 타임스탐프 체크
            if (typeof value === 'number' && value > 1000000000000 && value < 9999999999999) {
              const date = new Date(value)
              return date.getFullYear() + '.' +
                     String(date.getMonth() + 1).padStart(2, '0') + '.' +
                     String(date.getDate()).padStart(2, '0')
            }
            return value
          }
        }
      })
      // 공통 규칙: 상태/순번/삭제 컬럼은 헤더 클릭 정렬 금지
      this.applyCommonHeaderSortPolicy(processingColumns)

      const rowStateColumn = {
        headerName: '상태',
        field: '__rowState',
        colId: '__rowState',
        flex: 0.45,
        minWidth: 52,
        maxWidth: 64,
        sortable: false,
        filter: false,
        resizable: false,
        suppressMenu: true,
        cellStyle: {
          'text-align': 'center',
          'font-weight': '700',
          'border-right': '1px solid #e0e0e0'
        },
        valueGetter: (params) => {
          const data = params && params.data ? params.data : {}
          const rowState = data.__rowState
          const delYn = String(data.DEL_YN == null ? '' : data.DEL_YN).trim().toUpperCase()
          if (rowState === 'D' || delYn === 'Y') return '－'
          if (rowState === 'C') return '＋'
          if (rowState === 'U') return '✎'
          return ''
        },
        cellClassRules: {
          'ag-cell-state-added': (params) => params.value === '＋',
          'ag-cell-state-deleted': (params) => params.value === '－',
          'ag-cell-state-updated': (params) => params.value === '✎'
        }
      }

      // 맨 앞에 순번 컬럼 추가
      const indexColumn = {
        headerName: '순번',
        field: '__index__',
        flex: 0.6,
        minWidth: 50,
        sortable: false,
        resizable: true,
        filter: false,
        valueGetter: (params) => {
          // 정렬 후에도 올바른 순번이 표시되도록 displayedRowIndex 사용
          return params.node.rowIndex !== null ? params.node.rowIndex + 1 : ''
        },
        cellStyle: {
          'text-align': 'center',
          'border-right': '1px solid #e0e0e0'
        }
      }

      // 사용자 정의 옵션 적용
      if (this.options && this.options.gridView) {
        Object.assign(this, this.options.gridView)
      }
      if (this.options && this.options.defaultColDef) {
        Object.assign(this.defaultColDef, this.options.defaultColDef)
      }
      this.applyPassThroughGridOptions()

      /**
       * 시스템 컬럼(상태/순번)은 options 반영 이후에 조립해야
       * showRowStateColumn/showRowNumberColumn 플래그가 정상 동작한다.
       */
      const systemColumns = []
      if (this.showRowStateColumn) systemColumns.push(rowStateColumn)
      if (this.showRowNumberColumn) systemColumns.push(indexColumn)
      this.columnDefs = [...systemColumns, ...processingColumns]
      this.applyCommonHeaderSortPolicy(this.columnDefs)

      console.log('[AgGrid Component] initGrid 완료 (순번 포함)')
    },

    // 그리드 준비 완료
    handleGridReady(params) {
      this.gridApi = params.api
      this.columnApi = params.columnApi
      this.inited = true

      this.patchGridApiStateHandlers()

      console.log('[AgGrid Component] handleGridReady - columnDefs 상태:', this.columnDefs.length, '개')

      // columnDefs가 설정되어야 setColumnDefs 호출
      if (this.columnDefs && this.columnDefs.length > 0) {
        console.log('[AgGrid Component] handleGridReady - setColumnDefs 호출')
        this.gridApi.setColumnDefs(this.columnDefs)
        console.log('[AgGrid Component] handleGridReady - columnDefs 적용 완료')
      } else {
        console.warn('[AgGrid Component] handleGridReady - columnDefs가 비어있음!', this.columnDefs)
      }

      // Factory에 gridApi 주입 (이후 rowData가 자동으로 반영됨)
      if (this.gridFactory) {
        this.gridFactory.setGridApi(this.gridApi, this.columnApi)
        console.log('[AgGrid Component] Factory.setGridApi() 호출 완료')
      }

      // 정렬 및 필터 변경 시 순번 컬럼 새로고침
      this.gridApi.addEventListener('sortChanged', this.refreshIndexColumn)
      this.gridApi.addEventListener('filterChanged', this.refreshIndexColumn)
      this.gridApi.addEventListener('cellValueChanged', this.onCellValueChanged)

      // 부모 컴포넌트에 grid-ready 이벤트 발생
      this.$emit('grid-ready', {
        gridApi: this.gridApi,
        columnApi: this.columnApi,
        factory: this.gridFactory // Factory도 함께 전달
      })

      console.log('[AgGrid Component] handleGridReady - gridApi 초기화 완료')

      // onGridReady 콜백 호출
      if (this.options && this.options.onGridReady) {
        this.options.onGridReady(params)
      }
    },

    // 순번 컬럼 강제 새로고침
    refreshIndexColumn() {
      if (this.gridApi) {
        this.gridApi.refreshCells({ columns: ['__index__', '__rowNum'], force: true })
      }
    },
    normalizeRowsForState(rows = [], defaultState = '') {
      if (!Array.isArray(rows)) return []
      return rows.map((row) => {
        const normalized = row || {}
        if (normalized.__rowState === undefined || normalized.__rowState === null) {
          normalized.__rowState = defaultState
        }
        /**
         * 원본 스냅샷 저장:
         * - 조회(setRowData) 데이터는 원본 값을 __originData에 저장한다.
         * - 이후 cell 변경 시 원본 대비 dirty 여부로 U 상태를 판단해서,
         *   값이 원복되면 연필(U)이 자동으로 해제되도록 한다.
         * - 신규행(C)은 원본이 없으므로 null을 유지한다.
         */
        if (defaultState === '' && normalized.__originData === undefined) {
          normalized.__originData = this.buildComparableRowSnapshot(normalized)
        } else if (defaultState === 'C' && normalized.__originData === undefined) {
          normalized.__originData = null
        }
        return normalized
      })
    },
    /**
     * 상태 비교용 스냅샷 생성.
     * - __ 접두 메타 필드는 제외한다.
     * - 객체/배열 값은 깊은 복사로 스냅샷을 고정한다.
     */
    buildComparableRowSnapshot(row = {}) {
      const snapshot = {}
      Object.keys(row).forEach((key) => {
        if (key.startsWith('__')) return
        const value = row[key]
        if (value && typeof value === 'object') {
          try {
            snapshot[key] = JSON.parse(JSON.stringify(value))
          } catch (err) {
            snapshot[key] = value
          }
        } else {
          snapshot[key] = value
        }
      })
      return snapshot
    },
    /**
     * 원본 대비 변경 여부 판단.
     * - __originData가 없으면(신규행 등) false.
     * - JSON 문자열 비교로 원복 여부를 간단하고 일관되게 판별한다.
     */
    isRowDirtyAgainstOrigin(row = {}) {
      if (!row || !row.__originData) return false
      const current = this.buildComparableRowSnapshot(row)
      try {
        return JSON.stringify(current) !== JSON.stringify(row.__originData)
      } catch (err) {
        return true
      }
    },
    patchGridApiStateHandlers() {
      if (!this.gridApi) return
      const api = this.gridApi
      if (api.__rowStatePatched) return
      api.__rowStatePatched = true

      const originalSetRowData = api.setRowData && api.setRowData.bind(api)
      if (typeof originalSetRowData === 'function') {
        api.setRowData = (rows) => {
          this.suppressCellStateTracking = true
          const normalized = this.normalizeRowsForState(rows, '')
          originalSetRowData(normalized)
          this.suppressCellStateTracking = false
        }
      }

      const originalApplyTransaction = api.applyTransaction && api.applyTransaction.bind(api)
      if (typeof originalApplyTransaction === 'function') {
        api.applyTransaction = (tx = {}) => {
          const nextTx = { ...tx }
          if (Array.isArray(nextTx.add)) {
            nextTx.add = this.normalizeRowsForState(nextTx.add, 'C').map((row) => {
              row.__rowState = 'C'
              return row
            })
          }
          return originalApplyTransaction(nextTx)
        }
      }
    },
    onCellValueChanged(event) {
      if (this.suppressCellStateTracking) return
      if (!event || !event.data) return
      const data = event.data
      const colId = event.colDef && (event.colDef.colId || event.colDef.field)
      if (colId === '__rowState' || colId === '__index__' || colId === '__rowNum') return
      if (data.__rowState === 'C') return
      /**
       * 상태 판정 우선순위:
       * 1) DEL_YN=Y => D
       * 2) 원본 대비 dirty => U
       * 3) dirty 없음(원복) => ''
       */
      if (String(data.DEL_YN || '').toUpperCase() === 'Y') {
        data.__rowState = 'D'
      } else if (this.isRowDirtyAgainstOrigin(data)) {
        data.__rowState = 'U'
      } else {
        data.__rowState = ''
      }
      if (this.gridApi) {
        this.gridApi.refreshCells({
          rowNodes: [event.node],
          columns: ['__rowState'],
          force: true
        })
      }
    },

    // 데이터 행 업데이트 핸들러
    onRowDataUpdated() {
      if (this.columnApi) {
        this.columnApi.autoSizeAllColumns(false)
      }
    },

    // 더블클릭 이벤트 핸들러
    handleRowDoubleClick(event) {
      this.$emit('row-double-click', event.data)
    },

    onGridReady(params) {
      // 기본 구현
    },

    // retrieveApi를 통해 자동으로 그리드의 내용을 조회하여 반영한다.
    retrieve() {
      if (typeof this.retrieveApi !== 'function') return
      let reqObj = {}

      if (this.retrieveData) reqObj = this.retrieveData

      this.retrieveOriginData = reqObj

      return new Promise((resolve, reject) => {
        this.retrieveApi(reqObj).then(response => {
          this.rowData = Array.isArray(response) ? response : [response]
          this.inited = true
          resolve()
        }).catch(error => {
          console.error('[AgGrid] 조회 실패:', error)
          reject(error)
        })
      })
    },

    // rowData를 직접 설정한다 (기존 setRowData 사용 방식과 호환)
    setRowData(data) {
      this.rowData = this.normalizeRowsForState(
        Array.isArray(data) ? data : (data ? [data] : []),
        ''
      )
    },

    // 새로운 Row를 추가한다.
    addRow(newRow = {}) {
      if (!this.inited) return
      if (!this.gridApi) return

      if (Object.keys(newRow).length === 0) {
        // 각 컬럼 정의에서 기본값 설정
        const row = {}
        this.columnDefs.forEach(colDef => {
          row[colDef.field] = colDef.defaultValue || ''
        })
        newRow = row
      }

      const selectedNodes = this.gridApi.getSelectedNodes()
      if (selectedNodes.length > 0) {
        this.gridApi.applyTransaction({
          add: [newRow],
          addIndex: selectedNodes[0].rowIndex + 1
        })
      } else {
        this.gridApi.applyTransaction({ add: [newRow] })
      }

      // 새로 추가된 행을 에디트 모드로 전환
      const lastIndex = this.gridApi.getDisplayedRowCount() - 1
      this.gridApi.setFocusedCell(lastIndex, 0, true)
      this.gridApi.startEditingCell({
        rowIndex: lastIndex,
        colKey: this.columnDefs[0].field
      })
    },

    // 선택된 Current Row에 삭제 표시를 한다.
    deleteRow() {
      if (!this.inited) return
      if (!this.gridApi) return

      const selectedNodes = this.gridApi.getSelectedNodes()
      if (selectedNodes.length === 0) {
        Message.warning('삭제할 행을 선택해주세요.')
        return
      }

      applyGridCheckboxSelectionDelete(this.gridApi)
    },

    // saveApi에 정의한 API를 호출한다.
    save() {
      if (!this.inited) return
      if (typeof this.saveApi !== 'function') return

      if (!this.gridApi) return

      return confirmGridSave(this)
        .then((changedRows) => {
          const gridSaveData = {
            updated: changedRows,
            created: [],
            deleted: [],
            retrieveData: this.retrieveOriginData
          }
          return this.saveApi(gridSaveData)
        })
        .then(() => {
          Message.success('저장 완료되었습니다.')
          this.retrieve()
        })
        .catch((error) => {
          if (isGridSaveCancelled(error)) return
          console.error('[AgGrid] 저장 실패:', error)
          return Promise.reject(error)
        })
    },

    // 엑셀 내보내기
    exportToExcel(fileName = 'grid-export.xlsx') {
      if (!this.gridApi) return

      const csvFileName = String(fileName || 'grid-export')
        .replace(/\.xlsx$/i, '')
        .concat('.csv')

      // 현재 프로젝트는 Community 기반이므로 Excel API는 호출하지 않고 CSV만 사용한다.
      if (typeof this.gridApi.exportDataAsCsv === 'function') {
        this.gridApi.exportDataAsCsv({
          fileName: csvFileName
        })
        Message.warning('현재 환경은 Excel 내보내기를 지원하지 않아 CSV로 다운로드했습니다.')
      } else {
        this.exportToCsvManually(csvFileName)
        Message.warning('AG Grid CSV API를 사용할 수 없어 수동 CSV로 다운로드했습니다.')
      }
    },

    exportToCsvManually(fileName = 'grid-export.csv') {
      if (!this.gridApi || !Array.isArray(this.columnDefs)) return

      const exportColumns = this.columnDefs.filter((col) => {
        if (!col) return false
        if (!col.field) return false
        if (col.field === '__index__' || col.field === '__rowNum') return false
        if (col.colId === 'tplRowSelect') return false
        return true
      })
      if (!exportColumns.length) return

      const header = exportColumns.map((c) => this.escapeCsvValue(c.headerName || c.field)).join(',')
      const lines = [header]

      this.gridApi.forEachNodeAfterFilterAndSort((node) => {
        const row = node && node.data ? node.data : {}
        const values = exportColumns.map((col) => {
          const raw = row[col.field]
          return this.escapeCsvValue(raw == null ? '' : raw)
        })
        lines.push(values.join(','))
      })

      const BOM = '\uFEFF'
      const csvText = BOM + lines.join('\r\n')
      const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', fileName)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    },

    escapeCsvValue(value) {
      const text = String(value)
      if (/[",\r\n]/.test(text)) {
        return `"${text.replace(/"/g, '""')}"`
      }
      return text
    },

    // 현재 선택된 행 데이터 가져오기
    getSelectedRows() {
      if (!this.gridApi) return []
      return this.gridApi.getSelectedNodes().map(node => node.data)
    },

    // 모든 행 데이터 가져오기
    getAllRows() {
      if (!this.gridApi) return []
      const allRows = []
      this.gridApi.forEachNode(node => {
        allRows.push(node.data)
      })
      return allRows
    },

    // 컬럼 필터 적용
    applyColumnFilter(colKey, filterModel) {
      if (!this.gridApi) return
      this.gridApi.setFilterModel({ [colKey]: filterModel })
      this.gridApi.onFilterChanged()
    },

    // 컬럼 필터 해제
    clearColumnFilter(colKey) {
      if (!this.gridApi) return
      const filterModel = this.gridApi.getFilterModel()
      delete filterModel[colKey]
      this.gridApi.setFilterModel(filterModel)
      this.gridApi.onFilterChanged()
    },

    // 컬럼 크기 자동 조정
    sizeColumnsToFit() {
      if (!this.columnApi) return
      this.columnApi.autoSizeAllColumns()
    },

    // ==================== Factory 메서드 래핑 ====================
    /**
     * Factory의 fillByJson을 래핑 (gridApi 초기화 후 자동 반영)
     */
    fillByJson(data, isCreated = false) {
      if (!this.gridFactory) {
        console.error('[AgGrid Component] gridFactory가 초기화되지 않았습니다.')
        return false
      }
      return this.gridFactory.fillByJson(data, isCreated)
    },

    /**
     * Factory의 getAllData를 래핑
     */
    getAllData() {
      if (!this.gridFactory) return []
      return this.gridFactory.getAllData()
    },

    /**
     * Factory의 getGridApi를 래핑
     */
    getFactory() {
      return this.gridFactory
    },

    // 그리드 새로고침
    refresh() {
      if (!this.gridApi) return
      this.gridApi.redrawRows()
    }
  }
}
</script>

<style>
.ag-grid-wrapper .ag-header-cell-label {
  justify-content: center !important;
}

.ag-grid-wrapper .ag-header-cell.tpl-checkbox-header .ag-header-cell-label {
  gap: 1px;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
}

.ag-grid-wrapper .ag-header-cell.tpl-checkbox-header .ag-header-cell-text {
  margin-right: 0;
  white-space: nowrap;
  line-height: 1.2;
}

.ag-grid-wrapper .ag-header-cell.tpl-checkbox-header .ag-header-select-all {
  margin-left: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ag-grid-wrapper .ag-cell[col-id="tplRowSelect"].tpl-checkbox-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 !important;
}

.ag-grid-wrapper .ag-cell[col-id="tplRowSelect"].tpl-checkbox-cell .ag-cell-wrapper {
  height: 100%;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  gap: 0;
}

.ag-grid-wrapper .ag-cell[col-id="tplRowSelect"].tpl-checkbox-cell .ag-cell-value {
  display: none !important;
}

.ag-grid-wrapper .ag-cell[col-id="tplRowSelect"].tpl-checkbox-cell .ag-selection-checkbox {
  margin: 0;
}

/**
 * 삭제 컬럼(tplRowSelect) 체크박스 디자인 보정:
 * - 겹침 이슈 방지를 위해 커스텀 ::after 렌더는 사용하지 않는다.
 * - AG Grid 기본 체크 아이콘 1개만 사용하고, 색상만 검정으로 통일한다.
 */
.ag-grid-wrapper .ag-cell[col-id="tplRowSelect"].tpl-checkbox-cell .ag-checkbox-input-wrapper .ag-icon,
.ag-grid-wrapper .ag-header-cell.tpl-checkbox-header .ag-checkbox-input-wrapper .ag-icon,
.ag-grid-wrapper .ag-cell[col-id="tplRowSelect"].tpl-checkbox-cell .ag-selection-checkbox .ag-icon,
.ag-grid-wrapper .ag-header-cell.tpl-checkbox-header .ag-selection-checkbox .ag-icon {
  color: #000000 !important;
}

.ag-grid-wrapper .ag-cell-state-added {
  color: #0b5cab;
  font-size: 20px;
  font-weight: 800;
  line-height: 1;
}

.ag-grid-wrapper .ag-cell-state-deleted {
  color: #d00000;
  font-size: 20px;
  font-weight: 800;
  line-height: 1;
}

.ag-grid-wrapper .ag-cell-state-updated {
  color: #0a8a2a;
  font-size: 18px;
  font-weight: 800;
  line-height: 1;
}

/* 상태 컬럼(__rowState)의 상태 기호(+/-/✎)를 셀 중앙에 고정 */
.ag-grid-wrapper .ag-cell[col-id="__rowState"] .ag-cell-wrapper {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ag-grid-wrapper .ag-cell[col-id="__rowState"] .ag-cell-value {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 100%;
}

/* 공통 체크박스 렌더러 중앙 정렬 (특정 컬럼명에 종속되지 않음) */
.ag-grid-wrapper .ag-cell .ag-cell-value .ag-custom-checkbox-renderer {
  display: flex !important;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  line-height: 1;
}

.ag-grid-wrapper .ag-cell.ag-custom-checkbox-cell .ag-cell-wrapper {
  height: 100%;
  display: flex !important;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.ag-grid-wrapper .ag-cell.ag-custom-checkbox-cell .ag-cell-value {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: visible !important;
}

.ag-grid-wrapper .ag-cell .ag-cell-value .ag-custom-checkbox-renderer .ag-selection-checkbox {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}

.ag-grid-wrapper .ag-cell .ag-cell-value {
  display: block;
  width: 100%;
  overflow-x: auto !important;
  overflow-y: hidden !important;
  white-space: nowrap !important;
  text-overflow: clip !important;
}
</style>
