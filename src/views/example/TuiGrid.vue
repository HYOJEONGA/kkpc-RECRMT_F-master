<template>
  <div class="flex flex-wrap">
    <!-- 메뉴 헤더 영역 -->
    <div class="w-full text-left mb-4">
      <h2 class="uiframe_tlt_page">TUI Grid</h2>
    </div>
    <!-- 메뉴 설명 -->
    <div class="w-full">
      <div class="text-left bg-grey-lighter">
        <div class="px-2 py-3">
          <i class="el-icon-info"></i> menu.json 값을 가져와 셋팅 적용 하는 예제
        </div>
      </div>
    </div>
    <!-- 조회 영역 -->
    <div class="w-full text-right mt-2 pr-3">
      <button type="button" class="btn_srch1" @click="retrieveMenuList">조회</button>
    </div>
    <div class="w-full flex flex-wrap">
      <div class="bbs_search w-1/3 text-left">
        <select
          class="uiframe_cbo align-middle lg:uiframe_cbo_lg"
          title="페이지 당 열 개수"
          v-model="retrieveData.itemsPerPage"
          v-show="isPaging"
          @change="changeItemsPerPage"
        >
          <option v-for="cnt in itemPerPageList" :key="`cnt_${cnt}`" :value="cnt">{{ cnt }}</option>
        </select>
      </div>
      <!-- 버튼 영역 -->
      <div class="w-2/3 text-right mt-2 pr-3">
        <button type="button" class="ml-1 btn_pg_clr2" :disabled="!flags.inited" @click="addRow">
          <i class="el-icon-plus mr-1 text-sm"></i>추가
        </button>
        <button
          type="button"
          class="ml-1 btn_con_clr1"
          :disabled="!flags.inited"
          @click="deleteRow"
        >
          <i class="el-icon-minus mr-1 text-sm"></i>삭제
        </button>
        <button type="button" class="ml-1 btn_con_clr2" :disabled="!flags.inited" @click="save">
          <i class="el-icon-check mr-1 text-sm"></i>저장
        </button>
      </div>
    </div>
    <!-- tuiGrid -->
    <div class="mt-2 w-full">
      <grid
        ref="tuiGrid"
        :rowData="rows"
        :columnData="columns"
        :options="options"
        @click="cellClick"
      ></grid>
    </div>
    <!-- 그리드 하단 Paging -->
    <div class="tui_pagination_box">
      <div ref="pagination" class="tui-pagination w-full mt-2"></div>
    </div>
    <!-- 팝업영역: slot_content 팝업 -->
    <content-popup
      :visible="popup.slot_contents"
      @close="closePopup"
      kind="slot_contents"
      :title="popup.slotForm.popupTitle"
      yesBtn="추가"
      noBtn="취소"
      :widths="popup.contentPopupWidths"
      :heights="popup.contentPopupHeights"
    >
      <!-- URL 주소 -->
      <div class="w-full mt-4">
        <div class="flex flex-wrap">
          <div class="w-full lg:w-1/3 xl:w-1/3 text-left">
            <label class="uiframe_lbl">
              <span class="title_icon">URL 주소</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3 xl:w-2/3 text-left">
            <input
              type="text"
              v-model="popup.slotForm.inputData.href"
              class="uiframe_txt w-full"
              :class="{'border_red': !popup.slotValidation.isHrefCheck && popup.slotPopupInited}"
            >
          </div>
        </div>
      </div>
      <!-- 메뉴 ID -->
      <div class="w-full mt-4">
        <div class="flex flex-wrap">
          <div class="w-full lg:w-1/3 xl:w-1/3 text-left">
            <label class="uiframe_lbl">
              <span class="title_icon">메뉴 ID</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3 xl:w-2/3 text-left">
            <input
              type="text"
              v-model="popup.slotForm.inputData.menu_id"
              class="uiframe_txt w-full"
              :class="{'border_red': !popup.slotValidation.isMenuIdCheck && popup.slotPopupInited}"
            >
          </div>
        </div>
      </div>
      <!-- 상위 메뉴 ID -->
      <div class="w-full mt-4">
        <div class="flex flex-wrap">
          <div class="w-full lg:w-1/3 xl:w-1/3 text-left">
            <label class="uiframe_lbl">
              <span class="title_icon">상위 메뉴 ID</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3 xl:w-2/3 text-left">
            <input
              type="text"
              v-model="popup.slotForm.inputData.prnt_menu_id"
              class="uiframe_txt w-full"
              :class="{'border_red': !popup.slotValidation.isPrntMenuIdCheck && popup.slotPopupInited}"
            >
          </div>
        </div>
      </div>
      <!-- 메뉴 레벨 -->
      <div class="w-full mt-4">
        <div class="flex flex-wrap">
          <div class="w-full lg:w-1/3 xl:w-1/3 text-left">
            <label class="uiframe_lbl">
              <span class="title_icon">메뉴 레벨</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3 xl:w-2/3 text-left">
            <input
              type="text"
              v-model="popup.slotForm.inputData.menulevel"
              class="uiframe_txt w-full"
              :class="{'border_red': !popup.slotValidation.isMenuLevelCheck && popup.slotPopupInited}"
            >
          </div>
        </div>
      </div>
      <!-- 메뉴 명 -->
      <div class="w-full mt-4">
        <div class="flex flex-wrap">
          <div class="w-full lg:w-1/3 xl:w-1/3 text-left">
            <label class="uiframe_lbl">
              <span class="title_icon">메뉴 명</span>
            </label>
          </div>
          <div class="w-full lg:w-2/3 xl:w-2/3 text-left">
            <input
              type="text"
              v-model="popup.slotForm.inputData.title"
              class="uiframe_txt w-full"
              :class="{'border_red': !popup.slotValidation.isTitleCheck && popup.slotPopupInited}"
            >
          </div>
        </div>
      </div>
    </content-popup>
  </div>
</template>

<script>
// tuigrid를 쓰기위해 필요한 import
import Grid from '@/components/grid/TuiGrid'
import { getMenusPerPage, getMenusCount, setMenus } from '@/api/common/menu'
import { ContentPopup } from '@/components/popupSet'
import Message from '@/utils/message'
// tui-pagination
import Pagination from 'tui-pagination'
import 'tui-pagination/dist/tui-pagination.css'

export default {
  name: 'TuiGrid',
  components: {
    Grid,
    ContentPopup
  },
  data() {
    return {
      paginationInstance: null,
      itemPerPageList: [5, 10, 15, 30, 50, 100], // 페이지 셀렉트박스
      totalItems: 0, // 총 게시물 수
      isPaging: false, // 페이지 표시 여부
      // 사용자 조회시 넘어가는 파라미터 (조회조건)
      retrieveData: {
        href: '',
        menu_id: '',
        prnt_menu_id: '',
        menulevel: '',
        title: '',
        itemsPerPage: 10,
        currentPage: 1 // 현재 페이지
      },
      // 그리드 기본 데이터
      rows: [],
      // 그리드 컬럼 데이터
      columns: [],
      // 그리드 만드는데 필요한 옵션값을 담아둔다.
      options: {
        rowHeaders: ['checkbox'],
        header: { height: 30 }, // 헤더 높이
        scrollY: true,
        rowHeight: 30, // 각행의 높이
        minRowHeight: 30, // 각행의 최소 높이
        bodyHeight: 'auto' // 그리드 높이
      },
      // 버튼 disabled를 위한 변수
      flags: {
        inited: false
      },
      // 팝업을 위한 변수
      popup: {
        slot_contents: false, // 이 값을 true로 주면 slot 팝업이 열린다.
        slotForm: {
          // slot 팝업 내부에서 사용할 form 변수들
          popupTitle: '메뉴 추가',
          inputData: {
            // slot 팝업 내 입력 데이터 변수
            href: '',
            menu_id: '',
            prnt_menu_id: '',
            menulevel: '',
            title: ''
          }
        },
        slotPopupInited: false,
        slotValidation: {
          // slot 팝업 내부에서 사용할 validation 관련 변수들
          // slot 팝업 내부에서 '추가' 버튼을 한번이라도 클릭할시 true로 변경
          isHrefCheck: false, // URL 주소 데이터 체크 완료시 true
          isMenuIdCheck: false, // 메뉴 ID 데이터 체크 완료시 true
          isPrntMenuIdCheck: false, // 상위 메뉴 ID 데이터 체크 완료시 true
          isMenuLevelCheck: false, // 메뉴 레벨 데이터 체크 완료시 true
          isTitleCheck: false // 메뉴명 데이터 체크 완료시 true
        },
        contentPopupWidths: {
          widthM: 'w-full',
          widthLg: 'w-1/2',
          widthXl: 'w-2/5'
        },
        contentPopupHeights: {
          heightLg: 'con_popup_h_40',
          heightXl: 'con_popup_h_40'
        }
      },
      // className 바인딩 후 필요한 tailwindcss 추가
      className: 'text-left',
      // 직접적으로 스타일 추가
      style: 'font-size: 13px;'
    }
  },
  created() {},
  mounted() {
    this.initGrid()
  },
  computed: {},
  methods: {
    // 그리드 헤더를 조회하는 함수
    initGrid() {
      // 그리드 컬럼데이터 세팅
      var newColumns = [
        {
          title: 'URL 주소',
          name: 'href',
          editOptions: {
            type: 'text',
            useViewMode: true
          }
        },
        {
          title: '메뉴 ID',
          name: 'menu_id',
          editOptions: {
            type: 'text',
            useViewMode: true
          }
        },
        {
          title: '상위 메뉴 ID',
          name: 'prnt_menu_id',
          editOptions: {
            type: 'text',
            useViewMode: true
          }
        },
        {
          title: '메뉴 레벨',
          name: 'menulevel',
          editOptions: {
            type: 'select',
            listItems: [
              { text: '1', value: '1' },
              { text: '2', value: '2' },
              { text: '3', value: '3' },
              { text: '4', value: '4' },
              { text: '5', value: '5' }
            ],
            useViewMode: true
          }
        },
        {
          title: '메뉴 명',
          name: 'title',
          editOptions: {
            type: 'text',
            useViewMode: true
          }
        }
      ]
      // 위에서 만든 컬럼데이터를 넣는다.
      this.columns = newColumns
    },
    // 그리드 데이터를 조회하는 함수
    retrieveMenuList() {
      getMenusPerPage(this.retrieveData).then(response => {
        // 그리드에 조회한 데이터를 넣는다.
        this.rows = response
        // 한번이라도 조회시 flag 값 true
        this.flags.inited = true
      }).catch(() => {})
      // 조회를 한번이라도 하면 페이지를 표시한다.
      if (!this.isPaging) {
        this.initPagination()
        this.isPaging = true
      }
    },
    // 그리드 페이지를 조회하는 함수
    initPagination() {
      // 페이징 처리를 진행한다. 데이터 총갯수를 조회한 이후 처리한다.
      getMenusCount().then(response => {
        // 그리드에 조회한 데이터를 넣는다.
        this.totalItems = response
        // 현재 페이지 초기화
        this.retrieveData.currentPage = 1

        this.paginationInstance = new Pagination(this.$refs.pagination, {
          totalItems: this.totalItems, // 총 게시물 수
          itemsPerPage: this.retrieveData.itemsPerPage, // 페이지 당 개수
          visiblePages: 10 // 페이지표시갯수
        })
        this.retrieveMenuList()

        // 페이지처리 버튼 클릭시 이벤트
        this.paginationInstance.on(
          'afterMove',
          function(event) {
            // 대상 페이지 번호
            this.retrieveData.currentPage = event.page
            // 그리드 데이터를 재 조회
            this.retrieveMenuList()
          }.bind(this)
        )
      }).catch(() => {})
    },
    // 그리드에 출력될 item 개수 조정시 실행
    changeItemsPerPage() {
      this.initPagination()
    },
    // 그리드 셀 클릭시 호출되는 함수
    cellClick(cell) {
      // 선택된 행을 데이터셋에 넣어둔다.
      this.selectData = cell
    },
    // row 추가 팝업을 여는 함수
    addRow() {
      // 추가 버튼을 누르면 slot 팝업을 연다.
      this.popup.slot_contents = true
    },
    // row 삭제 함수
    deleteRow() {
      // 체크된 row
      let checkRowData = this.$refs.tuiGrid.invoke('getCheckedRows')
      // 체크된 row 가 없을경우 return
      if (checkRowData.length < 1) return
      let gridSaveData = {
        retrieveData: this.retrieveData,
        deleted: checkRowData
      }
      // 저장 API 호출
      setMenus(gridSaveData)
        .then(response => {
          // 저장 완료후 메시지 처리
          Message.success('삭제가 완료되었습니다.')
          // 재조회
          this.retrieveMenuList()
        })
        .catch(() => {
          // 메시지 처리
          Message.err('삭제 중 에러가 발생하였습니다.')
        })
    },
    // 저장 버튼 클릭 시 수정된 데이터를 저장하는 함수
    save() {
      // 그리드에서 수정된 row만 가져온다.
      let updatedRows = this.$refs.tuiGrid.invoke('getModifiedRows').updatedRows
      // 수정된 row가 없을 경우 return
      if (updatedRows.length < 1) return

      // 저장할 데이터를 파라미터로 보내기 위해 선언
      let gridSaveData = {
        updated: []
      }
      // 수정된 데이터를 가져온다.
      gridSaveData.updated = updatedRows

      // 변경된 데이터를 저장한다.
      setMenus(gridSaveData)
        .then(response => {
          // 저장되면 성공 메세지를 띄운다.
          Message.success('저장이 완료되었습니다.')
          // 저장 완료시 재조회
          this.retrieveMenuList()
        })
        .catch(() => {
          Message.err('저장 중 에러가 발생하였습니다.')
        })
    },
    // 팝업을 닫을때 호출되는 함수
    closePopup(result) {
      if (result.ok) {
        this.addMenu()
      } else {
        _.forEach(
          this.popup.slotForm.inputData,
          function(val, key) {
            // 회사를 제외한 모든 값들 초기화
            if (key !== 'company') {
              this.popup.slotForm.inputData[key] = ''
            } else {
              // 회사 초기값 샘플 초기값 셋팅
              this.popup.slotForm.inputData[key] = 'ABACUS'
            }
          }.bind(this)
        )
        this.popup[result.id] = false
        this.popup.slotPopupInited = false
      }
    },
    // menu 데이터를 추가하는 함수
    addMenu() {
      // 추가 버튼 한번이라도 클릭하면 true로 바꿔줌
      this.popup.slotPopupInited = true
      // 팝업 내 입력 내용 validation 체크
      let validObj = this.popupValidation(this.popup.slotForm.inputData)

      if (validObj.flag) {
        // 저장 틀 만들어줌
        let gridSaveData = {
          created: []
        }
        // 저장 틀에 데이터 셋팅
        gridSaveData.created.push(_.cloneDeep(this.popup.slotForm.inputData))
        // 저장 API 호출
        setMenus(gridSaveData)
          .then(response => {
            // slot 팝업 닫음
            this.popup.slot_contents = false

            // slot 팝업 내 input 영역 초기화
            _.forEach(
              this.popup.slotForm.inputData,
              function(val, key) {
                this.popup.slotForm.inputData[key] = ''
              }.bind(this)
            )
            this.retrieveMenuList()
            this.popup.slotPopupInited = false
          })
          .catch(() => {})
      } else {
        Message.warn('메뉴를 추가할 수 없습니다.')
      }
    },
    // slot 팝업 내 입력부분 유효성 체크
    popupValidation(inputData) {
      var returnObj = {
        flag: true, // returnFlag 의 초기값은 true
        message: ''
      }

      // URL 주소 유효성 검사
      if (!inputData.href) {
        this.popup.slotValidation.isHrefCheck = false
      } else {
        this.popup.slotValidation.isHrefCheck = true
      }

      // 메뉴 ID 필수값 체크
      if (!inputData.menu_id) {
        this.popup.slotValidation.isMenuIdCheck = false
      } else {
        this.popup.slotValidation.isMenuIdCheck = true
      }

      // 상위 메뉴 ID 필수값 체크
      if (!inputData.prnt_menu_id) {
        this.popup.slotValidation.isPrntMenuIdCheck = false
      } else {
        this.popup.slotValidation.isPrntMenuIdCheck = true
      }

      // 메뉴 레벨 필수값 체크
      if (!inputData.menulevel) {
        this.popup.slotValidation.isMenuLevelCheck = false
      } else {
        this.popup.slotValidation.isMenuLevelCheck = true
      }

      // 메뉴명 필수값 체크
      if (!inputData.title) {
        this.popup.slotValidation.isTitleCheck = false
      } else {
        this.popup.slotValidation.isTitleCheck = true
      }

      // slot 팝업 validation Flag 들중 하나라도 false 이면 false를 리턴한다.
      _.forEach(this.popup.slotValidation, function(val, key) {
        if (!val) {
          returnObj.flag = false
        }
      })

      return returnObj
    }
  }
}
</script>

<style lang="less" scoped>
.border_red {
  border-color: #f63440;
}
</style>
