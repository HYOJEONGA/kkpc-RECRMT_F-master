<!--
  채용정보시스템 대시보드 화면.
  - 기존 Blank 진입점을 Dashboard 홈으로 전환한다.
  - 마지막 공고번호(최신 APPL_REGNO)와 전형별 등록 현황을 표시한다.
  - 조회 실패 시에도 화면이 깨지지 않도록 각 API 오류를 개별 흡수하고, 대시보드는 기본값으로 렌더링한다.
-->
<template>
  <div class="divDashboardWrap">
    <!-- ① 제목/액션 -->
    <div class="flex flex-wrap mb-4">
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">공고 진행 현황</h2>
      </div>
      <div class="w-full lg:w-1/2 text-right">
        <button type="button" class="uiframe_btn btn_pg_clr1" @click="retrieveDashboard">새로고침</button>
      </div>
    </div>

    <!-- ② 마지막 공고번호 -->
    <div class="uiframe_box mb-4 p-4">
      <div class="text-base font-bold text-left">
        공고 번호 : {{ latestApplRegno || '0000' }}
      </div>
      <div class="text-base font-bold text-left">
        공고명 : {{ latestApplRegnm || '-' }}
      </div>

    </div>

    <!-- ③ 등록 현황 -->
    <div class="uiframe_box p-4">
      <h3 class="uiframe_tlt_pnl mb-2 text-left">등록현황</h3>
      <table class="table table-bordered w-full tblDashboardStatus">
        <thead>
          <tr>
            <th class="text-center p-2">그룹</th>
            <th class="text-center p-2">전형명</th>
            <th class="text-center p-2">등록현황</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in statusRows" :key="row.programId">
            <td class="p-2">{{ row.group }}</td>
            <td class="p-2">{{ row.programName }}</td>
            <td class="p-2">
              <span :class="row.isRegistered ? 'txtOk' : 'txtWarn'">
                {{ row.isRegistered ? '등록됨' : '미등록' }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
/**
 * Dashboard 모듈.
 * - 여러 업로드/계산 API를 조회해 최신 공고번호(APPL_REGNO)를 계산한다.
 * - 최신 공고번호 기준으로 각 프로그램(applUniv, applAi, paperResult 등)의 등록 여부를 집계한다.
 * - API 모듈은 조회(GET) 래퍼만 호출하며, 화면에서 집계 로직을 수행한다.
 */
import { getApplUnivList } from '@/api/web/applStatic/applUniv'
import { getApplScoreList } from '@/api/web/applStatic/applScore'
import { getApplMajorList } from '@/api/web/applStatic/applMajor'
import { getApplLicenceList } from '@/api/web/applStatic/applLicence'
import { getApplLangTestList } from '@/api/web/applStatic/applLangTest'
import { getApplInternList } from '@/api/web/applStatic/applIntern'
import { getApplEtcList } from '@/api/web/applStatic/applEtc'
import { getApplAiList } from '@/api/web/applDyn/applAi'
import { getApplPaperList } from '@/api/web/applDyn/applPaper'
import { getApplAptitudeList } from '@/api/web/applDyn/applAptitude'
import { getApplCodetestList } from '@/api/web/applDyn/applCodetest'
import { getPaperResultList } from '@/api/web/applResult/paperResult'
import { getQualEvalResultList } from '@/api/web/applResult/qualEvalResult'
import { getInterviewResultList } from '@/api/web/applResult/interviewResult'

export default {
  name: 'dashboard',
  data() {
    return {
      latestApplRegno: '0000',
      latestApplRegnm: '',
      statusRows: []
    }
  },
  mounted() {
    this.retrieveDashboard()
  },
  methods: {
    /** 대시보드 초기/재조회: 최신 공고번호 계산 후 프로그램별 등록 현황을 재집계한다. */
    retrieveDashboard() {
      const sources = this.buildSourceDefinitions()
      Promise.all(sources.map((source) => this.safeFetch(source.fetcher)))
        .then((results) => {
          const latest = this.findLatestApplRegno(results)
          this.latestApplRegno = latest || '0000'
          this.latestApplRegnm = this.findLatestApplRegnm(results, this.latestApplRegno)
          this.statusRows = this.buildStatusRows(sources, results, this.latestApplRegno)
        })
        .catch(() => {
          this.latestApplRegno = '0000'
          this.latestApplRegnm = ''
          this.statusRows = this.buildStatusRows(sources, [], '0000')
        })
    },
    /** 각 프로그램별 조회 함수 정의(집계 기준 메타) */
    buildSourceDefinitions() {
      return [
        { group: '정량평가', programId: 'applUniv', programName: '지원자 대학교', fetcher: getApplUnivList },
        { group: '정량평가', programId: 'applScore', programName: '지원자 학점', fetcher: getApplScoreList },
        { group: '정량평가', programId: 'applMajor', programName: '지원자 전공', fetcher: getApplMajorList },
        { group: '정량평가', programId: 'applLicence', programName: '지원자 자격증', fetcher: getApplLicenceList },
        { group: '정량평가', programId: 'applLangTest', programName: '지원자 어학시험', fetcher: getApplLangTestList },
        { group: '정량평가', programId: 'applIntern', programName: '지원자 인턴', fetcher: getApplInternList },
        { group: '정량평가', programId: 'applEtc', programName: '지원자 기타', fetcher: getApplEtcList },
        { group: '정성평가', programId: 'applAi', programName: '지원자 AI', fetcher: getApplAiList },
        { group: '정성평가', programId: 'applPaper', programName: '지원자 논문', fetcher: getApplPaperList },
        { group: '정성평가', programId: 'applAptitude', programName: '지원자 인적성', fetcher: getApplAptitudeList },
        { group: '정성평가', programId: 'applCodetest', programName: '지원자 코드테스트', fetcher: getApplCodetestList },
        { group: '점수계산', programId: 'paperResult', programName: '1차 자동계산 데이터', fetcher: getPaperResultList },
        { group: '점수계산', programId: 'qualEvalResult', programName: '2차 자동계산 데이터', fetcher: getQualEvalResultList },
        { group: '점수계산', programId: 'interviewResult', programName: '3차 자동계산 데이터', fetcher: getInterviewResultList }
      ]
    },
    /** 단일 API 조회를 안전 실행: 실패 시 빈 배열 반환으로 전체 집계를 지속한다. */
    safeFetch(fetcher) {
      return fetcher({})
        .then((list) => (Array.isArray(list) ? list : []))
        .catch(() => [])
    },
    /** 전체 목록에서 최신 공고번호를 추출한다. 숫자 비교 우선, 실패 시 문자열 비교로 폴백한다. */
    findLatestApplRegno(results = []) {
      const regnos = []
      results.forEach((rows) => {
        rows.forEach((row) => {
          const regno = this.readApplRegno(row)
          if (regno) regnos.push(regno)
        })
      })
      if (!regnos.length) return '0000'

      const numericRegnos = regnos
        .map((value) => ({ value, number: Number(String(value).replace(/[^0-9]/g, '')) }))
        .filter((item) => !Number.isNaN(item.number))

      if (numericRegnos.length) {
        return numericRegnos.sort((a, b) => b.number - a.number)[0].value
      }
      return regnos.sort((a, b) => String(b).localeCompare(String(a)))[0]
    },
    /** 행 데이터에서 공고번호 컬럼을 공통 규칙으로 읽는다. */
    readApplRegno(row = {}) {
      return row.APPL_REGNO || row.applRegno || ''
    },
    /** 최신 공고번호와 매칭되는 공고명을 조회한다. 없으면 빈 문자열을 반환한다. */
    findLatestApplRegnm(results = [], latestApplRegno = '') {
      if (!latestApplRegno) return ''
      for (const rows of results) {
        const target = (rows || []).find((row) => String(this.readApplRegno(row)) === String(latestApplRegno))
        if (target) {
          return target.APPL_REGNM || target.applRegnm || ''
        }
      }
      return ''
    },
    /** 최신 공고번호 기준으로 프로그램별 등록 여부/건수를 계산한다. */
    buildStatusRows(sources = [], results = [], latestApplRegno = '0000') {
      return sources.map((source, idx) => {
        const rows = results[idx] || []
        const count = rows.filter((row) => String(this.readApplRegno(row)) === String(latestApplRegno)).length
        return {
          group: source.group,
          programId: source.programId,
          programName: source.programName,
          count,
          isRegistered: count > 0
        }
      })
    }
  }
}
</script>

<style lang="less" scoped>
.divDashboardWrap {
  max-width: 860px;
  margin: 0 auto;
  padding: 6px 10px;
}

.tblDashboardStatus th,
.tblDashboardStatus td {
  border: 1px solid #d9d9d9;
  font-size: 12px;
  line-height: 1.3;
}

.tblDashboardStatus th {
  padding-top: 6px !important;
  padding-bottom: 6px !important;
}

.tblDashboardStatus td {
  padding-top: 5px !important;
  padding-bottom: 5px !important;
}

.txtOk {
  color: #1f8a3b;
  font-weight: 700;
}

.txtWarn {
  color: #d4380d;
  font-weight: 700;
}
</style>
