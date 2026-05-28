<template>
  <div>
    <!-- 폼샘플 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">Form</h2>
      </div>
      <!-- 버튼 -->
      <div class="w-full lg:w-1/2 text-right mt-2 lg:mt-0">
        <button type="button" class="uiframe_btn btn_pg_clr1">Button</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" disabled>Button</button>
        <button type="button" class="uiframe_btn btn_pg_clr2">Cancel</button>
        <button type="button" class="uiframe_btn btn_pg_clr1 hidden" disabled>Cancel</button>
      </div>
    </div>
    <!-- 폼샘플 바디 -->
    <!-- 아이디, 비밀번호 영역 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line flex flex-wrap">
        <div class="w-full lg:w-1/2 text-left">
          <h3 class="uiframe_tlt_pnl">Section Title</h3>
        </div>
        <div class="w-full lg:w-1/2 text-right">
          <button type="button" class="uiframe_btn btn_con_clr1">Button</button>
          <button
            type="button"
            class="uiframe_btn btn_con_clr1 hidden lg:inline-block"
            disabled
          >Button</button>
          <button type="button" class="uiframe_btn btn_con_clr2 hidden lg:inline-block">Button</button>
          <button type="button" class="uiframe_btn btn_con_clr2 hidden" disabled>Button</button>
        </div>
      </div>
      <div class="w-full pt-4 text-left text-lg font-medium">{{ $t('form.label.explanation') }}</div>
      <div class="flex flex-wrap">
        <!-- 아이디 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.id') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="formExample.section1.id">
            </div>
          </div>
        </div>
        <!-- 비밀번호 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.passowrd') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="password"
                class="uiframe_txt w-full"
                v-model="formExample.section1.password"
              >
            </div>
          </div>
        </div>
        <!-- 필수값 입력 : 아이디 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl uiframe_lbl_red">
                <span class="icon_lbl">{{ $t('common.label.id') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="formExample.section1.id2">
            </div>
          </div>
        </div>
        <!-- 필수값 입력 : 비밀번호 -->
        <div class="w-full lg:w-1/2 mt-4">
          <div class="flex flex-wrap">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl uiframe_lbl_red">
                <span class="icon_lbl">{{ $t('common.label.passowrd') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="password"
                class="uiframe_txt w-full"
                v-model="formExample.section1.password2"
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- input + button 정렬 -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line flex flex-wrap">
        <div class="w-full lg:w-1/2 text-left">
          <h3 class="uiframe_tlt_pn1">Section Title</h3>
        </div>
      </div>
      <div class="w-full pt-4 text-left text-base font-medium">{{ $t('form.label.explanation2')}}</div>
      <div class="flex flex-wrap">
        <div class="w-full mt-4 flex flex-wrap">
          <!-- label 기준 button정렬 -->
          <div class="w-full mb-4 lg:flex lg:flex-wrap">
            <div class="w-full lg:w-1/2 mr-4 flex flex-wrap">
              <div class="w-full lg:w-32 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">{{ $t('common.label.text') }}</span>
                </label>
              </div>
              <div class="w-full lg:w-2/3 flex flex-wrap">
                <div class="w-full lg:w-3/5">
                  <input type="text" class="uiframe_txt w-full">
                </div>
                <div class="w-full lg:w-1/5 text-right lg:text-left mt-4 lg:mt-0 btn_vrtcl_align">
                  <button type="button" class="uiframe_btn btn_con_clr1">Button</button>
                </div>
              </div>
            </div>
            <div class="w-full lg:w-1/2 flex flex-wrap">
              <div class="w-full lg:w-32 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">{{ $t('common.label.text') }}</span>
                </label>
              </div>
              <div class="w-full lg:w-2/3 flex flex-wrap">
                <div class="w-full lg:w-3/5">
                  <input type="text" class="uiframe_txt w-full">
                </div>
                <div class="w-full lg:w-1/5 text-right lg:text-left mt-4 lg:mt-0 btn_vrtcl_align">
                  <button type="button" class="uiframe_btn btn_con_clr1">Button</button>
                </div>
              </div>
            </div>
          </div>
          <!-- button 기준 정렬 -->
          <div class="w-full lg:flex lg:flex-wrap">
            <div class="w-full lg:w-1/2 mr-4 flex flex-wrap">
              <div class="w-full lg:w-1/6 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">{{ $t('common.label.text') }}</span>
                </label>
              </div>
              <div class="w-full lg:w-4/5 xl:w-5/6 flex flex-wrap">
                <div class="w-full lg:w-3/4">
                  <input type="text" class="uiframe_txt w-full">
                </div>
                <div class="w-full lg:w-1/4 text-right mt-4 lg:mt-0 btn_vrtcl_align">
                  <button type="button" class="uiframe_btn btn_con_clr1">Button</button>
                </div>
              </div>
            </div>
            <div class="w-full lg:w-1/2 flex flex-wrap">
              <div class="w-full lg:w-1/6 text-left">
                <label class="uiframe_lbl">
                  <span class="icon_lbl">{{ $t('common.label.text') }}</span>
                </label>
              </div>
              <div class="w-full lg:w-4/5 xl:w-5/6 flex flex-wrap">
                <div class="w-full lg:w-3/4">
                  <input type="text" class="uiframe_txt w-full">
                </div>
                <div class="w-full lg:w-1/4 text-right mt-4 lg:mt-0 btn_vrtcl_align">
                  <button type="button" class="uiframe_btn btn_con_clr1">Button</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- select, input text -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line flex flex-wrap">
        <div class="w-full lg:w-1/2 text-left">
          <h3 class="uiframe_tlt_pnl">Section Title</h3>
        </div>
        <div class="w-full lg:w-1/2 text-right">
          <button type="button" class="uiframe_btn btn_con_clr1">Search</button>
          <button type="button" class="uiframe_btn btn_con_clr1 hidden" disabled>Search</button>
        </div>
      </div>
      <div class="w-full pt-4 text-left text-base font-medium">{{ $t('form.label.explanation3')}}</div>
      <!-- select, input text 1 활성화-->
      <div class="flex flex-wrap">
        <!-- select -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap lg:mr-4">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t ('common.label.category') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <select class="uiframe_cbo w-full">
                <option
                  v-for="select in selectList1"
                  :key="`select_${select.id}`"
                  :value="select.value"
                >{{ select.value }}</option>
              </select>
            </div>
          </div>
        </div>
        <!-- input text -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap lg:mr-4">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{$t('common.label.title')}}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="formExample.section2.title">
            </div>
          </div>
        </div>
        <!-- input text -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap lg:mr-4">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.keyword') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input type="text" class="uiframe_txt w-full" v-model="formExample.section2.keyword">
            </div>
          </div>
        </div>
      </div>
      <!-- select, input text 2 비활성화-->
      <div class="flex flex-wrap">
        <!-- select -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap lg:mr-4">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t ('common.label.category') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <select class="uiframe_cbo w-full" disabled>
                <option
                  v-for="select in selectList2"
                  :key="`select_${select.id}`"
                  :value="select.value"
                >{{ select.value }}</option>
              </select>
            </div>
          </div>
        </div>
        <!-- input text -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap lg:mr-4">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{$t('common.label.title')}}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="text"
                class="uiframe_txt w-full"
                disabled
                v-model="formExample.section2.titleDisabled"
              >
            </div>
          </div>
        </div>
        <!-- input text -->
        <div class="w-full lg:w-1/3 mt-4">
          <div class="flex flex-wrap lg:mr-4">
            <div class="w-full lg:w-32 text-left">
              <label class="uiframe_lbl">
                <span class="icon_lbl">{{ $t('common.label.keyword') }}</span>
              </label>
            </div>
            <div class="w-full lg:w-64">
              <input
                type="text"
                class="uiframe_txt w-full"
                v-model="formExample.section2.keywordDisabled"
                disabled
              >
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- radio, checkbox, input text, date-picker, select, textarea -->
    <div class="uiframe_box">
      <!-- 타이틀 -->
      <div class="uiframe_tlt_pnl_line flex flex-wrap">
        <div class="w-full lg:w-1/2 text-left">
          <h3 class="uiframe_tlt_pnl">Section Title</h3>
        </div>
        <div class="w-full lg:w-1/2 text-right">
          <button type="button" class="uiframe_btn btn_con_clr1">Search</button>
          <button type="button" class="uiframe_btn btn_con_clr1 hidden" disabled>Search</button>
        </div>
      </div>
      <div class="w-full pt-4 text-left text-base font-medium">{{ $t('form.label.explanation4')}}</div>
      <!-- checkbox 영역 라지사이즈 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t ('common.label.category') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-5/6 flex flex-wrap">
          <label class="uiframe_lbl_chk inline-flex disabled">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer"
              v-model="formExample.section3.cateCheck1"
              disabled
            >
            {{ $t ('common.label.disabled1') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer"
              v-model="formExample.section3.cateCheck2"
            >
            {{ $t ('common.label.category2') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer"
              v-model="formExample.section3.cateCheck3"
            >
            {{ $t ('common.label.category3') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer"
              v-model="formExample.section3.cateCheck4"
            >
            {{ $t ('common.label.category4') }}
          </label>
        </div>
      </div>
      <!-- checkbox 영역 스몰사이즈 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t ('common.label.category') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-5/6 flex flex-wrap">
          <label class="uiframe_lbl_chk inline-flex disabled">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer form_small"
              v-model="formExample.section3.cateCheck5"
              disabled
            >
            {{ $t ('common.label.disabled1') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer form_small"
              v-model="formExample.section3.cateCheck6"
            >
            {{ $t ('common.label.category2') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer form_small"
              v-model="formExample.section3.cateCheck7"
            >
            {{ $t ('common.label.category3') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="checkbox"
              class="uiframe_chk relative cursor-pointer form_small"
              v-model="formExample.section3.cateCheck8"
            >
            {{ $t ('common.label.category4') }}
          </label>
        </div>
      </div>
      <!-- radio 영역 스몰사이즈 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.customize1') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-5/6 flex flex-wrap">
          <label class="uiframe_lbl_chk inline-flex disabled">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer form_small"
              value="A"
              v-model="formExample.section3.radio1"
              disabled
            >
            {{ $t ('common.label.disabled1') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer form_small"
              value="B"
              v-model="formExample.section3.radio1"
            >
            {{ $t('common.label.customize1-2') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer form_small"
              value="C"
              v-model="formExample.section3.radio1"
            >
            {{ $t('common.label.customize1-3') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer form_small"
              value="D"
              v-model="formExample.section3.radio1"
            >
            {{ $t('common.label.customize1-4') }}
          </label>
        </div>
      </div>
      <!-- radio 영역 라지사이즈 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.customize2') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-5/6 flex flex-wrap">
          <label class="uiframe_lbl_chk inline-flex disabled">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer"
              value="A"
              v-model="formExample.section3.radio2"
              disabled
            >
            {{ $t ('common.label.disabled1') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer"
              value="B"
              v-model="formExample.section3.radio2"
            >
            {{ $t('common.label.customize1-2') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer"
              value="C"
              v-model="formExample.section3.radio2"
            >
            {{ $t('common.label.customize1-3') }}
          </label>
          <label class="uiframe_lbl_chk inline-flex">
            <input
              type="radio"
              class="uiframe_rdo relative cursor-pointer"
              value="D"
              v-model="formExample.section3.radio2"
            >
            {{ $t('common.label.customize1-4') }}
          </label>
        </div>
      </div>
      <!-- 메세지 영역 1 활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.messege1') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-64">
          <input type="text" class="uiframe_txt w-full" v-model="formExample.section3.message1">
        </div>
      </div>
      <!-- 메세지 영역 2 비활성활 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.messege2') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-64">
          <input
            type="text"
            class="uiframe_txt w-full"
            v-model="formExample.section3.message2"
            disabled
          >
        </div>
      </div>
      <!-- 파일추가 영역 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.add-file') }}</span>
          </label>
        </div>
        <div class="flex flex-wrap w-full lg:w-2/3 file_box">
          <div class="w-full lg:w-64">
            <input v-model="fileUploadName" class="w-full uiframe_txt" disabled>
          </div>
          <div class="flex w-full lg:w-2/5">
            <div class="w-full lg:w-auto text-right lg:text-left mt-4 lg:mt-0 vrtcl_align">
              <label class="uiframe_btn btn_con_clr1 file_btn inline-block text-center">
                <input
                  ref="fileUpload"
                  @change="uploadFileName"
                  type="file"
                  value
                  class="absolute w-px h-px p-0 -m-px overflow-hidden"
                >
                {{ $t('common.button.selection')}}
              </label>
            </div>
            <div class="w-fulllg:w-32 text-right mt-4 lg:mt-0 vrtcl_align">
              <button
                type="button"
                class="uiframe_btn btn_pg_clr2"
                @click="upload"
              >{{ $t('common.button.fileUpload')}}</button>
            </div>
          </div>
        </div>
      </div>
      <!-- date-picker 영역1 활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.start-date')}}</span>
          </label>
        </div>
        <div class="w-full lg:w-64">
          <el-date-picker
            v-model="formExample.section3.dateValue3"
            type="date"
            placeholder="Pick a day"
          ></el-date-picker>
        </div>
      </div>
      <!-- date-picker 영역2 활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.start-end-date')}}</span>
          </label>
        </div>
        <div class="w-full lg:w-1/3">
          <el-date-picker
            v-model="formExample.section3.dateValue1"
            type="daterange"
            range-separator="-"
            start-placeholder="Start date"
            end-placeholder="End date"
            class="uiframe_dtp w-full rounded-none"
          ></el-date-picker>
        </div>
      </div>
      <!-- date-picker 영역2 비활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t('common.label.start-end-date')}}</span>
          </label>
        </div>
        <div class="w-full lg:w-1/3">
          <el-date-picker
            v-model="formExample.section3.dateValue2"
            type="daterange"
            range-separator="-"
            start-placeholder="Start date"
            end-placeholder="End date"
            class="uiframe_dtp w-full rounded-none"
            disabled
          ></el-date-picker>
        </div>
      </div>
      <!-- 선택 영역 1 활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t ('common.label.category1') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-64">
          <select class="uiframe_cbo w-full">
            <option
              v-for="select in selectList3"
              :key="`select_${select.id}`"
              :value="select.value"
            >{{ select.value }}</option>
          </select>
        </div>
      </div>
      <!-- 선택 영역 2 비활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{ $t ('common.label.category1') }}</span>
          </label>
        </div>
        <div class="w-full lg:w-64">
          <select class="uiframe_cbo w-full" disabled>
            <option
              v-for="select in selectList4"
              :key="`select_${select.id}`"
              :value="select.value"
            >{{ select.value }}</option>
          </select>
        </div>
      </div>
      <!-- textarea 영역 1 활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{$t('common.label.remark')}}</span>
          </label>
        </div>
        <div class="w-full lg:w-1/3">
          <textarea
            rows="4"
            cols="30"
            class="uiframe_txtarea w-full"
            placeholder="텍스트를 입력해주세요."
            title="텍스트를 입력해주세요."
            v-model="formExample.section3.remarks1"
          ></textarea>
        </div>
      </div>
      <!-- textarea 영역 2 비활성화 -->
      <div class="flex flex-wrap mt-4">
        <div class="w-full lg:w-32 text-left">
          <label class="uiframe_lbl">
            <span class="icon_lbl">{{$t('common.label.remark')}}</span>
          </label>
        </div>
        <div class="w-full lg:w-1/3">
          <textarea
            rows="4"
            cols="30"
            class="uiframe_txtarea w-full"
            placeholder="텍스트를 입력해주세요."
            title="텍스트를 입력해주세요."
            v-model="formExample.section3.remarks2"
            disabled
          ></textarea>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Message from '@/utils/message'

export default {
  name: 'Form',
  data() {
    return {
      pickerOptions2: {
        shortcuts: [
          {
            text: 'Last week',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: 'Last month',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
              picker.$emit('pick', [start, end])
            }
          },
          {
            text: 'Last 3 months',
            onClick(picker) {
              const end = new Date()
              const start = new Date()
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
              picker.$emit('pick', [start, end])
            }
          }
        ]
      },
      selectList1: [
        { id: '1', value: '카테고리A' },
        { id: '2', value: '카테고리B' }
      ],
      selectList2: [
        { id: '1', value: '카테고리A' },
        { id: '2', value: '카테고리B' }
      ],
      selectList3: [
        { id: '1', value: '카테고리1-A' },
        { id: '2', value: '카테고리1-B' }
      ],
      selectList4: [
        { id: '1', value: '카테고리1-A' },
        { id: '2', value: '카테고리1-B' }
      ],
      formExample: {
        section1: {
          id: '',
          password: '',
          id2: '',
          password2: ''
        },
        section2: {
          title: '',
          keyword: '',
          titleDisabled: '',
          keywordDisabled: ''
        },
        section3: {
          cateCheck1: false,
          cateCheck2: false,
          cateCheck3: false,
          cateCheck4: true,
          cateCheck5: false,
          cateCheck6: false,
          cateCheck7: false,
          cateCheck8: true,
          radio1: 'C',
          radio2: 'D',
          message1: '',
          message2: '',
          date1: '',
          dateValue1: '',
          dateValue2: '',
          dateValue3: '',
          remarks1: '',
          remarks2: ''
        }
      },
      flags: {
        inited: false
      },
      fileUploadName: '' // 파일추가 후 이름이 보여지는 input value
    }
  },
  watch: {
    selectList1(newVal) {
      console.log('newVal', newVal)
    }
  },
  methods: {
    onSubmit() {
      this.flags.inited = true
      return 'a'
    },
    uploadFileName() {
      // 파일을 추가하여 input에 파일명을 넣어준다
      let seletedFile = this.$refs.fileUpload.files[0]
      this.fileUploadName = seletedFile.name
    },
    upload() {
      let seletedFile = this.$refs.fileUpload.files[0]
      if (!seletedFile) {
        console.log('seletedFile >>>>', seletedFile)
        this.$refs.fileUpload.value = null
        Message.warn(this.$t('common.msg.no-file-select'))
        return
      }

      let fileExt = _.last(seletedFile.name.split('.'))

      // 파일로 추가를 위한 엑셀 타입 업로드 파일 타입을 체크한다.
      if (['csv', 'xls', 'xlsx'].indexOf(fileExt) === -1) {
        Message.warn(this.$t('common.msg.excel-upload-only'))
      }
    }
  }
}
</script>

<style>
</style>
