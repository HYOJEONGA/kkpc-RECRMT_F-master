/**
 * appl* 단일 그리드 화면 공통 유틸.
 */
import { exportGridRowsToExcel, resolveExcelExportColumns } from '@/utils/excel'

/**
 * searchData 에서 공고번호(APPL_NO) 추출.
 * @param {{ applNo?: string }} searchData
 * @returns {string}
 */
export function getApplNoFromSearch(searchData) {
  if (!searchData || typeof searchData !== 'object') {
    return ''
  }
  if (searchData.applNo != null && String(searchData.applNo).trim() !== '') {
    return String(searchData.applNo).trim()
  }
  return ''
}

/** @deprecated 공고번호는 getApplNoFromSearch 사용 */
export function getApplRegNoFromSearch(searchData) {
  return getApplNoFromSearch(searchData)
}

/**
 * 그리드 행선택(삭제) 체크박스 컬럼 제거.
 * @param {object[]} columns
 * @returns {object[]}
 */
export function filterApplDataColumns(columns) {
  if (!Array.isArray(columns)) {
    return []
  }
  return columns.filter((col) => col && col.colId !== 'tplRowSelect')
}

/**
 * appl 엑셀 다운로드 — headerName 기준, 상태·순번 제외.
 */
export function downloadApplGridExcel({ gridRef, fileName, sheetName }) {
  return exportGridRowsToExcel({
    gridRef,
    columns: gridRef && gridRef.columns,
    fileName,
    sheetName,
    useColumnHeaders: true
  })
}

/**
 * 그리드 컬럼 기준 엑셀 헤더(한글 headerName / 영문 field) → field 매핑.
 * @param {object[]} columns
 * @returns {Map<string, string>}
 */
export function buildExcelHeaderFieldMap(columns) {
  const exportCols = resolveExcelExportColumns(filterApplDataColumns(columns))
  const map = new Map()
  exportCols.forEach(({ field, headerName }) => {
    map.set(String(headerName).trim(), field)
    map.set(String(field).trim(), field)
  })
  // 업로드 파일 헤더 변경/혼용 대비 별칭
  map.set('지원번호', 'APPL_REG_NO')
  map.set('지원등록번호', 'APPL_REG_NO')
  map.set('지원분야코드', 'APPL_TYPE_CD')
  if (exportCols.some((col) => col.field === 'APPL_REG_NO')) {
    map.set('APPL_REGNO', 'APPL_REG_NO')
  }
  return map
}

/**
 * 엑셀 행 키를 그리드 field 로 변환. 그리드에 없는 컬럼(__originData 등)은 제외.
 * @param {object[]} rawRows
 * @param {object[]} columns gridColumns
 * @returns {object[]}
 */
export function mapExcelRowsToGridFields(rawRows, columns) {
  if (!Array.isArray(rawRows)) {
    return []
  }
  const headerMap = buildExcelHeaderFieldMap(columns)
  if (!headerMap.size) {
    return rawRows
  }
  return rawRows.map((row) => {
    const src = row && typeof row === 'object' ? row : {}
    const out = {}
    Object.keys(src).forEach((key) => {
      const field = headerMap.get(String(key).trim())
      if (field) {
        const val = src[key]
        out[field] = val === null || val === undefined ? '' : val
      }
    })
    return out
  })
}

/**
 * 엑셀 업로드 후 그리드에 넣을 행 — 저장 시 전부 신규(C).
 * @param {object[]} rawRows
 * @param {string} applNo 공고번호(APPL_NO)
 */
export function stampApplExcelRowsForInsert(rawRows, applNo) {
  if (!Array.isArray(rawRows)) {
    return []
  }
  const no = applNo != null ? String(applNo).trim() : ''
  return rawRows.map((row) => {
    const src = row && typeof row === 'object' ? row : {}
    const out = { ...src, __rowState: 'C' }
    const fromExcelNo = src.APPL_NO != null && String(src.APPL_NO).trim() !== ''
      ? String(src.APPL_NO).trim()
      : (src.APPL_REGNO != null && String(src.APPL_REGNO).trim() !== ''
        ? String(src.APPL_REGNO).trim()
        : no)
    if (fromExcelNo) {
      out.APPL_NO = fromExcelNo
    }
    if (src.APPL_REG_NO != null && String(src.APPL_REG_NO).trim() !== '') {
      out.APPL_REG_NO = String(src.APPL_REG_NO).trim()
    } else if (src.APPL_REGNO != null && String(src.APPL_REGNO).trim() !== '') {
      out.APPL_REG_NO = String(src.APPL_REGNO).trim()
    }
    return out
  })
}
