/**
 * 그리드 "삭제" 체크박스 컬럼 정의 등 템플릿 전용 상수.
 * 선택 행 삭제 처리 로직은 `@/utils/gridSavePayload` 의 `applyGridCheckboxSelectionDelete` 를 사용한다.
 */

export const tplGridDeleteColumn = {
  colId: 'tplRowSelect',
  headerName: '삭제',
  width: 110,
  maxWidth: 120,
  minWidth: 100,
  flex: 0,
  sortable: false,
  filter: false,
  resizable: false,
  suppressMenu: true,
  checkboxSelection: true,
  headerCheckboxSelection: true,
  headerCheckboxSelectionFilteredOnly: false
}

/** 이중·삼중 그리드 등 행 이동용 체크박스 (삭제가 아닌 선택) */
export const tplGridTransferSelectColumn = {
  ...tplGridDeleteColumn,
  headerName: '선택'
}
