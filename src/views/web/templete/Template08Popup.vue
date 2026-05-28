<!--
  템플릿 08 팝업 단독 페이지 — 라우트 query 기반 읽기 전용 상세 + 하위 그리드.
  하위 그리드 삭제 UX: applyGridCheckboxSelectionDelete (DEL_YN 없는 행은 템플릿 옵션으로 그리드만 제거).
  API 연동 시 request.js / 조회 .catch 패턴은 마스터 화면 가이드 참고.
-->
<template>
  <div>
    <!--
      [템플릿8 팝업 단독 페이지]
      - 보통 부모 화면에서 query로 지원자 정보를 받아 표시
      - 읽기 전용 상세 화면 예시
    -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">템플릿8_팝업 - 지원자 상세</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadDetailExcel">엑셀다운로드</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="closePopup">닫기</button>
      </div>
    </div>

    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원번호</span></label></div>
          <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="applicant.applicantNo" readonly /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">성명</span></label></div>
          <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="applicant.name" readonly /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원직무</span></label></div>
          <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="applicant.job" readonly /></div>
        </div>
      </div>

      <div class="flex flex-wrap w-full mt-2">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label></div>
          <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="applicant.appType" readonly /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">자격증점수</span></label></div>
          <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="`${applicant.certScore}점`" readonly /></div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3">
          <div class="w-1/3 text-left"><label class="uiframe_lbl"><span class="icon_lbl">서류점수</span></label></div>
          <div class="w-2/3"><input type="text" class="uiframe_txt w-full" :value="`${applicant.docScore}점`" readonly /></div>
        </div>
      </div>
    </div>

    <div class="w-full" style="min-height: 280px;">
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">자격증 상세 목록 {{ detailCount }} 건</h3>
      </div>
      <ag-grid
        ref="detailGrid"
        :columns="detailColumns"
        :height="340"
        :options="detailGridOption"
        @grid-ready="onDetailGridReady"
      />
    </div>

    <div class="w-full mt-4" style="min-height: 220px;">
      <div class="uiframe_tlt_pnl_linep mb-2">
        <h3 class="uiframe_tlt_pnl">평가 코멘트</h3>
      </div>
      <div class="uiframe_box">
        <p class="tpl8-comment">
          {{ commentText }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Template08Popup — window.open / 라우트 진입용 상세. detailRows 는 삭제 체크 후 동기화.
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
  name: 'Template08Popup',
  components: { AgGrid },
  data() {
    return {
      // 부모에서 전달받은 지원자 기본 정보(라우트 query 기반)
      applicant: {
        applicantNo: '',
        name: '',
        job: '',
        appType: '',
        certScore: 0,
        docScore: 0,
        status: ''
      },
      // 팝업 내부 상세 자격증 그리드
      detailColumns: [],
      detailRows: [],
      detailGridOption: {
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
    // 상세 그리드 행 수 표시용
    detailCount() {
      return this.detailRows.length
    },
    // 점수 합산 기반 코멘트 예시
    commentText() {
      const total = Number(this.applicant.certScore) + Number(this.applicant.docScore)
      if (total >= 95) return '최종 인터뷰 권장 대상입니다. 직무 적합성과 보유 자격 요건이 우수합니다.'
      if (total >= 80) return '보완 면접 진행 대상입니다. 자격증 항목 확인 후 다음 단계 검토를 권장합니다.'
      return '추가 검토가 필요합니다. 점수 및 자격 조건을 재확인해 주세요.'
    }
  },
  mounted() {
    // 1) query 파라미터 바인딩 -> 2) 컬럼 정의 -> 3) 상세행 구성
    this.bindApplicantFromQuery()
    this.initColumns()
    getTemplateProgramList('Template08Popup', {
      applicantNo: this.applicant.applicantNo || ''
    })
      .then((rows) => {
        if (Array.isArray(rows) && rows.length) {
          this.detailRows = rows
          return
        }
        this.detailRows = this.buildMockCertLines()
      })
      .catch(() => {
        this.detailRows = this.buildMockCertLines()
      })
  },
  methods: {
    // 라우트 query 값을 화면 상태로 매핑
    bindApplicantFromQuery() {
      const q = this.$route.query || {}
      this.applicant = {
        applicantNo: q.applicantNo || 'A2026-000',
        name: q.name || '홍길동',
        job: q.job || '일반',
        appType: q.appType || '상반기 채용',
        certScore: Number(q.certScore || 0),
        docScore: Number(q.docScore || 0),
        status: q.status || '평가중'
      }
    },
    // 팝업 상세 그리드 컬럼 정의
    initColumns() {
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
    // 직무별 자격증 상세 mock 구성
    buildMockCertLines() {
      const job = this.applicant.job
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
    onDetailGridReady() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      if (!api) return
      api.addEventListener('selectionChanged', this.handleDetailDeleteSelection)
      api.setRowData(this.detailRows)
    },
    handleDetailDeleteSelection() {
      const api = this.$refs.detailGrid && this.$refs.detailGrid.gridApi
      applyGridCheckboxSelectionDelete(api, {
        ...GRID_DELETE_SELECTION_TEMPLATE_OPTS,
        afterDelete: () => {
          const rows = []
          api.forEachNode((n) => {
            if (n.data) rows.push(n.data)
          })
          this.detailRows = rows
        }
      })
    },
    downloadDetailExcel() {
      exportGridRowsToExcel({
        gridRef: this.$refs.detailGrid,
        fileName: 'Template08Popup_detail.xlsx',
        sheetName: 'Detail'
      })
    },
    closePopup() {
      // window.open으로 열린 팝업 페이지 닫기
      window.close()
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
