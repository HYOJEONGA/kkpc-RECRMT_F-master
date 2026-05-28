import { Message, MessageBox } from 'element-ui'

/**
 * ag-Grid 저장 payload 공통 유틸.
 *
 * 프론트 → 백엔드:
 * - 변경 행만 전송 (`__rowState`: C=추가, U=수정, D=삭제)
 * - 삭제는 물리 제거가 아니라 `DEL_YN='Y'` + `__rowState='D'` (백엔드 WebGridSaveSupport)
 *
 * 주요 export:
 * - {@link collectGridRowsForSave} — 저장 API body.list 용 행 수집
 * - {@link confirmGridSave} — 건수 확인 팝업 후 수집
 * - {@link applyGridCheckboxSelectionDelete} — 체크박스 선택 삭제 UX
 */

/** 백엔드에 반영할 행 상태 (그 외 상태는 저장 대상에서 제외) */
const SAVE_ROW_STATES = new Set(['C', 'U', 'D'])

/**
 * 필수값 검사에서 제외하는 컬럼 (시스템·행상태·삭제 플래그).
 * 그리드 컬럼에 `required: true` 가 있어도 이 필드명은 검사하지 않음.
 */
const GRID_REQUIRED_EXCLUDE_FIELDS = new Set([
  'DEL_YN',
  'WRTE_DT',
  'WRTE_EMP_NO',
  'MODI_DT',
  'MODI_EMP_NO',
  '__rowState',
  '__rowStateBeforeDelete'
])

/**
 * 필수값 검사용 — null/undefined/공백 문자열을 비어 있음으로 본다.
 * @param {*} value
 * @returns {boolean}
 */
function isEmptyRequiredValue(value) {
  if (value === null || value === undefined) return true
  if (typeof value === 'string' && value.trim() === '') return true
  return false
}

/**
 * 저장 시 필수검사 대상 컬럼 목록을 그리드 컬럼 정의에서 추출한다.
 *
 * - `field` 가 있는 데이터 컬럼만 대상
 * - `required: true` 인 컬럼만 필수
 * - {@link GRID_REQUIRED_EXCLUDE_FIELDS} 는 제외
 *
 * @param {{ columns?: object[] }} gridRef - AgGrid ref (columns prop)
 * @returns {{ field: string, headerName: string }[]}
 */
function resolveRequiredColumns(gridRef) {
  const columns = Array.isArray(gridRef && gridRef.columns) ? gridRef.columns : []
  return columns
    .filter((col) => col && typeof col === 'object')
    .filter((col) => !!col.field)
    .filter((col) => !GRID_REQUIRED_EXCLUDE_FIELDS.has(String(col.field).toUpperCase()))
    .filter((col) => col.required === true)
    .map((col) => ({
      field: col.field,
      headerName: col.headerName || col.field
    }))
}

/**
 * 저장 대상 행에 대해 필수값 누락 검사. 실패 시 alert 후 Error throw → API 호출 차단.
 *
 * @param {{ columns?: object[] }} gridRef
 * @param {object[]} rows - sanitize 직후 행 목록
 * @throws {Error} 누락 시 (메시지에 행번호·컬럼명 포함)
 */
function assertRequiredGridFields(gridRef, rows) {
  const requiredColumns = resolveRequiredColumns(gridRef)
  if (!requiredColumns.length || !Array.isArray(rows) || !rows.length) return

  const missingDetails = []
  rows.forEach((row, rowIndex) => {
    if (!row || typeof row !== 'object') return

    // 논리삭제 행은 저장 시 필수검사에서 제외
    if (String(row.DEL_YN || '').toUpperCase() === 'Y') return

    const missed = requiredColumns
      .filter((col) => isEmptyRequiredValue(row[col.field]))
      .map((col) => col.headerName)

    if (missed.length) {
      missingDetails.push(`${rowIndex + 1}행 [${missed.join(', ')}]`)
    }
  })

  if (!missingDetails.length) return

  const message = `필수값이 누락되었습니다.\n${missingDetails.slice(0, 10).join('\n')}${missingDetails.length > 10 ? '\n...' : ''}`
  if (typeof window !== 'undefined' && window && typeof window.alert === 'function') {
    window.alert(message)
  }
  throw new Error(message)
}

/**
 * 저장 API 로 보낼 행인지 판별 (`__rowState` 가 C/U/D 중 하나).
 * @param {object} row
 * @returns {boolean}
 */
export function isChangedGridRow(row) {
  if (!row || typeof row !== 'object') return false
  const state = String(row.__rowState || '').trim().toUpperCase()
  return SAVE_ROW_STATES.has(state)
}

/**
 * API 전송 전 클라이언트 전용 필드 제거 (백엔드·DB에 없는 키).
 * @param {object} row
 * @returns {object}
 */
function sanitizeRowForSave(row) {
  if (!row || typeof row !== 'object') return row
  const out = { ...row }
  delete out.__rowStateBeforeDelete
  delete out.__originData
  return out
}

/**
 * 그리드 전체 행 중 변경된 행만 반환 (내부 공통).
 * @param {{ getAllRows?: () => object[] }} gridRef
 * @returns {object[]}
 */
function collectChangedGridRows(gridRef) {
  if (!gridRef || typeof gridRef.getAllRows !== 'function') return []
  const rows = gridRef.getAllRows()
  if (!Array.isArray(rows)) return []
  return rows.filter(isChangedGridRow)
}

/**
 * 저장 확인 팝업용 추가/수정/삭제 건수 집계.
 * @param {{ getAllRows?: () => object[] }} gridRef
 * @returns {{ created: number, updated: number, deleted: number, total: number }}
 */
export function summarizeGridSaveChanges(gridRef) {
  const rows = collectChangedGridRows(gridRef)
  let created = 0
  let updated = 0
  let deleted = 0
  rows.forEach((row) => {
    const state = String(row.__rowState || '').trim().toUpperCase()
    if (state === 'C') created += 1
    else if (state === 'U') updated += 1
    else if (state === 'D') deleted += 1
  })
  return {
    created,
    updated,
    deleted,
    total: rows.length
  }
}

/**
 * 저장 전 확인 다이얼로그 → 확인 시 {@link collectGridRowsForSave} 결과 반환.
 *
 * - 변경 없음: warning 후 reject (`GRID_SAVE_CANCELLED`)
 * - 취소/닫기: Element UI reject → {@link isGridSaveCancelled} 로 판별
 *
 * @param {{ getAllRows?: () => object[], columns?: object[] }} gridRef
 * @returns {Promise<object[]>}
 */
export function confirmGridSave(gridRef) {
  const summary = summarizeGridSaveChanges(gridRef)
  if (!summary.total) {
    Message.warning('저장할 변경 내역이 없습니다.')
    return Promise.reject(new Error('GRID_SAVE_CANCELLED'))
  }
  const message = `추가 ${summary.created}건<br>수정 ${summary.updated}건<br>삭제 ${summary.deleted}건`
  return MessageBox.confirm(message, '저장하시겠습니까?', {
    confirmButtonText: '확인',
    cancelButtonText: '취소',
    type: 'warning',
    dangerouslyUseHTMLString: true
  }).then(() => collectGridRowsForSave(gridRef))
}

/**
 * confirmGridSave / MessageBox 취소 여부 (catch 에서 저장 중단 판별).
 * @param {*} error - catch 인자 ('cancel' | 'close' | Error)
 * @returns {boolean}
 */
export function isGridSaveCancelled(error) {
  if (error === 'cancel' || error === 'close') return true
  return !!(error && error.message === 'GRID_SAVE_CANCELLED')
}

/**
 * 저장 API body.list 용 변경 행 수집 (필수값 검사 포함).
 *
 * @param {{ getAllRows?: () => object[], columns?: object[] }} gridRef - ref="mainGrid" 등 AgGrid
 * @returns {object[]} C/U/D 행만, sanitize 적용
 * @throws {Error} 필수값 누락 시
 */
export function collectGridRowsForSave(gridRef) {
  const sanitizedRows = collectChangedGridRows(gridRef).map(sanitizeRowForSave)
  assertRequiredGridFields(gridRef, sanitizedRows)
  return sanitizedRows
}

/**
 * 템플릿에서 `afterDelete` 만 붙일 때 쓰는 빈 옵션 객체(스프레드용).
 * 물리 삭제는 오직 `__rowState === 'C'`(신규) 행만 수행한다.
 */
export const GRID_DELETE_SELECTION_TEMPLATE_OPTS = Object.freeze({})

/**
 * 삭제 체크박스 컬럼 선택 시 `selectionChanged` 에 연결.
 *
 * - **신규(`__rowState === 'C'`)**: 그리드에서 즉시 제거 (`applyTransaction({ remove })`)
 * - **기존/수정 행**: 논리삭제 — `DEL_YN='Y'`, `__rowState='D'`, 이전 상태는 `__rowStateBeforeDelete`
 * - **체크 해제**: `__rowStateBeforeDelete` 가 있는 행만 복구 (체크박스로 삭제 표시한 경우만)
 *
 * @param {object|null|undefined} gridApi - `this.$refs.mainGrid.gridApi`
 * @param {{ afterDelete?: () => void }} [opts] - 삭제 처리 후 콜백(건수 갱신 등)
 */
export function applyGridCheckboxSelectionDelete(gridApi, opts = {}) {
  if (!gridApi) return

  const removeRows = []
  gridApi.forEachNode((node) => {
    if (!node || !node.data) return
    const row = node.data
    const selected = node.isSelected()

    if (selected) {
      if (row.__rowState === 'C') {
        removeRows.push(row)
        return
      }
      const delY = String(row.DEL_YN || '').toUpperCase() === 'Y'
      const alreadyMarked = delY && row.__rowState === 'D'
      if (!alreadyMarked) {
        row.__rowStateBeforeDelete =
          row.__rowState !== undefined && row.__rowState !== null ? row.__rowState : ''
        row.DEL_YN = 'Y'
        row.__rowState = 'D'
        node.setData({ ...row })
      }
      return
    }

    // 체크 해제: 체크박스로 표시한 논리삭제만 복구(수동 DEL_YN 편집 등은 __rowStateBeforeDelete 없음)
    if (
      row.__rowState === 'D' &&
      String(row.DEL_YN || '').toUpperCase() === 'Y' &&
      Object.prototype.hasOwnProperty.call(row, '__rowStateBeforeDelete')
    ) {
      const prev = row.__rowStateBeforeDelete
      row.DEL_YN = 'N'
      row.__rowState = prev !== undefined && prev !== null ? prev : ''
      delete row.__rowStateBeforeDelete
      node.setData({ ...row })
    }
  })

  if (removeRows.length) {
    gridApi.applyTransaction({ remove: removeRows })
  }
  gridApi.refreshCells({ columns: ['__rowState', 'DEL_YN'], force: true })
  if (typeof opts.afterDelete === 'function') opts.afterDelete()
}
