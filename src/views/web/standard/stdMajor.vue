
<template>
  <div>
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">전공 점수조회</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveGrid">조회</button>     
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="downloadExcel">엑셀다운로드</button>
      </div>
    </div>

    <!-- ② 검색 조건: 기준일(연도 파생)·대학코드·대학명 — v-model은 searchData와 연결 -->
    <div class="flex flex-wrap uiframe_box mb-4">
      <div class="flex flex-wrap w-full">
        <div class="flex flex-wrap w-full lg:w-1/3 lg:pr-4 mb-2 lg:mb-0">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">공고 번호</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.applNo" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
        <div class="flex flex-wrap w-full lg:w-1/3">
          <div class="w-1/3 text-left">
            <label class="uiframe_lbl"><span class="icon_lbl">지원전형</span></label>
          </div>
          <div class="w-2/3">
            <input v-model="searchData.applNm" type="text" class="uiframe_txt w-full" />
          </div>
        </div>
      </div>
    </div>

    <!-- ③ 단일 그리드: grid-ready 후 onAgGridReady에서 첫 조회 -->
    <div class="w-full" style="min-height: 300px; width: 100%;">
      <ag-grid
        ref="mainGrid"
        :data="rowData"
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
 * 전공 점수 조회 화면
 */
import AgGrid from '@/components/grid/AgGrid'
import * as XLSX from 'xlsx'
import { exportGridRowsToExcel } from '@/utils/excel'
import {
  getStdMajorList,
} from '@/api/web/standard/stdMajor'
import { collectGridRowsForSave, applyGridCheckboxSelectionDelete } from '@/utils/gridSavePayload'

export default {
  name: 'stdMajor',
  components: {
    AgGrid
  },
  data() {
    return {
      /** 검색 조건 */
      searchData: {
        applNo: '',
        applNm: ''   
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
      },
         rowData: [
      {
        APPL_NO: '2025001',
        APPL_NM: '25 하반기 신입사원',
        APPL_JOB_CD: 'IT',
        APPL_MAJOR_TYPE_CD: '모집전공',
        SCORE: '10',
        MAJOR_FEILD_CD: '컴퓨터공학',
        REMARK: '테스트 데이터1',
        DEL_YN: 'N',
        WRTE_DT: '2026-05-19',
        WRTE_EMP_NO: 'admin',
        MODI_DT: '2026-05-19',
        MODI_EMP_NO: 'admin'
      }
    ]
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
        { field: 'APPL_NO', headerName: '공고번호', flex: 0.9, editable: true, required: true },
        { field: 'APPL_NM', headerName: '지원전형', flex: 1.4, editable: true,
           cellEditor:'agSelectCellEditor', 
           cellEditorParams: {
            values: ['25 하반기 신입사원', '25 상반기 신입사원', '24 하반기 신입사원', '24 상반기 신입사원']
          }
        },
        { field: 'APPL_JOB_CD', headerName: '직무 구분', flex: 0.9, editable: true,
           cellEditor:'agSelectCellEditor', 
           cellEditorParams: {
            values: ['물류', 'IT']
          }
        }, 
        { field: 'APPL_MAJOR_TYPE_CD', headerName: '전공 구분', flex: 1.4, editable: true ,
           cellEditor:'agSelectCellEditor', 
           cellEditorParams: {
            values: ['모집전공', '모집 외 유사전공']
          }
        }, 
        { field: 'SCORE', headerName: '배점', flex: 0.9, editable: true },        
        { field: 'MAJOR_FEILD_CD', headerName: '전공계열명', flex: 0.9, editable: true },               
        { field: 'REMARK', headerName: '비고', flex: 0.9, editable: true },    
        { field: 'DEL_YN', headerName: '삭제유무', flex: 0.8, editable: true },
        { field: 'WRTE_DT', headerName: '생성일자', flex: 1.1, editable: false },
        { field: 'WRTE_EMP_NO', headerName: '생성자', flex: 1, editable: false },
        { field: 'MODI_DT', headerName: '수정일자', flex: 1.1, editable: false },
        { field: 'MODI_EMP_NO', headerName: '수정자', flex: 1, editable: false }      ]
    },
    /** 그리드 API 준비 완료: 삭제 selection 리스너 등록 후 초기 조회 */
    onAgGridReady(params) {
        console.log('grid ready', params)

        this.gridApi = params.gridApi
        this.columnApi = params.columnApi

        this.retrieveGrid()
    },
    /**
     * 조회
     * 성공 시 setRowData; 실패 시(프록시/WAS 끊김 등) 공통 에러 UI는 request.js, 여기서는 그리드 비움.
     */
    retrieveGrid() {
      // 검색 입력값이 비어도 API 파라미터 키는 유지한다.
      const params = {
        applNo: this.searchData.applNo || '',
        applNm: this.searchData.applNm || ''
      }

      this.gridApi.setRowData(this.rowData)
      //백엔드 개발 시 다시 원복 예정
      // getStdMajorList(params)
      //   .then((list) => {
      //      console.log('then 진입')
      //      //const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          
      //       // 현재는 더미데이터 사용
      //       if (this.gridApi) {
      //         this.gridApi.setRowData(this.rowData)
      //       }


      //     //if (api) api.setRowData(Array.isArray(list) ? list : [])
      //   })
      //   .catch((err) => {
      //     console.error('[StdMajor] 조회 실패', err)
      //     const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
      //     if (api) api.setRowData([])
      //   })
    },

    /** 그리드 행을 xlsx로 내보내기 */
    downloadExcel() {
      // 현재 그리드 데이터를 그대로 엑셀로 내려받는다.
      exportGridRowsToExcel({
        gridRef: this.$refs.mainGrid,
        fileName: '전공점수조회.xlsx',
        sheetName: 'stdMajor'
      })
    },

  }
}
</script>
