<template>
  <!-- HTML 정의하는 부분 -->
  <!-- 1차 퍼블리셔가 작업 영역 -->
  <!-- 2차 개발자가 Template 화 작업 진행-->
  <div>
    <div class="result_tab">
      <!--디폴트 메뉴-->
      <input id="tab1" type="radio" name="tabs" checked>
      <label for="tab1">전표내역</label>

      <input id="tab2" type="radio" name="tabs">
      <label for="tab2">일비계산내역</label>

      <input id="tab3" type="radio" name="tabs" v-if="d.SUBTY === '2'">
      <label for="tab3" v-if="d.SUBTY === '2'">기내숙박내역</label>

      <!-- 전표내역 -->
      <section id="content1">
        <div>
          <table class="w-full table_basic">
            <caption class="tts">전표내역</caption>
            <colgroup>
              <col width="5%">
              <col width="10%">
              <col width="10%">
              <col width="10%">
              <col width="15%">
              <col width="15%">
              <col width="10%">
              <col width="5%">
              <col width="10%">
              <col width="10%">
            </colgroup>
            <tbody>
              <tr>
                <th>순번</th>
                <th>항목</th>
                <th>전표번호</th>
                <th>전표일자</th>
                <th>회계계정명</th>
                <th>적요</th>
                <th>금액</th>
                <th>법인카드</th>
                <th>가맹점</th>
                <th>연구소WBS</th>
              </tr>
              <!-- <tr>
                <td>1</td>
                <td>예제 교통비</td>
                <td>2020.01.23</td>
                <td>여비교통비/국내출장</td>
                <td class="td_left">1/23~1/24 경기도 출장 통행료</td>
                <td>16,800</td>
                <td>법인카드</td>
                <td>한국철도공사</td>
                <td>CT1806-A</td>
              </tr>-->
              <tr v-for="s in ss" :key="s.ZSEQNO">
                <td>{{ s.ZSEQNO }}</td>
                <td>{{ s.XREF1_T }}</td>
                <td>{{ s.BELNR }}</td>
                <td>{{ s.BUDAT }}</td>
                <td>{{ s.SAKNR_T }}</td>
                <td class="td_left">{{ s.SGTXT }}</td>
                <td>{{ s.WRBTR_T }}</td>
                <td>{{ s.BLART_T }}</td>
                <td>{{ s.NAME1 }}</td>
                <td>{{ s.PROJK }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 일비계산 -->
      <section id="content2">
        <div>
          <table class="w-full table_basic result_table">
            <caption class="tts">일비계산</caption>
            <colgroup>
              <col width="25%">
              <col width="25%">
              <col width="25%">
              <col width="25%">
            </colgroup>
            <tbody>
              <!-- 국내 교육일경우 노출 -->
              <tr v-if="d.SUBTY === '1' && d.TYPE === 'EDU'">
                <th>교육장소</th>
                <td v-if="d.EPLACE === '1'" colspan="3">관내</td>
                <td v-else colspan="3">관외</td>
              </tr>
              <tr>
                <th>식사재공여부</th>
                <td v-if="d.MEALYN === '1'">식사제공</td>
                <td v-else>식사미제공</td>
                <th>자차사용여부</th>
                <td v-if="d.CARYN === '1'">자차(렌터카)</td>
                <td v-else>대중교통</td>
              </tr>
              <tr>
                <th>출/도착일</th>
                <td>{{ `${d.BEGDA} ~ ${d.ENDDA}` }}</td>
                <th>출/도착시간</th>
                <td>{{ `${d.BEGUZ} ~ ${d.ENDUZ}` }}</td>
              </tr>
              <!-- 해외일때 -->
              <tr v-if="d.SUBTY === '2'">
                <th>숙박일</th>
                <td>
                  {{ d.ZACCODAY }}
                  <span>일</span>
                </td>
                <th>일비가감</th>
                <td>{{ `${d.CURR} ${d.WAGEAD}` }}</td>
              </tr>
              <!-- 국내일때 -->
              <tr v-else>
                <th>일비가감</th>
                <td colspan="3">{{ d.WAGEAD }}</td>
              </tr>
              <tr>
                <th>가감사유</th>
                <td colspan="3" class="td_left">{{ d.CALDESC }}</td>
              </tr>
              <tr>
                <th>산식</th>
                <td colspan="3">{{ d.CALFORM }}</td>
              </tr>
              <tr>
                <th>합계</th>
                <td>{{ d.WAGES_KRW }}</td>
                <th>숙박비 한도</th>
                <td>{{ d.WAGES_BASIS_KRW }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 기내숙박 -->
      <section id="content3">
        <div>
          <table class="w-full table_basic result_table">
            <caption class="tts">기내숙박</caption>
            <colgroup>
              <col width="20%">
              <col width="47%">
              <col width="33%">
            </colgroup>
            <tbody>
              <tr>
                <th>기내숙박여부</th>
                <th>산식</th>
                <th>금액</th>
              </tr>
              <tr>
                <td>{{ d.INLODDY }}일</td>
                <td>{{ d.INFORM }}</td>
                <td>{{ d.INLOD_KRW }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import envs from '@/envs'
import jglib from '@/utils/jglib'
import axios from 'axios'
import m from 'moment'

// [ECMA6] export default 된 부분이 외부에서 import로 사용할 수 있게 된다.
export default {
  // .vue 내부에서 사용되는 model
  // model 기반으로 vue는 동작된다.
  name: 'ResultDetail',
  data() {
    return {
      d: {}, // 일반 데이터
      ss: [] // 전표 리스트
    }
  },
  created() {
    // DOM이 만들어 지기 전 실행 되는 곳
    // Data를 사전에 준비할 경우 사용된다.
  },
  mounted() {
    let params = decodeURIComponent(atob(decodeURIComponent(jglib.getUrlParams().POPUP)))

    console.log('params >>>', params)
    let oParams = JSON.parse(params)

    // 전표 내역 조회를 위한 파라미터 셋팅
    let reqObj = {
      pernr: oParams.PERNR,
      begda: oParams.BEGDA,
      endda: oParams.ENDDA,
      bukrs: oParams.BUKRS,
      expgubun: oParams.EXPGUBUN,
      zuonr: oParams.ZUONR
    }

    if (oParams.TYPE === 'EDU') {
      reqObj.eduty = oParams.EDUTY
    }

    // 화면에 출력할 일비계산내역과 기내숙박내역 저장
    oParams.BEGDA = m(oParams.BEGDA, 'YYYYMMDD').format('YYYY.MM.DD')
    oParams.ENDDA = m(oParams.ENDDA, 'YYYYMMDD').format('YYYY.MM.DD')
    oParams.WAGEAD = oParams.WAGEAD.toLocaleString()
    oParams.WAGES_KRW = oParams.WAGES_KRW.toLocaleString()
    oParams.WAGES_BASIS_KRW = oParams.WAGES_BASIS_KRW.toLocaleString()
    if (!oParams.INLODDY) oParams.INLODDY = 0
    oParams.INLOD_KRW = oParams.INLOD_KRW.toLocaleString()

    this.d = oParams
    this.d.CURR = ''
    if (this.d.BTRCD) {
      this.d.CURR = this.d.BTRCD === '10' ? 'JPY' : 'USD'
    }

    this.request({
      url: `/api/hr-viewer/statement-amount`,
      method: 'get',
      params: reqObj
    }).then(res => {
      console.log('res >>>', res)
      this.ss = res.data.dataSet.T_TABLE.map(s => {
        s.BUDAT = m(s.BUDAT).format('YYYY.MM.DD')
        s.WRBTR_T = (s.WRBTR_T | 0).toLocaleString()
        return s
      })
    }).catch(() => {})
  },
  computed: {
    request() {
      let baseUrl = envs.buildUrl

      // axios를 셋팅
      if (process.env.NODE_ENV === 'development') {
        // 개발 환경일 경우 API위치를 셋팅한 곳으로 정의한다.
        baseUrl = `/${envs.framework.localReverseProxy.prefix}`
        baseUrl = baseUrl + envs.devUrl
      }

      return axios.create({
        baseURL: baseUrl,
        timeout: 60000 // timeout은 5초로 설정
      })
    }
  },
  methods: {
    // .vue 내부에서 사용되는 함수를 정의한다.
    // 이벤트에 따라 실행하거나, 내부적으로 사용되는 함수들을 정의한다.
  }
}
</script>

<style lang="less" scoped>
@import '../../assets/main.less';
@import '../../assets/form.less';

@tailwind base;
@tailwind components;
@tailwind utilities;

.result_tab {
  min-width: 640px;
  max-width: 1200px;
  padding: 50px;
  margin: 0 auto;
  font-size: 14px;
  background: @subColor_09;
  section {
    display: none;
    padding: 20px 0 0;
    border-top: 1px solid #ddd;
  }
  // 라디오버튼 숨김
  input[type='radio'] {
    display: none;
  }
  label {
    display: inline-block;
    margin: 0 0 -1px;
    padding: 10px 25px;
    font-weight: 600;
    text-align: center;
    color: @blackColor_03;
    font-family: 'Malgun Gothic';
    font-size: 13px;
    border: 1px solid transparent;
    &:hover {
      color: @mainColor01;
      cursor: pointer;
    }
  }
  /*input 클릭시, label 스타일*/
  input:checked + label {
    color: @blackColor_04;
    border: 1px solid @subColor_07;
    border-top: 2px solid @mainColor01;
    border-bottom: 1px solid @subColor_09;
  }

  #tab1:checked ~ #content1,
  #tab2:checked ~ #content2,
  #tab3:checked ~ #content3,
  #tab4:checked ~ #content4 {
    display: block;
  }

  table.table_basic {
    margin: 0 auto;
    border-top: none;
    tr {
      th {
        font-size: 13px;
        padding: 5px 0;
      }
      td {
        text-align: center;
        font-size: 13px;
        &.td_left {
          padding: 0 12px;
          text-align: left;
        }
      }
    }
  }
  table.table_basic.result_table {
    width: 720px;
  }
}
</style>
