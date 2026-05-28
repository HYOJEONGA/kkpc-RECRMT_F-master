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
        <h2 class="uiframe_tlt_page">어학시험 등록 마스터</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="addRowByFocus">추가</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveByFocus">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="importPrevYear">직전공고 불러오기</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">엑셀다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="triggerMasterExcelUpload">어학시험목록 업로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="triggerDetailExcelUpload">어학급수상세 업로드</button>
        <input
          ref="excelInput"
          type="file"
          accept=".xlsx,.xls"
          style="display: none;"
          @change="handleExcelUpload"
        />

      </div>
    </div>


    <!-- ② 동작 안내 -->
    <div class="uiframe_box mb-4">
        <!-- ② 검색 조건 -->
        <div class="flex flex-wrap uiframe_box mb-4">
          <div class="flex flex-wrap w-full">

            <!-- 공고번호 -->
            <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
              <div class="w-1/3 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">공고번호</span>
                </label>
              </div>

              <div class="w-2/3">
                <input
                  v-model="searchData.applNo"
                  type="text"
                  class="uiframe_txt w-full"
                />
              </div>
            </div>

            <!-- 시험명 -->
            <div class="flex flex-wrap w-full lg:w-1/3">
              <div class="w-1/3 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">시험명</span>
                </label>
              </div>

              <div class="w-2/3">
                <input
                  v-model="searchData.testNm"
                  type="text"
                  class="uiframe_txt w-full"
                />
              </div>
            </div>

          </div>
        </div>

      <p class="text-sm">
        현재 포커스: <strong>{{ currentFocusLabel }}</strong>
        <span class="ml-3">선택 마스터: {{ selectedMasterName || '-' }}</span>
      </p>
    </div>

    <!-- ③ 좌: 마스터 / 우: 하위 그리드 -->
    <div class="flex flex-row w-full" style="gap: 12px;">
      <div class="w-1/2"  @click="focusMasterGrid">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">어학시험 목록</h3>
        </div>
        <ag-grid
          ref="masterGrid"
          :columns="masterColumns"
          :height="520"
          :options="masterGridOption"
          @grid-ready="onMasterGridReady"
        />
      </div>
      <div class="w-1/2" @click="focusDetailGrid">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">급수 목록</h3>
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
 * Template17MasterDetailDualGrid 참조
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
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import {
  collectGridRowsForSave,
  applyGridCheckboxSelectionDelete,
  GRID_DELETE_SELECTION_TEMPLATE_OPTS
} from '@/utils/gridSavePayload'
import {
  getLangTestMstList, 
  saveLangTestMstList,
  importLangTestMstPrevYear
} from '../../../api/web/master/langTestMst'

let langTestMstSeq = 1000

function langTestMstId(prefix) {
  langTestMstSeq += 1
  return `${prefix}-${langTestMstSeq}`
}

export default {
  name: 'langTestMst',
  components: { AgGrid },
  data() {
    return {
        masterGridApi: null,
        detailGridApi: null,
        excelUploadTarget: '',
      searchData: {
            applNo: '',
            testNm: ''
          },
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
        { field: 'APPL_NO', headerName: '공고번호', flex: 1, editable: true },
        { field: 'TEST_CD', headerName: '시험코드', flex: 1.2, editable: true },
        { field: 'TEST_NM', headerName: '시험명', flex: 1.2, editable: true },
        { field: 'DEL_YN', headerName: '삭제유무', flex: 0.8, editable: true },
        { field: 'WRTE_DT', headerName: '생성일자', flex: 1.1, editable: false },
        { field: 'WRTE_EMP_NO', headerName: '생성자', flex: 1, editable: false },
        { field: 'MODI_DT', headerName: '수정일자', flex: 1.1, editable: false },
        { field: 'MODI_EMP_NO', headerName: '수정자', flex: 1, editable: false }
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
        { field: 'APPL_NO', headerName: '공고번호', flex: 1, editable: true },
        { field: 'TEST_CD', headerName: '시험코드', flex: 1.2, editable: true },
        { field: 'LVL_CD', headerName: '급수코드', flex: 1.2, editable: true },
        { field: 'LVL_NM', headerName: '급수명', flex: 1, editable: true },
        { field: 'DEL_YN', headerName: '삭제유무', flex: 0.8, editable: true },
      ]
    },
    /**
     * 더미 마스터 데이터 생성.
     * __rowState='R'로 조회행 상태를 명시해 템플릿 저장 샘플과 일관성을 유지한다.
     */
    buildMockMasters() {
      return [
        { id: 'M-001', APPL_NO:'1234', TEST_CD: '1', TEST_NM: 'TOEIC', DEL_YN: 'N', __rowState: 'R' }
      ]
    },
    /**
     * 더미 하위 데이터 생성.
     * masterId를 기준으로 우측 하위 그리드를 동적으로 필터링한다.
     */
    buildMockDetails() {
      return [
        { id: 'D-001', masterId: 'M-001', APPL_NO:'1234', TEST_CD: '1', LVL_CD: '1', LVL_NM: 'SUPERIOR', DEL_YN: 'N', __rowState: 'R' }
      ]
    },
    /**
     * 조회 처리.
     * - 더미 원본 재생성 후 마스터/하위 그리드를 초기 상태로 재바인딩
     * - 첫 마스터를 자동 선택해 우측 하위 데이터가 즉시 보이도록 한다.
     */
    retrieveGrid() {

      getLangTestMstList(this.searchData)
      .then((res) => {
      this.masterRows = this.buildMockMasters()
      this.detailRows = this.buildMockDetails()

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
      .catch((err) => {
        console.error(err)
        //alert('조회 실패하였습니다.')
      })

    },
    focusMasterGrid() {
      this.currentFocusGrid = 'master'
    },

    focusDetailGrid() {
      if (!this.selectedMasterId) {
        alert('먼저 마스터를 선택하세요.')
        return
      }
      this.currentFocusGrid = 'detail'
    },

    /**
     * 마스터 그리드 준비 시 이벤트 바인딩.
     * - selectionChanged: 선택 마스터 변경 감지
     * - cellClicked: 포커스 그리드 상태를 master로 전환
     */
    onMasterGridReady() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      this.masterGridApi = api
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
      this.detailGridApi = api 
      if (api) {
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
      this.selectedMasterName = event.data.TEST_NM || ''
      this.bindDetailBySelectedMaster()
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
        this.selectedMasterName = selectedRow.TEST_NM || ''
        this.bindDetailBySelectedMaster()
      }
    },
    /**
     * 현재 포커스된 그리드 기준으로 행 추가를 분기한다.
     * 하위 포커스에서 마스터가 미선택이면 하위 추가가 불가능하므로 안내 후 중단한다.
     */
    addRowByFocus() {
     // 선택된 마스터가 있으면 하위 추가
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
      const id = langTestMstId('M')
      const row = {
        id,
        APPL_NO: '',
        TEST_CD: '',
        TEST_NM: '',
        DEL_YN: 'N',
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
      const id = langTestMstId('D')
      const row = {
        id,
        masterId: this.selectedMasterId,
        APPL_NO: '',
        TEST_CD: '',
        LVL_CD: '',
        LVL_NM: '',
        DEL_YN: 'N',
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
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if(api){
        api.stopEditing()
      }

      this.syncMasterRowsFromGrid()
      const list = collectGridRowsForSave(this.$refs.masterGrid)
      saveLangTestMstList(list)
        .then(() => {
          alert('마스터 저장')
          this.retrieveGrid()
        })
        .catch((err)=>{
          console.error(err)
          alert('마스터 저장 실패')
        })
      // const payload = {
      //   target: 'master',
      //   list
      // }
      // console.log('[Template17] 마스터 저장 파라미터(샘플)', payload)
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
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if(api){
        api.stopEditing()
      }

      this.syncSelectedMasterDetailsFromGrid()
      const list = collectGridRowsForSave(this.$refs.detailGrid)
      saveLangTestMstList(list)
        .then(() => {
          alert('디테일 저장')
          this.retrieveGrid()
        })
        .catch((err)=>{
          console.error(err)
          alert('디테일 저장 실패')
        })
    },

    /** 최신 공고 데이터 API 호출 후 재조회 */
    importPrevYear() {
      //최신 공고 세팅 기준 필요
      importLangTestMstPrevYear().then(() => {
        this.retrieveGrid()
      }).catch(() => {})
    },

    /** 그리드 행을 xlsx로 내보내기 */
    downloadExcel() {
      // 상세 그리드 다운로드
      if (this.currentFocusGrid === 'detail') {

        if (!this.selectedMasterId) {
          alert('먼저 마스터를 선택하세요.')
          return
        }

        if (!this.detailGridApi) {
          alert('상세 그리드가 없습니다.')
          return
        }

        exportGridRowsToExcel({
          gridRef: {
            gridApi: this.detailGridApi
          },
          fileName: '급수상세목록.xlsx',
          sheetName: 'detailList'
        })

        return
      }

      // 마스터 그리드 다운로드
      if (!this.masterGridApi) {
        alert('마스터 그리드가 없습니다.')
        return
      }

      exportGridRowsToExcel({
        gridRef: {
          gridApi: this.masterGridApi
        },
        fileName: '어학시험목록.xlsx',
        sheetName: 'masterList'
      })
    },


       /** 첫 시트 JSON → 영문/한글 헤더 매핑 후 setRowData (DB 반영은 저장 버튼) */
    handleExcelUpload(event) {
      const file = event.target.files && event.target.files[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = e.target && e.target.result
          const workbook = XLSX.read(data, { type: 'array' })
          const sheetName = workbook.SheetNames[0]
          if (!sheetName) return
          const sheet = workbook.Sheets[sheetName]
          const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' })
       /**
       * 현재 포커스 기준 업로드
       * - masterGrid 선택 상태 → 마스터 업로드
       * - detailGrid 선택 상태 → 상세 업로드
       */
          if (this.excelUploadTarget === 'detail') {
              this.uploadDetailExcel(rows)
          } else {
              this.uploadMasterExcel(rows)
          }
        } catch (err) {
          alert('엑셀 업로드 중 오류가 발생했습니다.')
        } finally {
          // 같은 파일을 연속 업로드할 수 있게 input 값을 초기화한다.
          event.target.value = ''
        }
      }
      reader.readAsArrayBuffer(file)
    },

    uploadMasterExcel(rows) {
      const parsed = rows.map((row) => ({
        id: langTestMstId('M'),
        APPL_NO: row.APPL_NO || row['공고번호'] || '',
        TEST_CD: row.TEST_CD || row['시험코드'] || '',
        TEST_NM: row.TEST_NM || row['시험명'] || '',
        DEL_YN: 'N',
        __rowState: 'C'
      }))

      // 메모리 동기화
      this.masterRows = parsed

      // 그리드 반영
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi

      if (api) {
        api.setRowData(parsed)
      }

      // 첫 행 자동 선택
      if (parsed.length > 0) {
        this.selectedMasterId = parsed[0].id
        this.selectedMasterName = parsed[0].APPLY_NM
      }

      alert(`마스터 엑셀 업로드 완료 (${parsed.length}건)`)
    },

    uploadDetailExcel(rows) {
      if (!this.selectedMasterId) {
        alert('먼저 마스터를 선택하세요.')
        return
      }

      const parsed = rows.map((row) => ({
        id: langTestMstId('D'),
        masterId: this.selectedMasterId,
        APPL_NO: row.APPL_NO || row['공고번호'] || '',
        TEST_CD: row.TEST_CD || row['시험코드'] || '',        
        LVL_CD: row.LVL_CD || row['급수코드'] || '',
        LVL_NM: row.LVL_NM || row['급수명'] || '',
        DEL_YN: 'N',
        __rowState: 'C'
      }))

      /**
       * 현재 선택된 masterId 상세만 교체
       */
      this.detailRows = this.detailRows
        .filter((row) => row.masterId !== this.selectedMasterId)
        .concat(parsed)

      // 그리드 반영
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi

      if (api) {
        api.setRowData(parsed)
      }

      alert(`상세 엑셀 업로드 완료 (${parsed.length}건)`)
    },


    /** 마스터 업로드 버튼 클릭 */
    triggerMasterExcelUpload() {

      const message = `어학시험목록 엑셀 업로드를 진행하시겠습니까?
       ※ 주의
    - 기존 어학시험목록 데이터가 업로드 데이터로 교체됩니다.
    - 연결된 급수상세목록 데이터가 초기화될 수 있습니다.
    `

      if (!confirm(message)) {
        return
      }

      this.excelUploadTarget = 'master'

      const input = this.$refs.excelInput
      if (input) {
        input.click()
      }
    },

    /** 상세 업로드 버튼 클릭 */
    triggerDetailExcelUpload() {

      if (!this.selectedMasterId) {
        alert('먼저 마스터를 선택하세요.')
        return
      }

      const message = `
    급수상세목록 엑셀 업로드를 진행하시겠습니까?

    ※ 주의
    - 현재 선택한 어학시험목록의 상세 데이터만 교체됩니다.
    `

      if (!confirm(message)) {
        return
      }

      this.excelUploadTarget = 'detail'

      const input = this.$refs.excelInput
      if (input) {
        input.click()
      }
    },


  }
}
</script>
