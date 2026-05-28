<!--
  해외대학 마스터
  - 기준년도·조회/전년도 불러오기/추가/저장/엑셀 다운로드·업로드
  - 개발 시 프록시(예: 8080 → 8095) 대상 WAS가 꺼져 있으면 ECONNREFUSED; axios는 reject 되며
    @/utils/request 인터셉터에서 공통 에러 창이 뜸. retrieveGrid의 .catch에서 그리드 비우기 등 후처리.
-->
<template>
  <div>
    <!-- ① 페이지 제목 + 우측 액션 버튼 (조회·전년도·추가·저장·엑셀·업로드) -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">해외대학 마스터</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="importPrevYear">전년도 불러오기</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="addRow">추가</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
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

    <!-- ② 검색 조건: 기준일(연도 파생)·대학코드·대학명 — v-model은 searchData와 연결 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">기준년도</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.stdDate" type="date" class="uiframe_txt w-full" @change="onStdYearDateChange" />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">대학교 코드</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.univCd" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">대학교명</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.univNm" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 단일 그리드: grid-ready 후 onAgGridReady에서 첫 조회 -->
    <div class="w-full" style="min-height: 300px; width: 100%;">
      <ag-grid
        ref="mainGrid"
        :columns="gridColumns"
        :height="540"
        :options="gridOption"
        @grid-ready="onAgGridReady"
      />
    </div>
  </div>
</template>

<script>
/**
 * 해외대학 마스터 화면
 *
 * 데이터 흐름
 * - 조회: getGlUnivMstList → GET /api/web/master/glUnivMst (개발 시 devServer 프록시 경유)
 * - 저장: saveGlUnivMstList → POST 동일 URL, 본문 { list: [...] }
 * - 전년도: importGlUnivMstPrevYear → POST .../importPrevYear
 *
 * 에러 처리
 * - API 모듈에서 `.catch(() => {})` 로 에러를 삼키면 호출부 `.catch`가 실행되지 않음. 조회 API는 삼키지 않음.
 * - 네트워크/프록시 실패 시 axios reject → request.js 인터셉터가 공통 메시지·로딩 해제.
 */
import AgGrid from '@/components/grid/AgGrid'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import {
  getGlUnivMstList,
  saveGlUnivMstList,
  importGlUnivMstPrevYear
} from '@/api/web/master/glUnivMst'
import { confirmGridSave, applyGridCheckboxSelectionDelete } from '@/utils/gridSavePayload'

/** 오늘 날짜로 기준연도(YYYY)·date input용 문자열(YYYY-MM-DD) 생성 */
function getTodayDateInfo() {
  const today = new Date()
  const yyyy = String(today.getFullYear())
  const mm = String(today.getMonth() + 1).padStart(2, '0')
  const dd = String(today.getDate()).padStart(2, '0')
  return {
    stdYear: yyyy,
    stdDate: `${yyyy}-${mm}-${dd}`
  }
}

export default {
  name: 'glUnivMst',
  components: {
    AgGrid
  },
  data() {
    const { stdYear, stdDate } = getTodayDateInfo()
    return {
      /** 검색 조건: stdDate 변경 시 syncStdYearFromDate로 stdYear(YYYY) 동기화 */
      searchData: {
        stdYear,
        stdDate,
        univCd: '',
        univNm: ''
      },
      /** ag-grid 컬럼 정의는 initGrid에서 채움 */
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
    // 컬럼만 먼저 세팅; 데이터 로드는 그리드 ready 후 onAgGridReady → retrieveGrid
    this.initGrid()
  },
  methods: {
    /** 그리드 컬럼·삭제용 체크박스 컬럼 구성 */
    initGrid() {
      // 체크박스 컬럼은 즉시 삭제 플래그 처리를 위한 공통 UX로 사용한다.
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
        { field: 'STD_YEAR', headerName: '기준연도', flex: 0.9, editable: true, required: true },
        { field: 'UNIV_CD', headerName: '대학교코드', flex: 1, editable: true },
        { field: 'UNIV_NM', headerName: '대학교명', flex: 1.4, editable: true },
        { field: 'CONTI_CD', headerName: '대륙코드', flex: 0.9, editable: true },
        { field: 'REGION_CD', headerName: '지역코드', flex: 0.9, editable: true },
        { field: 'RANK', headerName: '순위', flex: 0.7, editable: true },
        { field: 'DEL_YN', headerName: '삭제유무', flex: 0.8, editable: true },
        { field: 'WRTE_DT', headerName: '생성일자', flex: 1.1, editable: false },
        { field: 'WRTE_EMP_NO', headerName: '생성자', flex: 1, editable: false },
        { field: 'MODI_DT', headerName: '수정일자', flex: 1.1, editable: false },
        { field: 'MODI_EMP_NO', headerName: '수정자', flex: 1, editable: false }
      ]
    },
    /** 그리드 API 준비 완료: 삭제 selection 리스너 등록 후 초기 조회 */
    onAgGridReady() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (api) {
        // 삭제 체크 시 바로 삭제 상태를 반영하기 위해 selectionChanged 이벤트를 사용한다.
        api.addEventListener('selectionChanged', this.handleDeleteSelectionChanged)
      }
      this.retrieveGrid()
    },
    /**
     * 조회: 기준일에서 연도 동기화 후 API 호출.
     * 성공 시 setRowData; 실패 시(프록시/WAS 끊김 등) 공통 에러 UI는 request.js, 여기서는 그리드 비움.
     */
    retrieveGrid() {
      this.syncStdYearFromDate()
      // 검색 입력값이 비어도 API 파라미터 키는 유지한다.
      const params = {
        stdYear: this.searchData.stdYear || '',
        univCd: this.searchData.univCd || '',
        univNm: this.searchData.univNm || ''
      }
      getGlUnivMstList(params)
        .then((list) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(Array.isArray(list) ? list : [])
        })
        .catch((err) => {
          console.error('[glUnivMst] 조회 실패', err)
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData([])
        })
    },
    saveData() {
      const grid = this.$refs.mainGrid
      if (!grid || typeof grid.getAllRows !== 'function') return
      confirmGridSave(grid)
        .then((list) => saveGlUnivMstList(list))
        .then(() => {
          this.retrieveGrid()
        })
        .catch(() => {})
    },
    /** 신규 행 추가; STD_YEAR는 현재 검색 기준연도 사용 — 저장으로 서버 반영 */
    addRow() {
      this.syncStdYearFromDate()
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      api.applyTransaction({
        add: [
          {
            // 신규행 생성 시 기준연도는 검색값을 기본값으로 복사한다.
            STD_YEAR: this.searchData.stdYear || '',
            UNIV_CD: '',
            UNIV_NM: '',
            CONTI_CD: '',
            REGION_CD: '',
            RANK: '',
            DEL_YN: 'N',
            WRTE_DT: '',
            WRTE_EMP_NO: '',
            MODI_DT: '',
            MODI_EMP_NO: ''
          }
        ]
      })
    },
    /** 삭제 체크박스 selectionChanged — 공통: @/utils/gridSavePayload.applyGridCheckboxSelectionDelete */
    handleDeleteSelectionChanged() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      applyGridCheckboxSelectionDelete(api)
    },
    /** 그리드 행을 xlsx로 내보내기 */
    downloadExcel() {
      // 현재 그리드 데이터를 그대로 엑셀로 내려받는다.
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'glUnivMst.xlsx',
        sheetName: 'glUnivMst'
      })
    },
    /** 숨김 file input 클릭으로 엑셀 업로드 */
    triggerExcelUpload() {
      // 커스텀 버튼 클릭 시 숨김 input을 트리거한다.
      const input = this.$refs.excelInput
      if (input) input.click()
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
          // 영문키/한글헤더 모두 허용하여 업로드 템플릿 의존성을 낮춘다.
          const parsed = rows.map((row) => ({
            STD_YEAR: row.STD_YEAR || row['기준연도'] || this.searchData.stdYear || '',
            UNIV_CD: row.UNIV_CD || row['대학교코드'] || '',
            UNIV_NM: row.UNIV_NM || row['대학교명'] || '',
            CONTI_CD: row.CONTI_CD || row['대륙코드'] || '',
            REGION_CD: row.REGION_CD || row['지역코드'] || '',
            RANK: row.RANK || row['순위'] || '',
            DEL_YN: row.DEL_YN || row['삭제유무'] || 'N',
            WRTE_DT: row.WRTE_DT || row['생성일자'] || '',
            WRTE_EMP_NO: row.WRTE_EMP_NO || row['생성자'] || '',
            MODI_DT: row.MODI_DT || row['수정일자'] || '',
            MODI_EMP_NO: row.MODI_EMP_NO || row['수정자'] || ''
          }))
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(parsed)
        } catch (err) {
          alert('엑셀 업로드 중 오류가 발생했습니다.')
        } finally {
          // 같은 파일을 연속 업로드할 수 있게 input 값을 초기화한다.
          event.target.value = ''
        }
      }
      reader.readAsArrayBuffer(file)
    },
    /** 기준연도 기준 전년도 데이터 복사 API 호출 후 재조회 */
    importPrevYear() {
      this.syncStdYearFromDate()
      const stdYear = this.searchData.stdYear || ''
      if (!stdYear) {
        alert('기준연도를 입력해 주세요.')
        return
      }
      // 기준연도 입력 시 전년도 데이터를 복사해 초기 데이터셋을 생성한다.
      importGlUnivMstPrevYear(stdYear).then(() => {
        this.retrieveGrid()
      }).catch(() => {})
    },
    /** date input 변경 시 연도 문자열 갱신 */
    onStdYearDateChange() {
      this.syncStdYearFromDate()
    },
    /** searchData.stdDate(YYYY-MM-DD) 앞 4자리를 stdYear에 반영 */
    syncStdYearFromDate() {
      const stdDate = this.searchData.stdDate || ''
      this.searchData.stdYear = stdDate ? stdDate.slice(0, 4) : ''
    }
  }
}
</script>
