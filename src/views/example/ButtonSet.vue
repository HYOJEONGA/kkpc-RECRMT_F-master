<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">{{ $t('buttonSet.title.button-title') }}</h2>
    </div>
    <!-- 저장, 삭제, 추가 버튼 -->
    <div class="w-full">
      <div class="uiframe_box">
        <p class="text-center xl:text-left xl:px-10">
          <button :data-action-id="'ABA0001#0001'" type="button" class="m-2 btn_con_clr2">
            <i class="el-icon-check mr-1 text-sm"></i>
            {{ $t('common.button.save') }}
          </button>
          <span class="block mb-3 xl:inline-block">button class : .m-2 .btn_con_clr2,</span>
          <span class="block mb-3 xl:inline-block xl:ml-4">i class : .el-icon-check .mr-1 .text-sm</span>
        </p>
        <p class="text-center xl:text-left xl:px-10">
          <button type="button" class="m-2 btn_con_clr1">
            <i class="el-icon-minus mr-1 text-sm"></i>
            {{ $t('common.button.delete') }}
          </button>
          <span class="block mb-3 xl:inline-block">class : .m-2 .btn_con_clr1,</span>
          <span class="block mb-3 xl:inline-block xl:ml-4">i class : .el-icon-minus .mr-1 .text-sm</span>
        </p>
        <p class="text-center xl:text-left xl:px-10">
          <button :data-action-id="'ABA0001#0003'" type="button" class="m-2 btn_pg_clr2">
            <i class="el-icon-plus mr-1 text-sm"></i>
            {{ $t('common.button.add') }}
          </button>
          <span class="block mb-3 xl:inline-block">class : .m-2 .btn_pg_clr2,</span>
          <span class="block mb-3 xl:inline-block xl:ml-4">i class : .el-icon-plus .mr-1 .text-sm</span>
        </p>
      </div>
    </div>
    <!-- DT_Frame_웹표준_디자인가이드_V1.1 -->
    <!-- 버튼 세션 1 -->
    <div class="flex flex-wrap">
      <!-- 버튼 기본설명 -->
      <div class="w-full xl:w-1/2 h-auto">
        <div class="uiframe_box xl:mr-2">
          <h3>{{ $t('buttonSet.subtitle.basic-button')}}</h3>
          <div class="flex flex-wrap w-full py-4">
            <ul class="list-none p-0 flex w-auto m-auto">
              <li class="btn_margin_right">
                <button type="button" class="btn_pg_clr1">{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class>
                <button
                  type="button"
                  class="btn_pg_clr1"
                  disabled
                >{{ $t('buttonSet.title.button-title') }}</button>
              </li>
            </ul>
          </div>
          <div class="w-full leading-loose">
            <i class="el-icon-check mr-2"></i>
            {{ $t('buttonSet.label.messeage1')}}
            <br>
            <i class="el-icon-check mr-2"></i>
            {{ $t ('buttonSet.label.messeage2') }}
          </div>
        </div>
      </div>
      <!-- 페이지 버튼 -->
      <div class="w-full xl:w-1/2 h-auto">
        <div class="uiframe_box xl:ml-2 flex flex-wrap">
          <h3 class="w-full pb-4">{{ $t('buttonSet.subtitle.page-button') }}</h3>
          <div class="w-full lg:w-1/2">
            <h4 class="mt-2 mb-4">{{ $t('buttonSet.label.type1')}}</h4>
            <ul class="list-none p-0 flex flex-wrap">
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{$t('buttonSet.label.activation')}}</p>
                <button type="button" class="btn_pg_clr1">{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                .btn_pg_clr1
                <br>
                {{ $t('buttonSet.label.main-color')}}
              </li>
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.inactive') }}</p>
                <button
                  type="button"
                  class="btn_pg_clr1"
                  disabled
                >{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                {{ $t('buttonSet.label.disabled') }}
                <br>
                {{ $t('buttonSet.label.button-explain')}}
              </li>
            </ul>
          </div>
          <div class="w-full lg:w-1/2">
            <h4 class="mt-2 mb-4">{{ $t('buttonSet.label.type2')}}</h4>
            <ul class="list-none p-0 flex flex-wrap">
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{$t('buttonSet.label.activation')}}</p>
                <button type="button" class="btn_pg_clr2">{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                .btn_pg_clr2
                <br>
                {{ $t('buttonSet.label.main-color2')}}
              </li>
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.inactive') }}</p>
                <button
                  type="button"
                  class="btn_pg_clr2"
                  disabled
                >{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                {{ $t('buttonSet.label.disabled') }}
                <br>
                {{ $t('buttonSet.label.button-explain')}}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- 버튼 세션 2 -->
    <div class="flex flex-wrap">
      <!-- Section 버튼 -->
      <div class="w-full xl:w-1/2 h-auto">
        <div class="uiframe_box xl:mr-2 flex flex-wrap">
          <h3 class="w-full pb-4">{{ $t('buttonSet.subtitle.selection-button')}}</h3>
          <div class="w-full lg:w-1/2">
            <h4 class="mt-2 mb-4">{{ $t('buttonSet.label.type1')}}</h4>
            <ul class="list-none p-0 flex flex-wrap">
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.activation')}}</p>
                <button type="button" class="btn_con_clr1">{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                .btn_con_clr1
                <br>
                {{ $t('buttonSet.label.main-color2')}}
              </li>
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.inactive') }}</p>
                <button
                  type="button"
                  class="btn_con_clr1"
                  disabled
                >{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                {{ $t('buttonSet.label.disabled') }}
                <br>
                {{ $t('buttonSet.label.button-explain')}}
              </li>
            </ul>
          </div>
          <div class="w-full lg:w-1/2">
            <h4 class="mt-2 mb-4">{{ $t('buttonSet.label.type2')}}</h4>
            <ul class="list-none p-0 flex flex-wrap">
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.activation')}}</p>
                <button type="button" class="btn_con_clr2">{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                .btn_con_clr2
                <br>
                {{ $t('buttonSet.label.main-color3')}}
              </li>
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.inactive') }}</p>
                <button
                  type="button"
                  class="btn_con_clr2"
                  disabled
                >{{ $t('buttonSet.title.button-title') }}</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                {{ $t('buttonSet.label.disabled') }}
                <br>
                {{ $t('buttonSet.label.button-explain')}}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <!-- 검색 버튼 -->
      <div class="w-full xl:w-1/2 h-auto">
        <div class="uiframe_box xl:ml-2 flex flex-wrap">
          <h3 class="w-full pb-4">{{ $t('buttonSet.subtitle.search-button') }}</h3>
          <div class="w-full">
            <h4 class="mt-2 mb-4">{{ $t('buttonSet.label.type1')}}</h4>
            <ul class="list-none p-0 flex flex-wrap">
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.activation') }}</p>
                <button type="button" class="btn_srch1">Search</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                .btn_srch1
                <br>
                {{ $t('buttonSet.label.main-color4')}}
              </li>
              <li class="h-16 w-full lg:w-2/5">
                <p class="pb-2">{{ $t('buttonSet.label.inactive') }}</p>
                <button type="button" class="btn_srch1" disabled>Search</button>
              </li>
              <li class="h-16 w-full lg:w-3/5 text-center lg:text-left leading-normal">
                {{ $t('buttonSet.label.disabled') }}
                <br>
                {{ $t('buttonSet.label.button-explain')}}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- 1.__그린_모바일__디자인_가이드라인 -->
    <!-- 버튼 세션 3 -->
    <div class="flex flex-wrap">
      <!-- 큰 버튼 -->
      <div class="w-full xl:w-1/2 h-auto">
        <div class="uiframe_box xl:mr-2">
          <p class="text-center xl:text-left xl:px-10">
            <button type="button" class="m-2 btn_big_01">{{ $t('buttonSet.subtitle.watch-list') }}</button>
            <span class="block mb-3 xl:inline-block">class : .m-2 .btn_big_01</span>
          </p>
          <p class="text-center xl:text-left xl:px-10">
            <button type="button" class="m-2 btn_big_02">{{ $t('buttonSet.label.watch-chart') }}</button>
            <span class="block mb-3 xl:inline-block">class : .m-2 .btn_big_02</span>
          </p>
          <p class="text-left p-2 mt-3">
            <span class="font-bold block pb-1">{{ $t('common.label.public') }}</span>
            <span class="word_keep">{{ $t('buttonSet.label.button-explain2')}}</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.btn_big_01</span>
            <span class="word_keep">{{ $t('buttonSet.label.button-explain3')}}</span>
          </p>
          <p class="text-left p-2">
            <span
              class="font-bold block pb-1"
            >.btn_big_01n:hover {{ $t('buttonSet.label.condition') }}</span>
            <span class="word_keep">{{ $t('buttonSet.label.button-explain5')}}</span>
          </p>
          <p class="text-left p-2">
            <span
              class="font-bold block pb-1"
            >.btn_big_02:hover {{ $t('buttonSet.label.condition') }}</span>
            <span class="word_keep">{{ $t('buttonSet.label.button-explain4')}}</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.m-2</span>
            <span class="word_keep">margin: 0.5rem({{ $t('buttonSet.label.space-adjustment') }})</span>
          </p>
        </div>
      </div>
      <!-- 작은버튼 -->
      <div class="w-full xl:w-1/2 h-auto">
        <div class="uiframe_box xl:ml-2">
          <p class="text-center xl:text-left xl:px-10">
            <button
              type="button"
              class="m-2 btn_small_01"
            >{{ $t('buttonSet.label.search-my-info') }}</button>
            <button type="button" class="m-2 btn_small_01">{{ $t('common.button.save') }}</button>
            <span class="block mb-3 xl:inline-block">class : .m-2 .btn_small_01</span>
          </p>
          <p class="text-center xl:text-left xl:px-10">
            <button type="button" class="m-2 btn_small_02">{{ $t('common.button.save') }}</button>
            <span class="block mb-3 xl:inline-block">class : .m-2 .btn_small_02</span>
          </p>
          <p class="text-center xl:text-left xl:px-10">
            <button type="button" class="m-2 btn_small_03">{{ $t('common.button.save') }}</button>
            <span class="block mb-3 xl:inline-block">class : .m-2 .btn_small_03</span>
          </p>
          <p class="text-center xl:text-left xl:px-10">
            <button type="button" class="m-2 btn_small_04">{{ $t('common.button.save') }}</button>
            <span class="block mb-3 xl:inline-block">class : .m-2 .btn_small_04</span>
          </p>
          <p class="text-left p-2 mt-3">
            <span class="font-bold block pb-2">.{{ $t('common.label.public') }}</span>
            <span class="word_keep">{{ $t('buttonSet.label.button-explain7') }}</span>
          </p>
          <p class="text-left p-2">
            <span
              class="font-bold block pb-2"
            >.btn_small_01:hover {{ $t('buttonSet.label.condition') }}</span>
            <span
              class="word_keep"
            >{{ $t('buttonSet.label.font-color') }}: #fff, {{$t('common.label.background')}}: #9da3a8</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-2">.btn_small_02</span>
            <span
              class="word_keep"
            >{{ $t('buttonSet.label.font-color') }}: #fff, {{$t('common.label.background')}}: #9da3a8</span>
          </p>
          <p class="text-left p-2">
            <span
              class="font-bold block pb-2"
            >.btn_small_02:hover {{ $t('buttonSet.label.condition') }}</span>
            <span
              class="word_keep"
            >{{ $t('buttonSet.label.font-color') }}: #fff, {{$t('common.label.background')}}: #2c2f31</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-2">.btn_small_03</span>
            <span
              class="word_keep"
            >{{ $t('common.label.background') }}: #fff, {{ $t('buttonSet.label.font-and') }} border-color: #acafb1, border: 1px {{ $t('buttonSet.label.line') }}</span>
          </p>
          <p class="text-left p-2">
            <span
              class="font-bold block pb-2"
            >.btn_small_03:hover {{ $t('buttonSet.label.condition') }}</span>
            <span
              class="word_keep"
            >{{ $t('buttonSet.label.font-color') }}: #fff, border: {{$t('buttonSet.label.none')}}, {{$t('common.label.background')}}: #475359</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-2">.btn_small_04</span>
            <span
              class="word_keep"
            >{{ $t('common.label.background') }}: #fff, {{ $t('buttonSet.label.font-and')}} border-color: #475359, border: 1px {{ $t('buttonSet.label.line') }}</span>
          </p>
          <p class="text-left p-2">
            <span
              class="font-bold block pb-2"
            >.btn_small_04:hover {{ $t('buttonSet.label.condition') }}</span>
            <span
              class="word_keep"
            >{{ $t('buttonSet.label.font-color') }}: #fff, border: {{$t('common.label.background')}}, {{$t('common.label.background')}}: #2c2f31</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.m-2</span>
            <span class="word_keep">margin: 0.5rem({{ $t('buttonSet.label.space-adjustment') }})</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ButtonSet'
}
</script>

<style scoped>
</style>
