<!--
  템플릿 08 - 메인 그리드 더블클릭 → 상세 다이얼로그 (자격증 서브그리드)
  - 메인/상세 삭제 체크: applyGridCheckboxSelectionDelete (신규 C만 remove; 옵션은 afterDelete용 스프레드)
  - 엑셀: exportGridRowsToExcel (@/utils/excel)
-->
<template>
  <div>
    <!--
      [헤더] 템플릿8 메인 화면
      - 조회: 검색 조건(appType) 기준 메인 그리드 재조회
      - 엑셀: 현재 메인 목록 다운로드
    -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿 08 - 그리드 더블클릭 팝업 호출</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">엑셀다운로드</button>
      </div>
    </div>

    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label>
          </div>
          <div class="w-2/3">
            <input type="text" class="uiframe_txt w-full" v-model="searchData.appType" placeholder="지원전형을 입력하세요" />
          </div>
        </div>
      </div>
    </div>

    <div class="w-full" style="min-height: 300px;">
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">지원자 목록 (더블클릭 시 모달 팝업)</h3>
      </div>
      <!--
        [메인 그리드]
        - rowDoubleClicked 이벤트로 상세 팝업 오픈
        - 단일 선택 모드지만, 상세 오픈 트리거는 '더블클릭'으로 분리
      -->
      <ag-grid
        ref="mainGrid"
        :columns="columns"
        :height="500"
        :options="gridOption"
        @grid-ready="onGridReady"
      />
    </div>

    <el-dialog
      :visible.sync="detailPopup.visible"
      append-to-body
      width="1120px"
      top="5vh"
      custom-class="tpl8-dialog"
      @opened="onDetailDialogOpened"
      @close="closeDetailPopup"
    >
      <!--
        [상세 팝업]
        - append-to-body: 상위 레이아웃의 overflow/stacking 영향 최소화
        - @opened: 다이얼로그 렌더링 완료 후 상세 그리드 데이터 바인딩
      -->
      <span slot="title">템플릿8_팝업 - 지원자 상세</span>

      <div class="flex flex-wrap uiframe_box mb-4">
        <div class="flex flex-wrap w-full">
          <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
            <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원번호</span></label></div>
            <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="detailPopup.applicant.applicantNo" readonly /></div>
          </div>
          <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
            <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">성명</span></label></div>
            <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="detailPopup.applicant.name" readonly /></div>
          </div>
          <div class="flex flex-wrap w-full lg:w-1/3">
            <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원직무</span></label></div>
            <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="detailPopup.applicant.job" readonly /></div>
          </div>
        </div>

        <div class="flex flex-wrap w-full mt-2">
          <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
            <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label></div>
            <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="detailPopup.applicant.appType" readonly /></div>
          </div>
          <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
            <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">자격증점수</span></label></div>
            <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="`${detailPopup.applicant.certScore}점`" readonly /></div>
          </div>
          <div class="flex flex-wrap w-full lg:w-1/3">
            <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">서류점수</span></label></div>
            <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="`${detailPopup.applicant.docScore}점`" readonly /></div>
          </div>
        </div>
      </div>

      <div class="w-full" style="min-height: 260px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">자격증 상세 목록 {{ detailPopup.detailRows.length }} 건</h3>
        </div>
        <ag-grid
          ref="detailGrid"
          :columns="detailColumns"
          :height="320"
          :options="detailGridOption"
          @grid-ready="onDetailGridReady"
        />
      </div>

      <div class="w-full mt-4" style="min-height: 120px;">
        <div class="uiframe_tlt_pnl_linep mb-2">
          <h3 class="uiframe_tlt_pnl">평가 코멘트</h3>
        </div>
        <div class="uiframe_box">
          <p class="tpl8-comment">{{ detailComment }}</p>
        </div>
      </div>

      <span slot="footer">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="closeDetailPopup">닫기</button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
/**
 * Template08GridDoubleClickPopup — rowDoubleClicked 로 팝업, 서브그리드에서 detailPopup.detailRows 동기화.
 */
import AgGrid from '@/components/grid/AgGrid'
import { exportGridRowsToExcel } from '@/utils/excel'
import {
  applyGridCheckboxSelectionDelete,
  GRID_DELETE_SELECTION_TEMPLATE_OPTS
} from '@/utils/gridSavePayload'
import { tplGridDeleteColumn } from './tplGridDeleteSupport.js'
import { getTemplateProgramList } from '@/api/web/templete/templatePrograms'

export default {
  name: 'Template08GridDoubleClickPopup',
  components: { AgGrid },
  data() {
    return {
      // 조회 조건: 현재는 지원전형 1개 필드 예시
      searchData: {
        appType: '하반기 신입채용'
      },
      // 메인 목록 컬럼
      columns: [],
      gridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      },
      // rowDoubleClicked 리스너 해제 함수 저장용
      rowDoubleClickUnsub: null,
      // 팝업 내부 상세 컬럼
      detailColumns: [],
      detailGridOption: {
        rowSelection: 'multiple',
        suppressRowClickSelection: true,
        alwaysShowHorizontalScroll: true,
        defaultColDef: {
          minWidth: 140
        }
      },
      // 상세 팝업 상태 (메인 행 + 하위 자격증 행)
      detailPopup: {
        visible: false,
        applicant: {
          applicantNo: '',
          name: '',
          job: '',
          appType: '',
          certScore: 0,
          docScore: 0,
          status: ''
        },
        detailRows: []
      }
    }
  },
  computed: {
    // 자격증 점수 + 서류 점수에 따른 코멘트 예시
    detailComment() {
      const total = Number(this.detailPopup.applicant.certScore) + Number(this.detailPopup.applicant.docScore)
      if (total >= 95) return '최종 인터뷰 권장 대상입니다. 직무 적합성과 보유 자격 요건이 우수합니다.'
      if (total >= 80) return '보완 면접 진행 대상입니다. 자격증 항목 확인 후 다음 단계 검토를 권장합니다.'
      return '추가 검토가 필요합니다. 점수 및 자격 조건을 재확인해 주세요.'
    }
  },
  mounted() {
    // 컬럼 정의는 화면 진입 시 1회 초기화
    this.initColumns()
  },
  beforeDestroy() {
    // 이벤트 중복/메모리 누수 방지를 위해 반드시 해제
    if (typeof this.rowDoubleClickUnsub === 'function') this.rowDoubleClickUnsub()
  },
  methods: {
    // 메인/팝업 그리드 컬럼 정의
    initColumns() {
      this.columns = [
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
        { field: 'applicantNo', headerName: '지원번호', flex: 1, minWidth: 120 },
        { field: 'name', headerName: '성명', flex: 1, minWidth: 90 },
        { field: 'job', headerName: '지원직무', flex: 1, minWidth: 120 },
        { field: 'appType', headerName: '지원전형', flex: 1.3, minWidth: 140 },
        { field: 'certScore', headerName: '자격증점수', flex: 0.9, minWidth: 100 },
        { field: 'docScore', headerName: '서류점수', flex: 0.9, minWidth: 100 },
        { field: 'status', headerName: '상태', flex: 0.8, minWidth: 90 }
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
        { field: 'mandatory', headerName: '필수 여부', flex: 0.9, minWidth: 90 },
        { field: 'certType', headerName: '자격증 유형', flex: 1.4, minWidth: 140 },
        { field: 'score', headerName: '배점', flex: 0.8, minWidth: 80 },
        { field: 'acquiredDate', headerName: '취득일', flex: 1, minWidth: 100 },
        { field: 'remark', headerName: '비고', flex: 1.2, minWidth: 120 }
      ]
    },
    // 조회조건으로 메인 더미 데이터 생성 (실서비스에서는 API 응답으로 교체)
    buildMockRows() {
      const appType = this.searchData.appType || '하반기 신입채용'
      return [
        { applicantNo: 'A2026-001', name: '김지원', job: '물류', appType, certScore: 12, docScore: 84, status: '평가완료' },
        { applicantNo: 'A2026-002', name: '이민수', job: '영업', appType, certScore: 3, docScore: 79, status: '평가중' },
        { applicantNo: 'A2026-003', name: '박소연', job: '생산관리', appType, certScore: 5, docScore: 88, status: '평가완료' },
        { applicantNo: 'A2026-004', name: '최현우', job: 'IT', appType, certScore: 8, docScore: 91, status: '평가완료' }
      ]
    },
    onGridReady() {
      // hot-reload/재진입 대비: 기존 구독 해제 후 재등록
      if (typeof this.rowDoubleClickUnsub === 'function') this.rowDoubleClickUnsub()
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      if (!api) return
      const handler = (ev) => {
        if (!ev.data) return
        // 핵심 패턴: 메인 행 더블클릭 -> 상세 팝업 오픈
        this.openDetailPopup(ev.data)
      }
      api.addEventListener('rowDoubleClicked', handler)
      this.rowDoubleClickUnsub = () => api.removeEventListener('rowDoubleClicked', handler)
      api.addEventListener('selectionChanged', this.handleMainGridDeleteSelection)
      this.retrieveGrid()
    },
    handleMainGridDeleteSelection() {
      const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      applyGridCheckboxSelectionDelete(api, GRID_DELETE_SELECTION_TEMPLATE_OPTS)
    },
    // 조회 버튼: 메인 그리드 데이터 로드
    retrieveGrid() {
      const params = {
        appType: this.searchData.appType || ''
      }
      getTemplateProgramList('Template08GridDoubleClickPopup', params)
        .then((rows) => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (!api) return
          if (Array.isArray(rows) && rows.length) {
            api.setRowData(rows)
            return
          }
          api.setRowData(this.buildMockRows())
        })
        .catch(() => {
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) api.setRowData(this.buildMockRows())
        })
    },
    // 지원직무별 상세 자격증 목록 샘플
    buildMockCertLines(job) {
      if (job === 'IT') {
        return [
          { mandatory: '선택', certType: '정보처리기사', score: '4점', acquiredDate: '2024-08-21', remark: '주요직무 연관' },
          { mandatory: '선택', certType: 'SQLD', score: '2점', acquiredDate: '2025-03-17', remark: '데이터 역량 확인' },
          { mandatory: '선택', certType: 'AWS SAA', score: '2점', acquiredDate: '2025-11-10', remark: '클라우드 운영 가능' }
        ]
      }
      if (job === '물류') {
        return [
          { mandatory: '필수', certType: '보세사', score: '4점', acquiredDate: '2023-12-10', remark: '통관 실무 가능' },
          { mandatory: '선택', certType: '관세사', score: '6점', acquiredDate: '2022-05-26', remark: '고급 전문성' },
          { mandatory: '선택', certType: '물류관리사', score: '2점', acquiredDate: '2024-06-03', remark: '기초 역량' }
        ]
      }
      if (job === '영업') {
        return [
          { mandatory: '선택', certType: '무역영어', score: '3점', acquiredDate: '2025-01-12', remark: '해외 커뮤니케이션' }
        ]
      }
      return [
        { mandatory: '선택', certType: '품질경영기사', score: '3점', acquiredDate: '2024-04-01', remark: '생산 품질 지표 이해' },
        { mandatory: '선택', certType: '산업안전기사', score: '2점', acquiredDate: '2023-09-15', remark: '안전관리 역량' }
      ]
    },
    // 메인 행 데이터를 팝업 상태로 복사하고 팝업 표시
    openDetailPopup(row) {
      this.detailPopup.applicant = { ...row }
      this.detailPopup.detailRows = this.buildMockCertLines(row.job)
      this.detailPopup.visible = true
    },
    onDetailGridReady() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!api) return
      api.addEventListener('selectionChanged', this.handleDetailGridDeleteSelection)
      api.setRowData(this.detailPopup.detailRows || [])
    },
    handleDetailGridDeleteSelection() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      applyGridCheckboxSelectionDelete(api, {
        ...GRID_DELETE_SELECTION_TEMPLATE_OPTS,
        afterDelete: () => {
          const rows = []
          api.forEachNode((n) => {
            if (n.data) rows.push(n.data)
          })
          this.detailPopup.detailRows = rows
        }
      })
    },
    onDetailDialogOpened() {
      // 팝업이 실제로 열린 뒤 다시 바인딩/컬럼폭 조정
      this.$nextTick(() => {
        const grid = this.$refs.detailGrid
        const api = grid && grid.gridApi
        if (!api) return
        api.setRowData(this.detailPopup.detailRows || [])
        if (typeof grid.sizeColumnsToFit === 'function') {
          grid.sizeColumnsToFit()
        }
      })
    },
    closeDetailPopup() {
      // 필요 시 여기서 팝업 상태 초기화 로직 추가 가능
      this.detailPopup.visible = false
    },
    downloadExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: 'Template08_DoubleClickPopup.xlsx',
        sheetName: 'Template08'
      })
    }
  }
}
</script>

<style scoped>
.tpl8-comment {
  margin: 0;
  line-height: 1.5;
  white-space: pre-line;
}
</style>
