<template>
  <div>
    <!-- 타이틀 -->
    <div class="w-full mb-4 text-left">
      <h2 class="uiframe_tlt_page">Icon</h2>
    </div>
    <!-- Font Awesome 아이콘 설명 -->
    <div class="w-full flex flex-wrap">
      <h3 class="text-left w-full mb-2">Font Awesome</h3>
      <!-- 기본설명 -->
      <div class="w-full lg:w-1/2">
        <div class="uiframe_box p-2 lg:mx-1">
          <h4 class="text-left my-2 text-xl">{{ $t('icon.subtitle.use-basic') }}</h4>
          <div class="text-left p-2 text-grey-darkest leading-normal">
            <p class="pb-2">{{ $t('icon.label.explanation') }}</p>
            <p class="pl-2">{{ $t('icon.label.free') }} .fas: solid style, .fab: brands style</p>
            <p class="pl-2">{{ $t('icon.label.pay') }} .far: regular style, .fal: light style</p>
            <p class="pt-2">{{ $t('icon.label.explanation2') }}</p>
            <p class="pt-1 pl-2">
              <i class="fas fa-address-card pb-1 fa-lg text-purple"></i> solid style
            </p>
            <p class="pb-1 pl-2">
              <i class="far fa-address-card pb-2 fa-lg text-purple"></i> regular style
            </p>
            <p
              class="pt-2"
            >{{ $t('icon.label.explanation3') }} {{ $t('icon.label.tag') }} &lsaquo;i&rsaquo;, &lsaquo;span&rsaquo;{{ $t('icon.label.use-available') }}</p>
            <p class="text-right lg:font-semibold">
              <a
                href="https://fontawesome.com/how-to-use/on-the-web/referencing-icons/basic-use"
                target="_blank"
                class="no-underline text-sm"
              >
                {{ $t('icon.label.usage-style') }}
                <i class="el-icon-d-arrow-right"></i>
              </a>
              <br>
              <a
                href="https://fontawesome.com/icons?d=gallery&m=free"
                target="_blank"
                class="no-underline text-sm"
              >
                {{ $t('icon.label.watch-icon') }}
                <i class="el-icon-d-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>
      <!-- 크기 조정 -->
      <div class="w-full lg:w-1/2">
        <div class="uiframe_box p-2 lg:mx-1">
          <h4 class="text-left my-2 text-xl">{{ $t('icon.subtitle.resize') }}</h4>
          <div class="flex flex-wrap text-left p-2 text-grey-darkest leading-normal">
            <p class="w-full pb-2">{{ $t('icon.label.explanation4') }}</p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-igloo fa-xs text-blue-dark"></i> fa-xs
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-igloo fa-lg text-blue-dark"></i> fa-lg
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-igloo fa-sm text-blue-dark"></i> fa-sm
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-igloo fa-2x text-blue-dark"></i> fa-2x
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-igloo fa-5x text-blue-dark"></i> fa-5x
            </p>
            <p class="w-full text-right lg:font-semibold">
              <a
                href="https://fontawesome.com/how-to-use/on-the-web/styling/sizing-icons"
                target="_blank"
                class="no-underline text-sm"
              >
                {{ $t('icon.label.move-site') }}
                <i class="el-icon-d-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>
      <!-- 회전 조정 -->
      <div class="w-full lg:w-1/2">
        <div class="uiframe_box p-2 lg:mx-1">
          <h4 class="text-left my-2 text-xl">{{ $t('icon.subtitle.rotation') }}</h4>
          <div class="flex flex-wrap text-left p-2 text-grey-darkest leading-normal">
            <p class="w-full pb-2"></p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-snowman fa-2x text-grey"></i>
              {{ $t('buttonSet.label.none') }}
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-snowman fa-2x fa-rotate-90 text-grey"></i> fa-rotate-90
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-snowman fa-2x fa-rotate-180 text-grey"></i> fa-rotate-180
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-snowman fa-2x fa-rotate-270 text-grey"></i> fa-rotate-270
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-snowman fa-2x fa-flip-horizontal text-grey"></i> fa-flip-horizontal
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-snowman fa-2x fa-flip-vertical text-grey"></i> fa-flip-vertical
            </p>
            <p class="w-full text-right pt-2 lg:font-semibold">
              <a
                href="https://fontawesome.com/how-to-use/on-the-web/styling/rotating-icons"
                target="_blank"
                class="no-underline text-sm"
              >
                {{ $t('icon.label.move-site') }}
                <i class="el-icon-d-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>
      <!-- 색상변경 -->
      <div class="w-full lg:w-1/2">
        <div class="uiframe_box p-2 lg:mx-1">
          <h4 class="text-left my-2 text-xl">{{ $t('icon.subtitle.change-color') }}</h4>
          <div class="flex flex-wrap text-left p-2 text-grey-darkest leading-normal">
            <p class="w-full pb-2">{{ $t('icon.label.explanation5') }}</p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fab fa-accessible-icon fa-2x text-red"></i> color
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-air-freshener fa-2x text-orange-lighter"></i> color
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fab fa-algolia fa-2x text-green-dark"></i> color&#38;bg
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i
                class="fas fa-american-sign-language-interpreting fa-2x text-yellow-lighter bg-blue-darker"
              ></i> color
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-allergies fa-2x text-blue"></i> color
            </p>
            <p class="w-full lg:w-1/2 pb-2">
              <i class="fas fa-ambulance fa-2x text-pink"></i> color
            </p>
            <p class="w-full text-right lg:font-semibold">
              <a
                href="https://fontawesome.com/how-to-use/on-the-web/styling/rotating-icons"
                target="_blank"
                class="no-underline text-sm"
              >
                {{ $t('icon.label.move-site') }}
                <i class="el-icon-d-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- Element 아이콘 설명 -->
    <div class="w-full flex flex-wrap">
      <h3 class="text-left w-full mb-2">Element</h3>
      <!-- 기본 설명 -->
      <div class="w-full lg:w-1/2">
        <div class="uiframe_box p-2 lg:mx-1">
          <h4 class="text-left my-2 text-xl">{{ $t('icon.subtitle.use-basic') }}</h4>
          <div class="text-left p-2 text-grey-darkest leading-normal">
            <p class="pb-2">{{ $t('icon.label.class-icon-control') }}</p>
            <p class="pl-2">&lsaquo;i class="el-icon-edit"&rsaquo;&lsaquo;/i&rsaquo;</p>
            <i class="el-icon-edit"></i>
            <br>
            <i class="el-icon-share"></i>
            <br>
            <i class="el-icon-delete"></i>
            <br>
            <el-button type="primary" icon="el-icon-search" class="border-0 p-2">Search</el-button>
            <br>
            <p class="pt-2">{{ $t('icon.label.explanation6') }}</p>
            <p class="text-right lg:font-semibold">
              <a
                href="https://element.eleme.io/#/en-US/component/icon"
                target="_blank"
                class="no-underline text-sm"
              >
                {{ $t('icon.label.watch-icon') }}
                <i class="el-icon-d-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>
      <!-- 스타일 설명 -->
      <div class="w-full lg:w-1/2">
        <div class="uiframe_box p-2 lg:mx-1">
          <h4 class="text-left my-2 text-xl">{{ $t('icon.subtitle.change-size-color') }}</h4>
          <div class="flex flex-wrap text-left p-2 text-grey-darkest leading-normal">
            <p class="w-full pb-2">{{ $t('icon.label.font-size-control') }}</p>
            <p class="w-full lg:w-1/2 text-sm">
              <i class="el-icon-circle-plus text-red-dark"></i> text-sm
            </p>
            <p class="w-full lg:w-1/2 text-base">
              <i class="el-icon-sort-up text-green-dark"></i> text-base
            </p>
            <p class="w-full lg:w-1/2 text-xl">
              <i class="el-icon-printer text-purple-dark"></i> text-xl
            </p>
            <p class="w-full lg:w-1/2 text-3xl">
              <i class="el-icon-service text-pink"></i> text-3xl
            </p>
            <p class="w-full lg:w-1/2 text-4xl">
              <i class="el-icon-loading text-teal"></i> text-4xl
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Icon'
}
</script>

<style>
</style>
