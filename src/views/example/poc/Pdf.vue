<template>
  <!-- HTML 정의하는 부분 -->
  <!-- 1차 퍼블리셔가 작업 영역 -->
  <!-- 2차 개발자가 Template 화 작업 진행-->
  <div>
    <div class="w-full">
      <div class="flex w-full mb-2">
        <div class="w-1/2">
          <h2>PDF.js 활용한 기능 예제</h2>
        </div>
        <div class="w-1/2 text-right">
          <button type="button" class="btn_pg_clr1" @click="getPdf">SAP에서 가져와 반영</button>
        </div>
      </div>
      <pdf-viewer :pdfData="pdfData" :filename="'테스트 파일'" />
    </div>
  </div>
</template>

<script>
// 스크립트를 정의하는 부분
// 개발자 작업 영역
import PdfViewer from '@/components/PdfViewer'
// import pdfDoc from './mock/tax.json'
import { getTaxPdf } from '@/api/common/taxPdf'
// [ECMA6] export default 된 부분이 외부에서 import로 사용할 수 있게 된다.
export default {
  // .vue 내부에서 사용되는 model
  // model 기반으로 vue는 동작된다.
  name: 'Pdf',
  components: {
    PdfViewer
  },
  data() {
    return {
      pdfData: undefined
    }
  },
  created() {},
  mounted() {
    // this.pdfData = pdfDoc.ePdfString
    // getTaxPdf('160185', 'base64').then(res => {
    //   this.pdfData = res
    // })
  },
  computed: {},
  methods: {
    getPdf() {
      getTaxPdf('160185', 'base64')
        .then(res => {
          this.pdfData = res
        })
        .catch(() => {})
    }
  }
}
</script>

<style lang="less" scoped>
/* css 혹은 less로 스타일 정의하는 부분 */
/* 퍼블리셔 작업 영역 */

// lang="less"로 <style> 태그에 속성으로 넣어야 less를 사용할 수 있다.

.test-box {
  border: 1px solid lightgreen;
}
</style>
