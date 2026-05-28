<template>
  <div>
    <!-- 폼샘플 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">{{$t('signpad.title.example-signpad')}}</h2>
      </div>
      <!-- 버튼 -->
      <div class="w-full lg:w-1/2 text-right mt-2 lg:mt-0">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="uploadEstimate">업로드</button>
        <button
          type="button"
          class="uiframe_btn btn_pg_clr1"
          @click="saveEstimate"
        >{{$t('common.button.save')}}</button>
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="printEstimate">인쇄</button>
      </div>
    </div>

    <div ref="estimate" class="border border-gray-400 p-5">
      <div class="flex flex-wrap mb-4">
        <div class="w-full lg:w-1/2 pr-5 text-left">
          <div class="mb-8 text-2xl font-bold">{{$t('signpad.stitle.written-estimate')}}</div>
          <div class="mb-4 text-xl font-bold">(주)좋은회사 귀하</div>
          <div class="mb-4">
            <table class="table_basic table_row_basic w-full mb-4">
              <caption class="tts">{{$t('signpad.lable.estimated-infor')}}</caption>
              <tbody>
                <tr>
                  <th class="text-center">{{$t('signpad.lable.estimated')}}</th>
                  <td>2019년 07월 01일</td>
                </tr>
                <tr>
                  <th class="text-center">{{$t('signpad.lable.validity')}}</th>
                  <td>견적일로부터 1개월</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="w-full lg:w-1/2">
          <table class="table_basic table_row_basic w-full">
            <caption class="tts">{{$t('table.label.table')}}</caption>
            <colgroup>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead>
              <tr>
                <th colspan="4">{{$t('signpad.lable.supplier')}}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>{{$t('signpad.lable.company')}}</th>
                <td>금호석유화학</td>
                <th>{{$t('signpad.lable.representative')}}</th>
                <td>
                  <span class="pr-3">임영택</span>
                  <img v-if="signImage" :src="signImage" width="80" height="30">
                  <button
                    type="button"
                    v-if="signButtonVisible"
                    class="m-2 btn_pg_clr2"
                    @click="popupSignpad = true"
                  >
                    <i class="el-icon-edit mr-1 text-sm"></i>
                    {{$t('common.button.signature')}}
                  </button>
                  <signpad
                    v-if="popupSignpad"
                    :options="options"
                    @sign="sign"
                    @close="closeSignpad"
                  />
                </td>
              </tr>
              <tr>
                <th>{{$t('signpad.lable.registration-number')}}</th>
                <td colspan="3">111-21-12345</td>
              </tr>
              <tr>
                <th>{{$t('common.label.address')}}</th>
                <td colspan="3">서울특별시 구로구 디지털로31길 20 1108호</td>
              </tr>
              <tr>
                <th>{{$t('common.lable.tel')}}</th>
                <td>02-1234-0001</td>
                <th>{{$t('common.lable.fax')}}</th>
                <td>02-1234-0002</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="flex flex-wrap p-5 mb-4 rounded border border-gray-300">
        <div class="w-1/2 text-left text-xl font-bold">{{$t('common.lable.estimated-amount')}}</div>
        <div class="w-1/2 text-right text-xl font-bold">\0</div>
      </div>
      <div class="w-full">
        <table class="table_basic w-full mb-4">
          <caption class="tts">{{$t('signpad.lable.estimated-details')}}</caption>
          <thead>
            <tr>
              <th>{{$t('signpad.lable.product-name')}}</th>
              <th>{{$t('signpad.lable.standard')}}</th>
              <th>{{$t('signpad.lable.quantity')}}</th>
              <th>{{$t('signpad.lable.unit-price')}}</th>
              <th>{{$t('signpad.lable.supply-value')}}</th>
              <th>{{$t('signpad.lable.tax-amount')}}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td>{{$t('signpad.lable.sum')}}</td>
              <td></td>
              <td></td>
              <td></td>
              <td class="text-right">\0</td>
              <td class="text-right">\0</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import html2canvas from 'html2canvas' // 스크린 캡쳐 사용
import Signpad from '@/components/Signpad' // 사인패드
import { uploadEstimate } from '@/api/common/signpadExample'
export default {
  name: 'SignpadExample',
  components: {
    Signpad
  },
  data() {
    return {
      popupSignpad: false,
      options: {
        widths: {
          widthLg: 'w-1/2',
          widthXl: 'w-2/5'
        },
        heights: {
          heightLg: 'con_popup_h_40',
          heightXl: 'con_popup_h_50'
        },
        boxPX: 'px-4',
        boxPY: 'py-4'
      },
      signImage: '',
      signButtonVisible: true
    }
  },
  created() {},
  mounted() {},
  computed: {},
  watch: {},
  methods: {
    sign(signImage) {
      this.signImage = signImage
    },
    closeSignpad() {
      this.popupSignpad = false
    },
    uploadEstimate() {
      this.preProcess().then(() => {
        html2canvas(this.$refs.estimate).then(canvas => {
          var blob = this.dataUrl2Blob(canvas.toDataURL('image/png'))

          var formData = new FormData()
          formData.append('file', blob)
          formData.append('email', 'dev.sun.p@gmail.com')
          uploadEstimate(formData).then(response => {})

          this.signButtonVisible = true
        })
      }).catch(() => {})
    },
    preProcess() {
      // 사인 버튼 숨김 처리 등 저장 전처리 작업 실행
      return new Promise(resolve => {
        this.signButtonVisible = false
        resolve()
      })
    },
    saveEstimate() {
      this.preProcess().then(() => {
        html2canvas(this.$refs.estimate, {
          windowWidth: 720,
          height: 1018
        }).then(canvas => {
          let url = canvas.toDataURL('image/png')
          let filename = '견적서.png'
          if (window.navigator.msSaveBlob) {
            var blob = this.dataUrl2Blob(url)
            window.navigator.msSaveBlob(blob, filename)
          } else {
            var a = document.createElement('a')
            a.download = filename
            a.href = url
            document.body.appendChild(a)
            a.click()
            document.body.removeChild(a)
          }
          this.signButtonVisible = true
        })
      }).catch(() => {})
    },
    printEstimate() {
      this.preProcess().then(() => {
        jglib.printElement(this.$refs.estimate)
        this.signButtonVisible = true
      }).catch(() => {})
    },
    dataUrl2Blob(dataURI) {
      var byteString
      if (dataURI.split(',')[0].indexOf('base64') >= 0) {
        byteString = atob(dataURI.split(',')[1])
      } else {
        byteString = unescape(dataURI.split(',')[1])
      }

      var mimeString = dataURI
        .split(',')[0]
        .split(':')[1]
        .split(';')[0]

      var ia = new Uint8Array(byteString.length)
      for (var i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i)
      }

      return new Blob([ia], { type: mimeString })
    }
  },
  beforeDestroy() {}
}
</script>

<style>
</style>
