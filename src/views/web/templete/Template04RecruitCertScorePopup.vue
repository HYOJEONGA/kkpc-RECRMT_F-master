<!--
  템플릿 04 - 자격증 점수(마스터 + 상세 팝업). API/프록시 오류: request.js + 조회 .catch 에서 그리드 정리.
  삭제/저장 패턴: gridSavePayload · 가이드 4-8-1.
-->
<template>
  <div>
    <!--
      [헤더] 페이지 제목 + 업무 버튼
      - 검색: 조회조건(searchData) 기준 마스터 그리드 갱신
      - 추가: 마스터 행 한 줄 삽입(빈 직무·빈 상세 certLines)
      - 저장 / 직전 년도 불러오기: TODO — API 연동 지점
    -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 04 - 자격증 점수(마스터 + 상세 팝업)</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">검색</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="addMasterRow">추가</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="importPrevYear">직전 년도 불러오기</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">엑셀다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="triggerExcelUpload">업로드</button>
        <input
          ref="excelInput"
          type="file"
          accept=".xlsx,.xls"
          style="display: none;"
          @change="handleExcelUpload"
        />
      </div>
    </div>

    <!--
      [조회 영역] 기준년월·지원전형 등 — retrieveGrid()에서 API 파라미터로 사용
      - 실제 서비스에서는 date picker, 공통코드 콤보 등으로 교체 가능
    -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">기준년월</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.baseYm" type="month" class="uiframe_txt w-full" />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.appType" type="text" class="uiframe_txt w-full" placeholder="지원전형" />
          </div>
        </div>
      </div>
    </div>

    <!--
      [마스터 그리드] 직무별 자격증 점수 요약 목록
      - 각 행은 certLines 배열을 가짐 → 상세 팝업에서 펼쳐서 표시
      - rowSelection: single — 한 번에 하나의 마스터 행만 강조 선택(필요 시 multiple로 변경)
      - masterCount: computed로 그리드에 표시된 행 수(필터 적용 시 displayed 기준)
    -->
    <div class="w-full" style="min-height: 300px;">
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">자격증 점수 목록 총 {{ masterCount }} 건</h3>
      </div>
      <ag-grid
        ref="masterGrid"
        :columns="masterColumns"
        :height="480"
        :options="masterGridOption"
        @grid-ready="onMasterGridReady"
      />
    </div>

    <!--
      [상세 팝업] 선택한 마스터 행의 certLines를 서브 그리드로 표시
      - append-to-body: 다이얼로그를 body 직하위에 붙여, 상위 레이아웃의 transform/overflow 때문에
        모달이 깨지거나 클릭이 막히는(vue-scroll 등) 이슈를 줄임
      - @opened: 팝업 DOM이 열린 뒤에만 detailGrid에 setRowData — 닫혀 있을 때 ref 미준비 방지
      - @close: 닫기 시 상태 정리(필요 시 추가 로직 연결)
    -->
    <el-dialog
      :visible.sync="detailPopup.visible"
      append-to-body
      width="920px"
      top="6vh"
      custom-class="tpl-recruit-dialog tpl-recruit-dialog--detail"
      @opened="onDetailDialogOpened"
      @close="closeDetailPopup"
    >
      <span slot="title">자격증 상세 — {{ detailPopup.title }}</span>
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">자격증 행 목록 {{ detailPopup.rowCount }} 건</h3>
      </div>
      <ag-grid
        ref="detailGrid"
        :columns="detailColumns"
        :height="360"
        :options="detailGridOption"
        @grid-ready="onDetailGridReady"
      />
      <span slot="footer">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="closeDetailPopup">닫기</button>
      </span>
    </el-dialog>

    <!--
      [점수 안내 팝업] 상세 그리드에서 '점수' 셀 클릭 시 산정 규칙·내역 등 안내용
      - 실제 구현에서는 API에서 받은 HTML/텍스트 또는 별도 컴포넌트로 교체
    -->
    <el-dialog
      :visible.sync="scoreHintPopup.visible"
      append-to-body
      width="440px"
      top="20vh"
      title="점수 안내"
      custom-class="tpl-recruit-dialog tpl-recruit-dialog--hint"
      @close="closeScoreHintPopup"
    >
      <p class="tpl-recruit-dialog__hint-text">{{ scoreHintPopup.text }}</p>
      <span slot="footer">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="closeScoreHintPopup">확인</button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
/**
 * Template04 - 자격증 점수 (마스터 그리드 + 상세 팝업 그리드)
 *
 * 패턴 요약:
 * - 마스터: 직무(행) 단위 요약 + scoreSummary / 상세열 클릭 → 팝업
 * - 상세: 마스터 행의 certLines를 별도 AG Grid로 표시
 * - 점수 셀 클릭 → 작은 안내 다이얼로그 (점수 산정 설명 자리)
 *
 * 신규 화면으로 복사 시:
 * 1) 필드명·컬럼·mock 구조를 실제 API DTO에 맞출 것
 * 2) retrieveGrid / saveData / importPrevYear 에 서버 연동
 * 3) 라우트·메뉴 등록은 webList.js, menu.js 참고 (Template01 설명과 동일 흐름)
 *
 * 메모리/이벤트:
 * - grid-ready마다 cellClicked 리스너를 등록하므로, 해제용 masterRowUnsub / detailRowUnsub 로 중복 방지
 * - beforeDestroy 에서 반드시 구독 해제
 *
 * 에러 처리: src/api 에서 request Promise 를 빈 .catch 로 삼키지 말 것.
 */
import AgGrid from '@/components/grid/AgGrid'
import { tplGridDeleteColumn } from './tplGridDeleteSupport.js'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import {
  collectGridRowsForSave,
  applyGridCheckboxSelectionDelete,
  GRID_DELETE_SELECTION_TEMPLATE_OPTS
} from '@/utils/gridSavePayload'
import { createUnderlineTextRenderer } from '@/utils/gridCellRenderers'
import { getTemplateProgramList, saveTemplateProgramList } from '@/api/web/templete/templatePrograms'

function getTodayYearMonth() {
  const today = new Date()
  const yyyy = String(today.getFullYear())
  const mm = String(today.getMonth() + 1).padStart(2, '0')
  return `${yyyy}-${mm}`
}

export default {
  name: 'Template04RecruitCertScorePopup',
  components: { AgGrid },
  data() {
    return {
      /** 조회조건 — 검색 API 파라미터로 매핑 */
      searchData: {
        baseYm: getTodayYearMonth(),
        appType: '하반기 신입채용'
      },
      /** 마스터(직무별 요약) 그리드 컬럼 — initColumns에서 채움 */
      masterColumns: [],
      /** 상세(자격증 행) 팝업 그리드 컬럼 */
      detailColumns: [],
      /** 마스터: 단일 행 선택 — 행 단위 동작(예: 키보드/포커스)에 유리 */
      masterGridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      },
      /** 상세: 다중 선택 — 일괄 삭제 등에 활용 가능 */
      detailGridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      },
      /**
       * 상세 팝업 상태
       * - lines: 현재 보여 줄 certLines 배열 (API 또는 마스터 행에서 복사)
       * - rowCount: 제목 옆 건수 표시용 (lines.length 와 동기)
       */
      detailPopup: {
        visible: false,
        title: '',
        rowCount: 0,
        lines: []
      },
      /** 점수 셀 클릭 시 표시할 안내 문구 */
      scoreHintPopup: {
        visible: false,
        text: ''
      },
      /** 마스터 그리드 cellClicked 해제 함수 (중복 등록 방지) */
      masterRowUnsub: null,
      /** 상세 그리드 cellClicked 해제 함수 */
      detailRowUnsub: null
    }
  },
  computed: {
    /**
     * 마스터 그리드에 현재 표시 중인 행 수
     * - getDisplayedRowCount: 필터/정렬 반영된 화면상 행 수
     * - 그리드 미마운트 시 0
     */
    masterCount() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api) return 0
      return api.getDisplayedRowCount()
    }
  },
  mounted() {
    this.initColumns()
  },
  beforeDestroy() {
    if (typeof this.masterRowUnsub === 'function') this.masterRowUnsub()
    if (typeof this.detailRowUnsub === 'function') this.detailRowUnsub()
  },
  methods: {
    /**
     * 마스터·상세 컬럼 정의
     * - del 열: 체크박스로 삭제 대상 표시 (실제 삭제는 save 시 트랜잭션/API에서 처리)
     * - scoreSummary / openDetail / score: cellRenderer로 링크 스타일 + 클릭은 cellClicked에서 처리
     *   (renderer만으로는 Vue 이벤트가 아니므로 AG Grid 이벤트 API 사용)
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
        { field: 'baseYear', headerName: '기준년도', flex: 1, minWidth: 100 },
        { field: 'appType', headerName: '지원전형', flex: 1.2, minWidth: 140 },
        { field: 'job', headerName: '직무', flex: 1, minWidth: 100 },
        {
          field: 'scoreSummary',
          headerName: '점수',
          flex: 0.9,
          minWidth: 88,
          sortable: false,
          filter: false,
          cellRenderer: createUnderlineTextRenderer({ color: '#0b5cab' })
        },
        {
          field: 'openDetail',
          headerName: '상세',
          flex: 0.7,
          minWidth: 72,
          sortable: false,
          filter: false,
          valueGetter: () => '열기',
          cellRenderer: createUnderlineTextRenderer({ color: '#0b5cab' })
        }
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
        { field: 'mandatory', headerName: '필수 여부', flex: 1, minWidth: 90 },
        { field: 'certType', headerName: '자격증 유형', flex: 1.2, minWidth: 120 },
        {
          field: 'score',
          headerName: '점수',
          flex: 0.8,
          minWidth: 80,
          sortable: false,
          filter: false,
          cellRenderer: createUnderlineTextRenderer({ color: '#0b5cab' })
        },
        { field: 'remark', headerName: '비고', flex: 1.2, minWidth: 100, editable: true }
      ]
    },
    /**
     * 마스터 그리드 준비 완료
     * - 이전 cellClicked 구독이 있으면 제거 후 재등록 (hot reload / 재진입 대비)
     * - scoreSummary 또는 openDetail 열 클릭 시 동일하게 상세 팝업 오픈
     * - 마지막에 retrieveGrid로 초기 데이터 로드
     */
    onMasterGridReady() {
      if (typeof this.masterRowUnsub === 'function') this.masterRowUnsub()
      const api = this.$refs.masterGrid.gridApi
      if (!api) return
      const handler = (ev) => {
        if (!ev.data || !ev.colDef) return
        if (ev.colDef.field === 'openDetail' || ev.colDef.field === 'scoreSummary') {
          this.openDetailForMaster(ev.data)
        }
      }
      api.addEventListener('cellClicked', handler)
      /**
       * 삭제 체크박스는 selectionChanged 에서 공통 유틸로 처리한다.
       * - 신규행(C, DEL_YN 없음): 즉시 remove
       * - 기존행(U/R, DEL_YN 존재): DEL_YN='Y'로 논리삭제 마킹
       */
      api.addEventListener('selectionChanged', this.handleMasterDeleteSelectionChanged)
      this.masterRowUnsub = () => {
        api.removeEventListener('cellClicked', handler)
        api.removeEventListener('selectionChanged', this.handleMasterDeleteSelectionChanged)
      }
      this.retrieveGrid()
    },
    /**
     * 상세 그리드 준비 완료
     * - '점수' 열 클릭 → scoreHintPopup 표시 (실제 산정 내역은 API 연동)
     * - 팝업이 닫혔다 열릴 때 그리드가 재사용되므로 구독 중복 방지 동일 패턴
     */
    onDetailGridReady() {
      if (typeof this.detailRowUnsub === 'function') this.detailRowUnsub()
      const api = this.$refs.detailGrid.gridApi
      if (!api) return
      const handler = (ev) => {
        if (ev.colDef && ev.colDef.field === 'score' && ev.data) {
          this.scoreHintPopup.text =
            `[${ev.data.certType}] 점수 ${ev.data.score} 산정 내역은 API 연동 후 표시합니다.`
          this.scoreHintPopup.visible = true
        }
      }
      api.addEventListener('cellClicked', handler)
      /**
       * 상세 그리드도 템플릿 공통 삭제 정책을 그대로 사용한다.
       * 상세의 신규 cert 라인은 체크 즉시 제거되고, 기존 데이터는 DEL_YN로 삭제 의도를 남긴다.
       */
      api.addEventListener('selectionChanged', this.handleDetailDeleteSelectionChanged)
      this.detailRowUnsub = () => {
        api.removeEventListener('cellClicked', handler)
        api.removeEventListener('selectionChanged', this.handleDetailDeleteSelectionChanged)
      }
    },
    /**
     * 마스터 삭제 체크 반영
     * - Template01과 같은 공통 옵션으로 적용하여 템플릿 간 삭제 UX를 통일한다.
     */
    handleMasterDeleteSelectionChanged() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
    },
    /**
     * 상세 삭제 체크 반영
     * - 팝업 내부 그리드도 동일한 공통 정책을 적용해 DEL_YN 마킹/즉시삭제 동작을 일관화한다.
     */
    handleDetailDeleteSelectionChanged() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
    },
    /**
     * 마스터 행 하나를 기준으로 상세 팝업 데이터 세팅 후 표시
     * - certLines: 서버/부모 행 객체에 붙은 배열 구조와 맞춰야 함
     */
    openDetailForMaster(row) {
      const lines = Array.isArray(row.certLines) ? row.certLines : []
      this.detailPopup.title = `${row.baseYear || ''} / ${row.job || ''}`
      this.detailPopup.rowCount = lines.length
      this.detailPopup.lines = lines
      this.detailPopup.visible = true
    },
    /**
     * el-dialog opened 이후: 팝업 내부 그리드 레이아웃이 잡힌 뒤 데이터 주입
     * - $nextTick: ref.detailGrid · gridApi 준비 보장
     * - sizeColumnsToFit: 컬럼 너비를 영역에 맞게 맞춤(래퍼에 메서드가 있을 때만)
     */
    onDetailDialogOpened() {
      this.$nextTick(() => {
        const grid = this.$refs.detailGrid
        const dApi = grid && grid.gridApi
        if (dApi) {
          dApi.setRowData(this.detailPopup.lines || [])
          if (typeof grid.sizeColumnsToFit === 'function') {
            grid.sizeColumnsToFit()
          }
        }
      })
    },
    closeDetailPopup() {
      this.detailPopup.visible = false
    },
    closeScoreHintPopup() {
      this.scoreHintPopup.visible = false
    },
    /**
     * 검색: 조회조건 반영한 마스터 목록 조회 (현재는 mock)
     * - 실제 구현: API 응답 배열을 setRowData
     * - 각 항목은 반드시 certLines 배열 포함(없으면 상세 팝업 빈 그리드)
     */
    retrieveGrid() {
      const baseYear = this.searchData.baseYm || getTodayYearMonth()
      const appType = this.searchData.appType || '하반기 신입채용'
      const mock = [
        {
          baseYear,
          appType,
          job: '물류',
          scoreSummary: '12점',
          certLines: [
            { mandatory: '선택', certType: '관세사', score: '6점', remark: '' },
            { mandatory: '선택', certType: '물류관리사', score: '2점', remark: '' },
            { mandatory: '필수', certType: '보세사', score: '4점', remark: '' }
          ]
        },
        {
          baseYear,
          appType,
          job: '영업',
          scoreSummary: '3점',
          certLines: [{ mandatory: '선택', certType: '무역영어', score: '3점', remark: '' }]
        },
        {
          baseYear,
          appType,
          job: '생산관리',
          scoreSummary: '5점',
          certLines: [
            { mandatory: '선택', certType: '품질경영기사', score: '3점', remark: '' },
            { mandatory: '선택', certType: '산업안전기사', score: '2점', remark: '' }
          ]
        },
        {
          baseYear,
          appType,
          job: 'IT',
          scoreSummary: '8점',
          certLines: [
            { mandatory: '선택', certType: '정보처리기사', score: '4점', remark: '' },
            { mandatory: '선택', certType: 'SQLD', score: '2점', remark: '' },
            { mandatory: '선택', certType: 'AWS SAA', score: '2점', remark: '' }
          ]
        }
      ]
      const params = {
        baseYm: this.searchData.baseYm || '',
        appType: this.searchData.appType || ''
      }
      getTemplateProgramList('Template04RecruitCertScorePopup', params)
        .then((rows) => {
          const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
          if (!api) return
          if (Array.isArray(rows) && rows.length) {
            api.setRowData(rows)
            return
          }
          api.setRowData(mock)
        })
        .catch(() => {
          const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
          if (api) api.setRowData(mock)
        })
    },
    /**
     * 마스터 행 추가: 그리드 트랜잭션으로 한 줄 append
     * - 사용자가 직무·상세 certLines를 채운 뒤 저장 API로 일괄 반영하는 흐름 가정
     */
    addMasterRow() {
      const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
      if (!api) return
      const row = {
        baseYear: this.searchData.baseYm || '',
        appType: this.searchData.appType || '',
        job: '',
        scoreSummary: '0점',
        certLines: []
      }
      api.applyTransaction({ add: [row] })
    },
    /**
     * 저장: 마스터 그리드 전체 행(각 행의 certLines 포함)을 백엔드로 전달 — 상태값은 그리드 데이터에 반영된 그대로
     */
    saveData() {
      const list = collectGridRowsForSave(this.$refs.masterGrid)
      /** glUnivMst 기준: searchData는 spread 없이 조회/저장 계약 키만 전달한다. */
      const searchData = {
        baseYm: this.searchData.baseYm || '',
        appType: this.searchData.appType || ''
      }
      const payload = { list, searchData }
      saveTemplateProgramList('Template04RecruitCertScorePopup', payload)
        .then(() => {
          this.retrieveGrid()
        })
        .catch((err) => {
          console.error('[Template04] 저장 실패', err)
        })
    },
    importPrevYear() {
      console.log('직전 년도 불러오기 — API 연결 필요')
    },
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.masterGrid,
        fileName: 'Template04_RecruitCertScore.xlsx',
        sheetName: 'Template04',
        rowMapper: (row) => ({
          baseYear: row.baseYear || '',
          appType: row.appType || '',
          job: row.job || '',
          scoreSummary: row.scoreSummary || ''
        })
      })
    },
    triggerExcelUpload() {
      const input = this.$refs.excelInput
      if (input) input.click()
    },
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
          const parsed = rows.map((row) => ({
            baseYear: row.baseYear || row.baseYm || row['기준년도'] || row['기준년월'] || this.searchData.baseYm || '',
            appType: row.appType || row['지원전형'] || this.searchData.appType || '',
            job: row.job || row['직무'] || '',
            scoreSummary: row.scoreSummary || row['점수'] || '0점',
            certLines: []
          }))
          const api = this.$refs.masterGrid && this.$refs.masterGrid.gridApi
          if (api) api.setRowData(parsed)
        } catch (err) {
          alert('엑셀 업로드 중 오류가 발생했습니다.')
        } finally {
          event.target.value = ''
        }
      }
      reader.readAsArrayBuffer(file)
    }
  }
}
</script>

<style scoped>
/* 점수 안내 다이얼로그 본문 문단 여백·줄간격 */
.tpl-recruit-dialog__hint-text {
  margin: 0;
  line-height: 1.5;
}
</style>
