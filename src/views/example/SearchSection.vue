<template>
  <div>
    <!-- 조회영역 샘플 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">Search Section</h2>
      </div>
    </div>

    <!-- 조회영역 샘플 바디 -->
    <!-- 1. 조회 4칸 -->
    <!-- 조회 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full mt-4 lg:mt-0 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="search">
          <i class="mr-1 el-icon-search"></i>조회
        </button>
      </div>
    </div>
    <!-- 조회 조건 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_linep">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl">조회조건 4칸</h3>
        </div>
      </div>
      <!-- 조건 영역 -->
      <div class="flex flex-wrap">
        <!-- 조건1 -->
        <div class="w-full lg:w-1/4 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건1</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="search1.condition1">
            </div>
          </div>
        </div>
        <!-- 조건2 -->
        <div class="w-full lg:w-1/4 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건2</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="search1.condition2">
            </div>
          </div>
        </div>
        <!-- 조건3 -->
        <div class="w-full lg:w-1/4 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건3</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="search1.condition3">
            </div>
          </div>
        </div>
        <!-- 조건4 -->
        <div class="w-full lg:w-1/4 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건4</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <select class="uiframe_cbo w-full" v-model="search1.condition4">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2. 조회 3칸 -->
    <!-- 조회 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full mt-4 lg:mt-0 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="search">
          <i class="mr-1 el-icon-search"></i>조회
        </button>
      </div>
    </div>
    <!-- 조회 조건 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_linep">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl">조회조건 3칸</h3>
        </div>
      </div>
      <!-- 조건 영역 -->
      <div class="flex flex-wrap">
        <!-- 조건1 -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건1</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="search2.condition1">
            </div>
          </div>
        </div>
        <!-- 조건2 -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건2</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="search2.condition2">
            </div>
          </div>
        </div>
        <!-- 조건3 -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건3</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <select class="uiframe_cbo w-full" v-model="search2.condition3">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3. 조회 2칸 -->
    <!-- 조회 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full mt-4 lg:mt-0 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="search">
          <i class="mr-1 el-icon-search"></i>조회
        </button>
      </div>
    </div>
    <!-- 조회 조건 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_linep">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl">조회조건 2칸</h3>
        </div>
      </div>
      <!-- 조건 영역 -->
      <div class="flex flex-wrap">
        <!-- 조건1 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건1</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="search3.condition1">
            </div>
          </div>
        </div>
        <!-- 조건2 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건2</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <select class="uiframe_cbo w-full" v-model="search3.condition2">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 4. 기간 조회 -->
    <!-- 조회 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full mt-4 lg:mt-0 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="search">
          <i class="mr-1 el-icon-search"></i>조회
        </button>
      </div>
    </div>
    <!-- 조회 조건 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_linep">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl">기간 조회</h3>
        </div>
      </div>
      <!-- 조건 영역 -->
      <div class="flex flex-wrap">
        <!-- 조건10 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건1</span>
              </label>
            </div>
            <div class="w-full lg:w-1/2">
              <el-date-picker
                v-model="search4.condition1"
                type="daterange"
                range-separator="-"
                start-placeholder="Start date"
                end-placeholder="End date"
                class="uiframe_dtp w-full rounded-none">
              </el-date-picker>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 5. select, input 조회 -->
    <!-- 조회 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full mt-4 lg:mt-0 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="search">
          <i class="mr-1 el-icon-search"></i>조회
        </button>
      </div>
    </div>
    <!-- 조회 조건 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_linep">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl">조회조건 1칸</h3>
        </div>
      </div>
      <!-- 조건 영역 -->
      <div class="flex flex-wrap">
        <!-- 조건1 -->
        <div class="w-full lg:w-4/5 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건1</span>
              </label>
            </div>
            <div class="w-full lg:w-48 lg:mr-4">
              <select class="uiframe_cbo w-full" v-model="search5.condition1">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
            <div class="w-full lg:w-64 mt-4 lg:mt-0">
              <input type="text" class="uiframe_txt w-full" v-model="search5.condition2">
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 6. 조회 2줄 -->
    <!-- 조회 버튼 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full mt-4 lg:mt-0 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="search">
          <i class="mr-1 el-icon-search"></i>조회
        </button>
      </div>
    </div>
    <!-- 조회 조건 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_linep">
        <div class="w-full text-left">
          <h3 class="uiframe_tlt_pnl">조회조건 2줄</h3>
        </div>
      </div>
      <!-- 조건 영역 1줄-->
      <div class="flex flex-wrap">
        <!-- 조건1 -->
        <div class="w-full mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">조건1</span>
              </label>
            </div>
            <div class="w-full lg:w-2/3 flex flex-wrap">
              <label class="uiframe_lbl_chk inline-flex">
                <input type="radio" class="uiframe_rdo relative cursor-pointer form_small" value="radio1" v-model="search6.condition1">
                라디오1
              </label>
              <label class="uiframe_lbl_chk inline-flex">
                <input type="radio" class="uiframe_rdo relative cursor-pointer form_small" value="radio2" v-model="search6.condition1">
                라디오2
              </label>
            </div>
          </div>
        </div>
      </div>
      <!-- 조건 영역 2줄 -->
      <div class="flex flex-wrap">
        <!-- 조건2 -->
        <div class="flex flex-wrap w-full lg:w-9/10">
          <div class="w-full lg:w-32 text-left mt-4">
            <label class="uiframe_lbl">
              <span class="icon_lbl">조건2</span>
            </label>
          </div>
          <div class="flex flex-wrap w-full lg:w-5/6">
            <div class="w-full lg:w-64 lg:mt-4 lg:mr-4">
              <select class="uiframe_cbo w-full" v-model="search6.condition2">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
            <div class="w-full lg:w-64 mt-4 lg:mr-4">
              <select class="uiframe_cbo w-full" v-model="search6.condition3">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
            <div class="w-full lg:w-64 mt-4 lg:mr-4">
              <select class="uiframe_cbo w-full" v-model="search6.condition4">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
            <div class="w-full lg:w-64 mt-4 lg:mr-4">
              <select class="uiframe_cbo w-full" v-model="search6.condition5">
                <option value="">선택</option>
                <option value="Y">Y</option>
                <option value="N">N</option>
              </select>
            </div>
            <div class="w-full lg:w-64 mt-4">
              <input type="text" class="uiframe_txt w-full" v-model="search6.condition6">
            </div>
          </div>
        </div>
        <!-- 선택적용 버튼 -->
        <div class="w-full lg:w-1/10 text-right mt-4">
          <button type="button" class="uiframe_btn btn_con_clr1 lg:mt-1">선택적용</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SearchSection',
  data () {
    return {
      search1: {
        condition1: '',
        condition2: '',
        condition3: '',
        condition4: ''
      },
      search2: {
        condition1: '',
        condition2: '',
        condition3: ''
      },
      search3: {
        condition1: '',
        condition2: ''
      },
      search4: {
        condition1: ''
      },
      search5: {
        condition1: '',
        condition2: ''
      },
      search6: {
        condition1: 'radio1',
        condition2: '',
        condition3: '',
        condition4: '',
        condition5: '',
        condition6: ''
      }
    }
  },
  methods: {
    search () {}
  }
}
</script>

<style scoped>

</style>
