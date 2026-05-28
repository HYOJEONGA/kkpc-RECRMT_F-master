<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">VueDataTables</h2>
    </div>
    <!-- 메뉴 설명 -->
    <div class="w-full">
      <div class="text-left bg-grey-lighter">
        <div class="px-2 py-3">
          <i class="el-icon-info"></i> menu.json 값을 가져와 vue-data-tables로 만든 복잡한 예제
        </div>
      </div>
    </div>
    <!-- 필터링 조건 툴바 -->
    <div class="uiframe_box mt-2">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line flex flex-wrap">
        <div class="w-full lg:w-1/2 text-left">
          <h3 class="uiframe_tlt_pnl">필터링 조건</h3>
        </div>
      </div>
      <div class="flex flex-wrap">
        <!-- 메뉴명 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">메뉴명</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="text"
                class="uiframe_txt w-full"
                v-model="filters[0].value"
                placeholder="메뉴명을 입력해주세요."
              >
            </div>
          </div>
        </div>
        <!-- 메뉴레벨 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">메뉴레벨</span>
              </label>
            </div>
            <div class="w-full lg:w-1/2 flex flex-wrap">
              <el-checkbox-group v-model="filters[1].value">
                <el-checkbox label="1"></el-checkbox>
                <el-checkbox label="2"></el-checkbox>
                <el-checkbox label="3"></el-checkbox>
              </el-checkbox-group>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 테이블 -->
    <div class="w-full">
      <!-- vue-data-tables -->
      <data-tables
        :data="data"
        :pagination-props="{ pageSizes: [5, 10, 15] }"
        :filters="filters"
        :action-col="actionCol"
        @current-page-change="handleCurrentPageChange"
        @size-change="handleSizeChange"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column
          v-for="title in titles"
          :prop="title.prop"
          :label="title.label"
          :key="title.label"
          sortable="custom"
        ></el-table-column>
      </data-tables>
    </div>
  </div>
</template>

<script>
import Message from '@/utils/message'
import { getMenus } from '@/api/common/menu'
export default {
  name: 'VueDataTablesUpgrade',
  components: {},
  data() {
    return {
      // 테이블에 들어갈 데이터
      data: [],
      // 테이블 컬럼 정의
      titles: [
        {
          prop: 'href',
          label: 'URL주소'
        },
        {
          prop: 'menu_id',
          label: '메뉴 ID'
        },
        {
          prop: 'prnt_menu_id',
          label: '상위 메뉴 ID'
        },
        {
          prop: 'menulevel',
          label: '메뉴 레벨'
        },
        {
          prop: 'title',
          label: '메뉴 명'
        }
      ],
      // 필터링 기능 정의
      filters: [
        {
          prop: 'title',
          value: ''
        },
        {
          prop: 'menulevel',
          value: []
        }
      ],
      filteredData: [],
      // 컬럼에 특정 이벤트를 발생시키기 위한 버튼 정의
      actionCol: {
        label: '이벤트',
        props: {
          align: 'center'
        },
        buttons: [
          {
            props: {
              type: 'primary' // 버튼 스타일
            },
            handler: row => {
              // 버튼 기능 정의
              Message.success('수정되었습니다.')
            },
            label: '편집' // 버튼 라벨
          },
          {
            props: {
              type: 'primary'
            },
            handler: row => {
              Message.success('삭제되었습니다.')
              // this.data.splice(this.data.indexOf(row), 1)
            },
            label: '삭제'
          }
        ]
      }
    }
  },
  created() {},
  mounted() {
    // 테이블에 표시할 데이터를 가져온다.
    getMenus().then(res => {
      this.data = res
    }).catch(() => {})
  },
  computed: {},
  methods: {
    // 페이지 이동시
    handleCurrentPageChange(page) {
      Message.success('페이지를 이동하였습니다.')
    },
    // 페이지 사이즈 변경시
    handleSizeChange(size) {
      Message.success('페이지 사이즈를 변경했습니다.')
    },
    // 체크박스 선택시
    handleSelectionChange(val) {
      Message.success('체크박스를 선택했습니다.')
    }
  }
}
</script>

<style lang="less" scoped>
</style>
