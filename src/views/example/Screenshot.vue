<template>
  <div>
    <!-- 폼샘플 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">{{$t('screenshot.title.download-screenshot')}}</h2>
      </div>
      <!-- 버튼 -->
      <div class="w-full lg:w-1/2 text-right mt-2 lg:mt-0">
        <button
          type="button"
          class="uiframe_btn btn_pg_clr1"
          @click="screenCapture"
        >{{$t('screenshot.title.download-screenshot')}}</button>
      </div>
    </div>
    <!-- 메뉴 설명 -->
    <div class="w-full">
      <div class="text-left bg-grey-lighter">
        <div class="px-2 py-3">
          <i class="el-icon-info"></i>
          {{$t('screenshot.lable.download-screenshot-html')}}
        </div>
      </div>
    </div>
    <!-- 화면 영역 -->
    <div class="flex flex-wrap" ref="captureArea">
      <!-- 차트 -->
      <div class="flex flex-wrap w-full">
        <!-- line 차트 영역 -->
        <div class="w-full lg:w-1/2 xl:w-1/2">
          <div class="uiframe_box mr-0 lg:mr-2 xl:mr-2">
            <!-- 차트 헤더 -->
            <div class="w-full">
              <h3
                class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
              >Line Chart</h3>
            </div>
            <!-- 차트 -->
            <e-chart ref="lineCharts" class="echarts_style" :options="lineChartsOptions"></e-chart>
          </div>
        </div>
        <!-- polar Bar 차트 영역 -->
        <div class="w-full lg:w-1/2 xl:w-1/2">
          <div class="uiframe_box ml-0 lg:ml-2 xl:ml-2">
            <!-- 차트 헤더 -->
            <div class="w-full">
              <h3
                class="pt-4 pb-4 border-b border-solid border_color_gray text-xl font-bold text-left"
              >Polar Bar Chart</h3>
            </div>
            <!-- 차트 -->
            <e-chart ref="polarBarCharts" class="echarts_style" :options="polarBarChartsOptions"></e-chart>
          </div>
        </div>
      </div>
      <!-- 테이블 -->
      <div class="w-full">
        <table class="table_basic w-full mb-4">
          <caption class="tts">{{$t('table.label.table')}}</caption>
          <thead>
            <tr>
              <th scope="col">Col1</th>
              <th scope="col">SourceTypr</th>
              <th scope="col" class="hidden lg:table-cell">Col2</th>
              <th scope="col">Location</th>
              <th scope="col">Col3</th>
              <th scope="col" class="hidden lg:table-cell">Source</th>
              <th scope="col" class="hidden lg:table-cell">Col4</th>
              <th scope="col">Key</th>
              <th scope="col" class="hidden lg:table-cell">Timestamp</th>
              <th scope="col" class="hidden lg:table-cell">Tags</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="list3 in lists3" :key="'sample_table3_'+list3.id">
              <td>{{ list3.id }}</td>
              <td>{{ list3.userId }}</td>
              <td class="hidden lg:table-cell">{{ list3.msg }}</td>
              <td>{{ list3.location }}</td>
              <td>{{ list3.Col3 }}</td>
              <td class="hidden lg:table-cell">{{ list3.Source }}</td>
              <td class="hidden lg:table-cell">{{ list3.Col4 }}</td>
              <td>{{ list3.Key }}</td>
              <td class="hidden lg:table-cell">{{ list3.Timestamp }}</td>
              <td class="hidden lg:table-cell">{{ list3.Tags }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import html2canvas from 'html2canvas' // 스크린 캡쳐 사용

import ECharts from 'vue-echarts'
import 'echarts/lib/chart/line' // line 차트 사용
import 'echarts/lib/chart/bar' // bar 차트 사용
import 'echarts/lib/component/polar' // 원형으로 나오는 차트 위해 import
export default {
  name: 'Screenshot',
  components: {
    eChart: ECharts
  },
  data() {
    return {
      lineChartsOptions: {
        // line 차트 옵션
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: [
            'category1',
            'category2',
            'category3',
            'category4',
            'category5'
          ]
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        toolbox: {
          feature: {
            saveAsImage: {}
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: ['1월', '2월', '3월', '4월', '5월', '6월', '7월']
        },
        yAxis: {
          type: 'value'
        },
        color: [
          '#37a2da',
          '#32c5e9',
          '#67e0e3',
          '#9fe6b8',
          '#ffdb5c',
          '#ff9f7f',
          '#867fe4',
          '#96bfff',
          '#3167a2',
          '#150922',
          '#cacaca'
        ],
        series: [
          {
            name: 'category1',
            type: 'line',
            data: [120, 132, 101, 134, 90, 230, 210]
          },
          {
            name: 'category2',
            type: 'line',
            data: [220, 182, 191, 234, 290, 330, 310]
          },
          {
            name: 'category3',
            type: 'line',
            data: [150, 232, 201, 154, 190, 330, 410]
          },
          {
            name: 'category4',
            type: 'line',
            data: [320, 332, 301, 334, 390, 330, 320]
          },
          {
            name: 'category5',
            type: 'line',
            data: [820, 932, 901, 934, 1290, 1330, 1320]
          }
        ]
      },
      polarBarChartsOptions: {
        // polar 바 차트 옵션
        angleAxis: {},
        radiusAxis: {
          type: 'category',
          data: ['category1', 'category2', 'category3', 'category4'],
          z: 10
        },
        // polar 옵션 빈값으로라도 넣어야 동그란 모양으로 출력됨
        polar: {
          center: ['50%', '55%']
        },
        color: [
          '#ffb121',
          '#f872a1',
          '#968ff5',
          '#32c5e9',
          '#ffdb5c',
          '#ff9f7f',
          '#867fe4',
          '#37a2da',
          '#9fe6b8',
          '#150922',
          '#cacaca'
        ],
        series: [
          {
            type: 'bar',
            data: [1, 2, 3, 4],
            coordinateSystem: 'polar',
            name: 'category1',
            stack: 'a'
          },
          {
            type: 'bar',
            data: [2, 4, 7, 8],
            coordinateSystem: 'polar',
            name: 'category2',
            stack: 'a'
          },
          {
            type: 'bar',
            data: [1, 2, 3, 4],
            coordinateSystem: 'polar',
            name: 'category3',
            stack: 'a'
          },
          {
            type: 'bar',
            data: [1, 2, 3, 4],
            coordinateSystem: 'polar',
            name: 'category4',
            stack: 'a'
          }
        ],
        legend: {
          show: true,
          data: ['category1', 'category2', 'category3', 'category4']
        }
      },
      lists3: [
        // 테이블 정보
        {
          id: '1',
          userId: 'user',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root',
          Source: 'Administrator',
          Col4: '2',
          Key: '1',
          Timestamp: '2019-01-30',
          Tags: 'id'
        },
        {
          id: '2',
          userId: 'user',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root',
          Source: 'Administrator',
          Col4: '2',
          Key: '1',
          Timestamp: '2019-01-30',
          Tags: 'id'
        }
      ]
    }
  },
  created() {},
  mounted() {},
  computed: {},
  watch: {},
  methods: {
    screenCapture() {
      html2canvas(this.$refs.captureArea).then(canvas => {
        let url = canvas.toDataURL('image/png')
        let filename = 'screenshot.png'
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
      }).catch(() => {})
    },
    dataUrl2Blob(dataURI) {
      // convert base64/URLEncoded data component to raw binary data held in a string
      var byteString
      if (dataURI.split(',')[0].indexOf('base64') >= 0) {
        byteString = atob(dataURI.split(',')[1])
      } else {
        byteString = unescape(dataURI.split(',')[1])
      }

      // separate out the mime component
      var mimeString = dataURI
        .split(',')[0]
        .split(':')[1]
        .split(';')[0]

      // write the bytes of the string to a typed array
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

<style lang="less">
.echarts_style {
  height: 350px;
  width: 100%;
}
</style>
