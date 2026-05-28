/**
 * appl* 단일 그리드 — 전체삭제·엑셀 업로드(공고번호 APPL_NO 기준 물리 삭제 후 그리드 반영) 공통 mixin.
 */
import { MessageBox } from 'element-ui'
import * as XLSX from 'xlsx'
import {
  getApplNoFromSearch,
  mapExcelRowsToGridFields,
  stampApplExcelRowsForInsert
} from '@/utils/applGridSupport'

export default {
  methods: {
    /** 공고번호(APPL_NO) 조회조건으로 해당 프로그램 테이블 전체 물리 삭제 후 재조회 */
    async deleteAll() {
      const applNo = getApplNoFromSearch(this.searchData)
      if (!applNo) {
        alert('공고번호를 입력하세요.')
        return
      }
      const deleteApi = this.applDeleteAllApi
      if (typeof deleteApi !== 'function') {
        alert('전체삭제 API가 연결되지 않았습니다.')
        return
      }
      try {
        await MessageBox.confirm(
          `공고번호 [${applNo}] 의 기존 데이터를 모두 삭제하시겠습니까?`,
          '전체삭제',
          { type: 'warning' }
        )
      } catch (e) {
        return
      }
      await deleteApi({ applNo })
      await this.retrieveGrid()
    },
    triggerExcelUpload() {
      const input = this.$refs.excelInput
      if (input) {
        input.click()
      }
    },
    /** 엑셀 업로드: 공고번호 기준 물리 삭제 → 조회 → 엑셀 행을 그리드에 신규(C) 로 표시 */
    handleExcelUpload(event) {
      const file = event.target.files && event.target.files[0]
      if (!file) {
        return
      }
      const applNo = getApplNoFromSearch(this.searchData)
      if (!applNo) {
        alert('공고번호를 입력하세요.')
        event.target.value = ''
        return
      }
      const deleteApi = this.applDeleteAllApi
      if (typeof deleteApi !== 'function') {
        alert('전체삭제 API가 연결되지 않았습니다.')
        event.target.value = ''
        return
      }
      const reader = new FileReader()
      reader.onload = async (e) => {
        try {
          await MessageBox.confirm(
            `공고번호 [${applNo}] 기존 데이터를 DB에서 삭제한 뒤 엑셀을 그리드에 올립니다. 계속하시겠습니까?`,
            '엑셀 업로드',
            { type: 'warning' }
          )
          await deleteApi({ applNo })
          if (typeof this.retrieveGrid === 'function') {
            await this.retrieveGrid()
          }
          const workbook = XLSX.read(e.target && e.target.result, { type: 'array' })
          const sheet = workbook.Sheets[workbook.SheetNames[0]]
          const raw = XLSX.utils.sheet_to_json(sheet, { defval: '' })
          const columns = this.gridColumns
            || (this.$refs.mainGrid && this.$refs.mainGrid.columns)
            || []
          const mapped = mapExcelRowsToGridFields(raw, columns)
          const rows = stampApplExcelRowsForInsert(mapped, applNo)
          const api = this.$refs.mainGrid && this.$refs.mainGrid.gridApi
          if (api) {
            api.setRowData(rows)
          }
        } catch (err) {
          if (err !== 'cancel') {
            alert('엑셀 업로드 중 오류가 발생했습니다.')
          }
        } finally {
          event.target.value = ''
        }
      }
      reader.readAsArrayBuffer(file)
    }
  }
}
