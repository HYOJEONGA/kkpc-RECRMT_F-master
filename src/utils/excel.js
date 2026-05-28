import * as XLSX from 'xlsx'

/** 엑셀 다운로드 제외 컬럼(AgGrid 시스템 컬럼) */
const EXCEL_EXCLUDE_FIELDS = new Set([
  '__rowState',
  '__rowStateBeforeDelete',
  '__index__',
  '__rowNum',
  'tplRowSelect'
])

const EXCEL_EXCLUDE_COL_IDS = new Set(['__rowState', '__index__', '__rowNum', 'tplRowSelect'])

/**
 * 그리드 컬럼 정의에서 엑셀 출력 대상만 추출(상태·순번·삭제 체크박스 제외).
 * @param {object[]} columns
 * @returns {{ field: string, headerName: string }[]}
 */
export function resolveExcelExportColumns(columns = []) {
  if (!Array.isArray(columns)) {
    return []
  }
  return columns
    .filter((col) => col && typeof col === 'object')
    .filter((col) => !!col.field)
    .filter((col) => !EXCEL_EXCLUDE_FIELDS.has(String(col.field)))
    .filter((col) => !col.colId || !EXCEL_EXCLUDE_COL_IDS.has(String(col.colId)))
    .map((col) => ({
      field: col.field,
      headerName: col.headerName || col.field
    }))
}

function readGridRows(gridRef) {
  if (!gridRef) return []
  if (typeof gridRef.getAllRows === 'function') {
    const rows = gridRef.getAllRows()
    return Array.isArray(rows) ? rows : []
  }

  const api = gridRef.gridApi
  if (!api) return []
  const rows = []
  api.forEachNode((node) => {
    if (node && node.data) rows.push(node.data)
  })
  return rows
}

/**
 * 그리드 행을 엑셀로 저장.
 * useColumnHeaders=true 이면 첫 행을 grid column headerName(한글)으로 출력.
 */
export function exportGridRowsToExcel({
  gridRef,
  columns,
  fileName = 'grid-export.xlsx',
  sheetName = 'Sheet1',
  useColumnHeaders = false,
  rowMapper = (row) => row,
  emptyMessage = '다운로드할 그리드 데이터가 없습니다.'
} = {}) {
  const rows = readGridRows(gridRef)
  if (!rows.length) {
    if (emptyMessage) alert(emptyMessage)
    return false
  }

  let sheet
  if (useColumnHeaders) {
    const exportCols = resolveExcelExportColumns(columns || (gridRef && gridRef.columns) || [])
    if (!exportCols.length) {
      if (emptyMessage) alert(emptyMessage)
      return false
    }
    const headerRow = exportCols.map((col) => col.headerName)
    const bodyRows = rows.map((row) => {
      const mapped = rowMapper(row || {})
      return exportCols.map((col) => {
        const val = mapped[col.field]
        return val === null || val === undefined ? '' : val
      })
    })
    sheet = XLSX.utils.aoa_to_sheet([headerRow, ...bodyRows])
  } else {
    const normalizedRows = rows.map((row) => rowMapper(row || {}))
    sheet = XLSX.utils.json_to_sheet(normalizedRows)
  }

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, sheet, sheetName)
  XLSX.writeFile(workbook, fileName)
  return true
}
