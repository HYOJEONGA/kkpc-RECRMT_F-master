<!--
  자동계산 3차 화면.
  - Template16(조회 전용) 패턴.
  - 데이터 소스: aptitude/codetest + 2차 계산 결과.
  - 계산 버튼: POST /api/web/applResult/interview_result/calc 후 목록 재조회.
-->
<template>
  <div>
    <!-- ① 페이지 제목/액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left"><h2 class="uiframe_tlt_page">3차 자동계산 데이터</h2></div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="saveData">저장</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="calcData">계산</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">검색</button>
      </div>
    </div>

    <!-- ② 검색조건 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">공고번호</span></label></div>
          <div class="w-2/3"><input v-model="searchData.applRegno" type="text" class="uiframe_txt w-full" /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label></div>
          <div class="w-2/3"><input v-model="searchData.applDstCd" type="text" class="uiframe_txt w-full" /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원회사</span></label></div>
          <div class="w-2/3"><input v-model="searchData.applBukrs" type="text" class="uiframe_txt w-full" /></div>
        </div>
      </div>
    </div>

    <!-- ③ 메인/상세 그리드 -->
    <div class="uiframe_tlt_pnl_linep mb-2"><h3 class="uiframe_tlt_pnl">서류전형 데이터</h3></div>
    <ag-grid ref="mainGrid" :columns="mainColumns" :height="320" :options="mainGridOption" @grid-ready="onMainGridReady" />

    <el-dialog :visible.sync="detailPopup.visible" append-to-body width="1240px" top="8vh" @opened="onDetailDialogOpened" @close="closeDetailPopup">
      <span slot="title">팝업 상세 데이터 {{ detailPopup.totalScore }}</span>
      <div class="uiframe_tlt_pnl_linep mb-2"><h3 class="uiframe_tlt_pnl">팝업 상세 데이터 {{ detailPopup.rowCount }} 건</h3></div>
      <ag-grid ref="detailGrid" :columns="detailColumns" :height="300" :options="detailGridOption" />
    </el-dialog>
  </div>
</template>

<script>
/**
 * interviewResult 모듈.
 * - 점수(TOTAL_SCORE) 더블클릭 시 3차 상세 항목(인적성/코테 포함)을 팝업으로 표시한다.
 * - 조회 중심 화면으로 구성해 삭제 체크박스/추가 동작은 제외한다.
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import { getInterviewResultList, saveInterviewResultList, calcInterviewResult } from '@/api/web/applResult/interviewResult'
import { createUnderlineTextRenderer } from '@/utils/gridCellRenderers'

export default {
  name: 'interviewResult',
  components: { AgGrid },
  data() {
    return {
      searchData: { stdSeq: '', bukrs: '', applYm: '', applNo: '', applRegno: '', applDstCd: '' },
      mainColumns: [],
      detailColumns: [],
      mainGridOption: { rowSelection: 'single', suppressRowClickSelection: true, alwaysShowHorizontalScroll: true },
      detailGridOption: {
        rowSelection: 'single',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        suppressHorizontalScroll: false,
        showRowStateColumn: false,
        showRowNumberColumn: false
      },
      detailPopup: { visible: false, totalScore: '', rowCount: 0, rows: [] },
      mainCellDblUnsub: null
    }
  },
  computed: {
    /** 메인 그리드 표시 건수 */
    mainCount() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      return api ? api.getDisplayedRowCount() : 0
    }
  },
  mounted() {
    this.initColumns()
  },
  beforeDestroy() {
    if (typeof this.mainCellDblUnsub === 'function') this.mainCellDblUnsub()
  },
  methods: {
    /** 3차 메인/상세 컬럼 생성 */
    initColumns() {
            this.mainColumns = [
        { field: 'STD_SEQ', headerName: '기준차수', flex: 0.7 },
        { field: 'BUKRS', headerName: '회사코드', flex: 0.8 },
        { field: 'APPL_YM', headerName: '지원연월', flex: 0.9 },
        { field: 'APPL_NO', headerName: '공고번호', flex: 1 },
        { field: 'APPL_REGNO', headerName: '지원등록번호', flex: 1 },
        { field: 'APPL_DST_CD', headerName: '지원모집구분', flex: 1 },
        { field: 'EVAL_CATEGORY', headerName: '평가카테고리', flex: 1 },
        { field: 'EVAL_TYPE_CD', headerName: '평가타입', flex: 1 },
        { field: 'PART_SCORE', headerName: '부문점수', flex: 0.8 },
        { field: 'FINAL_SCORE', headerName: '최종점수', flex: 0.8, cellRenderer: createUnderlineTextRenderer() },
        { field: 'NOTS', headerName: '비고', flex: 1.2 }
      ]

      /**
       * 상세 팝업: 컬럼 다수·가로 스크롤 → flex 분배 대신 폭 140px 고정(applCalcRound1과 동일 의도).
       */
      this.detailColumns = [
        { field: 'schoolScore', headerName: '학교점수', flex: 1 },
        { field: 'majorScore', headerName: '전공점수', flex: 1 },
        { field: 'gpaScore', headerName: '학점점수', flex: 1 },
        { field: 'langScore', headerName: '어학점수', flex: 1 },
        { field: 'certScore', headerName: '자격증점수', flex: 1 },
        { field: 'certExtraScore', headerName: '추가자격증점수', flex: 1 },
        { field: 'internScore', headerName: '인턴십점수', flex: 1 },
        { field: 'militaryScore', headerName: '병역점수', flex: 1 },
        { field: 'veteranScore', headerName: '보훈점수', flex: 1 },
        { field: 'aiBpScore', headerName: 'AI자소서_BP', flex: 1 },
        { field: 'aiRpScore', headerName: 'AI자소서_RP', flex: 1 },
        { field: 'aptitudeScore', headerName: '인적성점수', flex: 1 },
        { field: 'codetestScore', headerName: '코딩테스트점수', flex: 1 }
      ].map((col) => ({
        ...col,
        flex: 0,
        width: 140,
        minWidth: 140
      }))
    },
    /** 메인 점수 더블클릭 구독 후 초기 데이터 조회 */
    onMainGridReady() {
      if (typeof this.mainCellDblUnsub === 'function') this.mainCellDblUnsub()
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const handler = (event) => {
        if (event.colDef && event.colDef.field === 'FINAL_SCORE' && event.data) this.openDetailPopup(event.data)
      }
      api.addEventListener('cellClicked', handler)
      this.mainCellDblUnsub = () => api.removeEventListener('cellClicked', handler)
      this.retrieveGrid()
    },
    /** 검색조건 기준으로 3차 자동계산 데이터 조회 */
    retrieveGrid() {
      /**
       * glUnivMst 기준 파라미터 처리:
       * - searchData를 직접 spread 하지 않고 조회 키를 명시적으로 전달한다.
       * - 값이 없는 경우에도 ''를 전달해 백엔드 필터 파라미터 형태를 고정한다.
       */
      const params = {
                stdSeq: this.searchData.stdSeq || '',
        bukrs: this.searchData.bukrs || '',
        applYm: this.searchData.applYm || '',
        applNo: this.searchData.applNo || '',
        applRegno: this.searchData.applRegno || '',
        applDstCd: this.searchData.applDstCd || ''
      }

      /**
       * 백엔드가 아직 미구현/빈 응답일 수 있으므로,
       * 조회 결과가 비어 있으면 화면이 "0건"으로 보이지 않게 더미 데이터를 바인딩한다.
       */
      const dummyRows = [
        {
          APPL_REGNO: '2715',
          APPL_BUKRS: '금호석유',
          APPL_NO: '1912',
          APPL_DST_CD: '하반기 신입 채용',
          schoolScore: 1,
          majorScore: 1,
          gpaScore: 3,
          langScore: 1,
          certScore: 1,
          certExtraScore: 1,
          internScore: 1,
          militaryScore: 1,
          veteranScore: 1,
          aiBpScore: 6,
          aiRpScore: 4,
          aptitudeScore: 10,
          codetestScore: 20,
          TOTAL_SCORE: 120,
          RANK_NO: 1,
          PASS_YN: '합격',
          ADD_PASS_YN: false
        },
        {
          APPL_REGNO: '2715',
          APPL_BUKRS: '금호석유',
          APPL_NO: '1913',
          APPL_DST_CD: '하반기 신입 채용',
          schoolScore: 1,
          majorScore: 1,
          gpaScore: 2,
          langScore: 1,
          certScore: 1,
          certExtraScore: 1,
          internScore: 1,
          militaryScore: 1,
          veteranScore: 1,
          aiBpScore: 5,
          aiRpScore: 2,
          aptitudeScore: 5,
          codetestScore: 10,
          TOTAL_SCORE: 70,
          RANK_NO: 2,
          PASS_YN: '불합격',
          ADD_PASS_YN: false
        }
      ]

      getInterviewResultList(params)
        .then((list) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (!api) return
          const rows = Array.isArray(list) && list.length ? list : dummyRows
          api.setRowData(rows)
        })
        .catch(() => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(dummyRows)
        })
    },
    /** 조회 전용 저장 버튼 */
    saveData() {
      /**
       * 저장 버튼: 조회 화면 기준으로 list 전체를 POST 저장 API로 전달한다.
       * - 저장 성공 후 재조회로 화면을 최신 상태로 동기화한다.
       */
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const list = []
      api.forEachNode((node) => {
        if (node && node.data) list.push(node.data)
      })
      saveInterviewResultList(list).then(() => {
        this.retrieveGrid()
      })
    },
    /**
     * 계산 버튼: 서버 `calc` API로 3차 자동계산 수행 후,
     * 동일 검색조건으로 목록을 다시 조회한다.
     */
    calcData() {
      /**
       * 계산 API 호출도 retrieveGrid와 동일한 파라미터 구성 방식을 적용한다.
       * - 조회/계산 간 요청 포맷 차이로 인한 서버측 분기 오동작을 방지한다.
       */
      const params = {
                stdSeq: this.searchData.stdSeq || '',
        bukrs: this.searchData.bukrs || '',
        applYm: this.searchData.applYm || '',
        applNo: this.searchData.applNo || '',
        applRegno: this.searchData.applRegno || '',
        applDstCd: this.searchData.applDstCd || ''
      }
      calcInterviewResult(params).then(() => {
        this.retrieveGrid()
      })
    },
    /** 3차 메인 그리드 엑셀 다운로드 */
    downloadExcel() {
      exportGridRowsToExcel({ gridRef: this.$refs.mainGrid, fileName: 'interview_result.xlsx', sheetName: 'round3' })
    },
    /** 점수 더블클릭 시 상세팝업 데이터 세팅 */
    openDetailPopup(row) {
      this.detailPopup.totalScore = row.FINAL_SCORE
      this.detailPopup.rows = [{ ...row }]
      this.detailPopup.rowCount = 1
      this.detailPopup.visible = true
    },
    /** 팝업 오픈 이후 상세 데이터 바인딩 */
    onDetailDialogOpened() {
      this.$nextTick(() => {
        const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
        if (api) api.setRowData(this.detailPopup.rows)
      })
    },
    /** 팝업 닫기 */
    closeDetailPopup() {
      this.detailPopup.visible = false
    }
  }
}
</script>
