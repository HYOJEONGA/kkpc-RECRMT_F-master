import Message from '@/utils/message'
import day from 'dayjs'
import store from '@/store'
import { isMobile } from '@/utils/check'
import _ from 'lodash'

/**
 * AG-Grid Factory (v30)
 * 기존 그리드 유틸 기능을 AG-Grid v30로 구현
 * v30는 Vue 컴포넌트 기반이므로 외부에서 받은 gridApi를 사용
 */
let AgGridFactory = function(gridRef, options) {
  // ESS 모듈이 제거된 환경에서는 결재 상태 URL 조회 API를 사용하지 않는다.
  const getApprovalStateUrl = null
  let gridApi = null // 외부에서 주입됨 (onGridReady 시)
  let columnApi = null
  let rowData = []
  let inited = false
  let selectedRowIndex = -1 // 선택된 행 인덱스 추적
  let prevSelectedRowIndex = -1
  let selectedColField = null
  let prevSelectedColField = null

  const rowStates = new Map()
  const originalData = new Map()

  const colors = {
    background: {
      none: '#ffffff',
      editable: '#d9e7f1',
      error: '#f0c2c2',
      success: '#58ed8e',
      created: '#fffccf',
      updated: '#c6f0c2',
      valided: '#e6f7ff'
    },
    foreground: {
      link: '#0000ff'
    }
  }

  const legacyGridOnlyOptions = ['edit', 'panel', 'checkBar', 'stateBar', 'display', 'select', 'sorting', 'footer']
  let columnDefs = []

  // 행 선택 이벤트 핸들러
  function onSelectionChanged() {
    if (!gridApi) return

    const selectedRows = gridApi.getSelectedRows()
    if (selectedRows.length > 0) {
      const newSelectedRowIndex = gridApi.getSelectedNodes()[0].rowIndex
      const selectedNode = gridApi.getSelectedNodes()[0]

      console.log('[AgGrid] 선택된 행:', newSelectedRowIndex)

      // 이전 선택 열 헤더 초기화
      if (prevSelectedColField) {
        resetHeaderStyle(prevSelectedColField)
        prevSelectedColField = null
      }

      // 현재 선택 행 업데이트
      prevSelectedRowIndex = selectedRowIndex
      selectedRowIndex = newSelectedRowIndex

      // redrawRows로 getRowStyle 재평가
      if (gridApi.redrawRows) {
        gridApi.redrawRows()
      } else if (gridApi.refreshCells) {
        gridApi.refreshCells({ force: true })
      }

      // 선택된 행의 첫 번째 데이터 컬럼을 찾아 해당 열 헤더만 변경
      const dataKeys = selectedNode.data ? Object.keys(selectedNode.data).filter(k => k !== '__rowNum') : []
      if (dataKeys.length > 0) {
        selectedColField = dataKeys[0]
        updateHeaderStyleForColumn(selectedColField, true)
        prevSelectedColField = selectedColField
      }
    } else {
      // 선택 해제 시
      if (prevSelectedColField) {
        resetHeaderStyle(prevSelectedColField)
        prevSelectedColField = null
      }
      prevSelectedRowIndex = selectedRowIndex
      selectedRowIndex = -1
      selectedColField = null
      if (gridApi.redrawRows) {
        gridApi.redrawRows()
      } else if (gridApi.refreshCells) {
        gridApi.refreshCells({ force: true })
      }
    }
  }

  // 특정 열의 헤더 색상만 변경
  function updateHeaderStyleForColumn(colField, isSelected) {
    if (!gridRef) return

    const headers = gridRef.querySelectorAll('.ag-header-cell-text')
    headers.forEach(header => {
      const colElement = header.closest('.ag-header-cell')
      if (colElement) {
        const headerContainer = header.closest('.ag-header-cell')
        const headerText = headerContainer && headerContainer.textContent ? headerContainer.textContent.trim() : ''

        // columnDefs에서 해당 필드의 헤더명을 찾아 비교
        const targetColDef = columnDefs.find(col => col.field === colField)
        if (targetColDef && headerText === targetColDef.headerName) {
          if (isSelected) {
            header.parentElement.style.backgroundColor = '#555555'
            header.parentElement.style.color = '#ffffff'
            console.log('[AgGrid] 헤더 색상 변경:', colField, '-> 짙은 회색')
          } else {
            header.parentElement.style.backgroundColor = '#d4d7db'
            header.parentElement.style.color = '#262626'
            console.log('[AgGrid] 헤더 색상 초기화:', colField)
          }
        }
      }
    })
  }

  // 특정 열의 헤더 색상 초기화
  function resetHeaderStyle(colField) {
    updateHeaderStyleForColumn(colField, false)
  }

  return {
    // ==================== Setter Methods ====================
    /**
     * AgGrid.vue의 onGridReady에서 gridApi 주입
     * v30는 Vue 컴포넌트 기반이므로 외부에서 gridApi를 받음
     */
    setGridApi(api, colApi) {
      gridApi = api
      columnApi = colApi
      console.log('[AgGrid] gridApi 주입 완료:', !!gridApi)

      // 이미 설정된 rowData가 있으면 gridApi에 반영
      if (rowData && rowData.length > 0 && gridApi && gridApi.setRowData) {
        gridApi.setRowData(rowData)
        console.log('[AgGrid] setGridApi 호출 시 기존 rowData 반영:', rowData.length, '행')
      }

      // onSelectionChanged 이벤트 등록
      if (gridApi && gridApi.addEventListener) {
        gridApi.addEventListener('selectionChanged', onSelectionChanged)
        console.log('[AgGrid] onSelectionChanged 이벤트 등록')
      }
    },

    // ==================== Getter Methods ====================
    getGridApi() {
      return gridApi
    },
    getColumnApi() {
      return columnApi
    },
    getColumnDefs() {
      return columnDefs
    },
    getRowData() {
      return rowData
    },
    g() {
      return gridApi
    },
    a() {
      return gridApi
    },
    c() {
      return columnApi
    },

    // ==================== Grid Initialization ====================
    initGrid(fields, columns) {
      if (!columns) {
        console.warn('[AgGrid] columns를 제공하지 않았습니다.')
        return false
      }

      console.log('[AgGrid] initGrid 시작:', columns.length, '개 컬럼')
      console.log('[AgGrid] 첫 컬럼 구조:', columns[0])

      // fields에서 fieldName별로 dataType 매핑
      const fieldDataTypeMap = {}
      if (fields && Array.isArray(fields)) {
        fields.forEach(field => {
          fieldDataTypeMap[field.fieldName] = field.dataType
        })
      }
      console.log('[AgGrid] fieldDataTypeMap:', Object.keys(fieldDataTypeMap).slice(0, 5))

      // 순번 컬럼 추가 (맨 앞)
      const rowNumberColDef = {
        field: '__rowNum',
        headerName: '순번',
        flex: 0.8,
        minWidth: 50,
        maxWidth: 70,
        sortable: false, // 정렬 불가능
        filter: false, // 필터 불가능
        resizable: false,
        suppressMovable: true,
        suppressSorting: true, // 정렬 아이콘도 표시 안 함
        valueGetter: params => params.node.rowIndex !== null ? params.node.rowIndex + 1 : '', // 무조건 현재 뷰의 인덱스 기준
        cellStyle: { textAlign: 'center', fontWeight: 'bold' }
      }

      columnDefs = [rowNumberColDef, ...columns.map(col => {
        // 헤더명 추출: header.text > headerName > name 우선순위
        let headerName = col.headerName
        if (!headerName && col.header && col.header.text) {
          headerName = col.header.text
        }
        if (!headerName) {
          headerName = col.name || col.fieldName || ''
        }

        const fieldName = col.field || col.fieldName
        const dataType = col.dataType || fieldDataTypeMap[fieldName]

        const colDef = {
          field: fieldName,
          headerName: headerName,
          flex: col.width ? (col.width / 100) : 1, // width를 flex 비율로 변환 (100px → flex: 1)
          editable: col.editable !== false,
          sortable: col.sortable !== false,
          filter: col.filter !== false,
          resizable: true,
          cellStyle: (params) => {
            // 선택된 행에 연한 파랑색 배경 적용
            if (params.node.rowIndex === selectedRowIndex) {
              return { backgroundColor: '#e8f4fd' } // 연한 파랑색
            }
            return {}
          }
        }

        // visible을 hide로 변환 (AG-Grid v31 방식)
        if (col.hasOwnProperty('visible')) {
          colDef.hide = !col.visible
          console.log(`[AgGrid] visible 변환: ${fieldName} - visible: ${col.visible} -> hide: ${colDef.hide}`)
        }

        if (col.cellRenderer) {
          colDef.cellRenderer = col.cellRenderer
        }

        if (col.cellEditor) {
          colDef.cellEditor = col.cellEditor
          colDef.cellEditorParams = col.cellEditorParams || {}
        }

        // datetime 포맷 처리
        if (dataType === 'datetime') {
          const datetimeFormat = (col.styles && col.styles.datetimeFormat) || col.datetimeFormat || 'YYYY.MM.DD'
          console.log(`[AgGrid] datetime 포맷 설정 - ${colDef.field}: ${datetimeFormat}`)

          colDef.valueFormatter = (params) => {
            if (!params.value) return ''
            try {
              // 문자열이면 파싱, 숫자면 밀리초로 처리
              const parsed = typeof params.value === 'string' ? params.value : params.value
              let formatted = ''

              if (datetimeFormat === 'yyyyMMdd' || datetimeFormat === 'YYYYMMDD') {
                formatted = day(parsed).format('YYYY.MM.DD')
              } else if (datetimeFormat === 'HH:mm') {
                formatted = day(parsed).format('HH:mm')
              } else if (datetimeFormat === 'yyyy.MM.dd') {
                formatted = day(parsed).format('YYYY.MM.DD')
              } else {
                formatted = day(parsed).format(datetimeFormat)
              }
              return formatted
            } catch (err) {
              console.warn('[AgGrid] 날짜 포맷 에러:', err, params.value, datetimeFormat)
              return params.value
            }
          }
        }

        return colDef
      })]

      console.log('[AgGrid] columnDefs 설정:', columnDefs.length, '개')
      console.log('[AgGrid] 첫 columnDef:', columnDefs[0])

      // v30: 그리드는 Vue 컴포넌트에서 생성되므로 여기서는 설정만 함
      // gridApi는 나중에 onGridReady에서 setGridApi()를 통해 주입됨
      console.log('[AgGrid] columnDefs 설정 완료. 그리드는 Vue 컴포넌트에서 생성됩니다.')

      // initGrid에서는 autoSetDynamicStyle을 호출하지 않음 (호출자가 명시적으로 호출)
      this.setRequireColumn(columns)
      this.setValidationColumn(columns)

      inited = true
      return true
    },

    // ==================== Style Methods ====================
    autoSetDynamicStyle(columns) {
      // AG-Grid v31: columnDefs에 cellStyle과 cellClassRules 추가
      columnDefs.forEach((colDef, idx) => {
        const col = columns[idx]
        if (!col) return

        console.log(`[AgGrid] 스타일 적용 ${idx}: ${colDef.field} (editable: ${col.editable}, dataType: ${col.dataType})`)

        // cellStyle을 사용하여 동적 스타일 적용
        colDef.cellStyle = (params) => {
          const row = params.data
          if (!row) return {}

          let style = {}
          const editable = col.editable !== false
          const actio = row.ACTIO

          // editable 여부에 따른 배경색
          if (editable && (actio !== 'M' || !col.isKey)) {
            style.backgroundColor = colors.background.editable
          }

          // VALIDYN 체크
          if (row.VALIDYN === 'X') {
            style.backgroundColor = colors.background.valided
          }

          // 링크 스타일 (STATE_T, 모바일 제외)
          if (!isMobile() && col.field === 'STATE_T' &&
              row.STATE_T !== '작성중' && row.STATE_T !== '회수' &&
              (row.APPNUM || row.APPNUM_2)) {
            style.color = colors.foreground.link
            style.textDecoration = 'underline'
            style.cursor = 'pointer'
          }

          // customStyle 콜백 지원
          if (col.customStyle && typeof col.customStyle === 'function') {
            col.customStyle(null, params.rowIndex, params.value, style)
          }

          return style
        }

        // cellClassRules: 기존 dynamicStyles를 AG-Grid 방식으로 구현
        colDef.cellClassRules = {
          'ag-cell-editable-bg': () => col.editable !== false,
          'ag-cell-valided-bg': (params) => {
            const row = params.data
            return row && row.VALIDYN === 'X'
          },
          'ag-cell-link-text': (params) => {
            const row = params.data
            if (isMobile()) return false
            return row && colDef.field === 'STATE_T' &&
                   row.STATE_T !== '작성중' && row.STATE_T !== '회수' &&
                   (row.APPNUM || row.APPNUM_2)
          }
        }
      })

      console.log('[AgGrid] autoSetDynamicStyle 완료 - columnDefs에 cellStyle/cellClassRules 적용')

      // AG-Grid v30: columnDefs 변경 후 반영
      if (gridApi && gridApi.setColumnDefs) {
        console.log('[AgGrid] gridApi.setColumnDefs 호출 - columnDefs 업데이트')
        gridApi.setColumnDefs(columnDefs)
      }
    },

    setRequireColumn(columns) {
      columns.forEach(col => {
        if (col.header && col.header.require) {
          if (!col.headerName) {
            col.headerName = col.name
          }
          col.headerName = col.headerName + ' *'

          if (col.useRequireValidation !== false) {
            if (!col.validations) col.validations = []

            const errorLevel = col.header.requireLevel || 'error'
            const compiled = _.template('${header}은(는) 반드시 입력해야 합니다.')
            col.validations.push({
              criteria: 'value is not empty',
              message: compiled({ header: col.headerName }),
              mode: 'always',
              level: errorLevel
            })
          }
        }
      })
    },

    setValidationColumn(columns) {
      const uniqueCols = columns.filter(col => col.header && col.header.unique)

      if (!uniqueCols.length || !gridApi) return

      gridApi.addEventListener('cellValueChanged', (event) => {
        const col = _.find(uniqueCols, { field: event.colDef.field })
        if (col) {
          const currentValue = event.newValue
          const allRows = gridApi.getDisplayedRowCount()

          for (let i = 0; i < allRows; i++) {
            const node = gridApi.getDisplayedRowAtIndex(i)
            if (node && node.rowIndex !== event.rowIndex) {
              const cellValue = node.data[event.colDef.field]
              if (cellValue === currentValue) {
                const compiled = _.template('${header}은(는) 고유해야 합니다.')
                Message.error(compiled({ header: col.headerName || col.name }))
                event.node.setDataValue(event.colDef, event.oldValue)
                break
              }
            }
          }
        }
      })
    },

    // ==================== Data Methods ====================
    getAllData() {
      return rowData
    },

    getGridInitStatData() {
      return rowData.map(row => {
        this.initRow(row)
        return row
      })
    },

    setCreatedRowStatus(gridData, row) {
      if (!row || row.dataRow === undefined) return
      const target = gridData[row.dataRow]
      if (target) {
        this.initRow(target)
        Object.assign(target, row)
        target.recv_status = target.ret_code === 'Y' ? 'success' : 'error'
      }
    },

    setUpdatedRowStatus(gridData, row) {
      if (!row || row.dataRow === undefined) return
      const target = gridData[row.dataRow]
      if (target) {
        this.initRow(target)
        Object.assign(target, row)
        target.recv_status = target.ret_code === 'Y' ? 'success' : 'error'
      }
    },

    restoreGridCreatedDataStatus(row) {
      if (!row || row.dataRow === undefined || row.ret_code === 'Y') return
      rowStates.set(row.dataRow, 'created')
    },

    restoreGridUpdatedDataStatus(row) {
      if (!row || row.dataRow === undefined || row.ret_code === 'Y') return
      rowStates.set(row.dataRow, 'updated')
    },

    initRow(row) {
      row.ret_code = ''
      row.ret_msg = ''
      row.recv_status = ''
      row.is_change = ''
    },

    // ==================== Row Manipulation ====================
    copyAndInsertRow(targetRow = 0) {
      if (!gridApi || rowData.length === 0) return

      const selectedNodes = gridApi.getSelectedNodes()
      if (selectedNodes.length === 0) return

      const currentData = _.cloneDeep(selectedNodes[0].data)
      this.initRow(currentData)
      delete currentData.__rowNum // __rowNum 제거 (재계산 위해)

      gridApi.applyTransaction({
        add: [currentData],
        addIndex: targetRow
      })

      // 신규 행 추가 후 모든 행의 순번 재계산
      this.recalculateRowNumbers()
    },

    deletCheckRow() {
      if (!gridApi) return

      const selectedNodes = gridApi.getSelectedNodes()
      if (selectedNodes.length === 0) {
        Message.warning('삭제할 행을 선택해주세요.')
        return
      }

      selectedNodes.forEach(node => {
        rowStates.set(node.rowIndex, 'deleted')
      })

      gridApi.applyTransaction({
        remove: selectedNodes.map(n => n.data)
      })

      // 행 삭제 후 모든 행의 순번 재계산
      this.recalculateRowNumbers()
    },

    fillByJson(data, isCreated = false) {
      // v30: gridApi 없이도 rowData를 먼저 설정하고, gridApi 설정 후 반영됨
      try {
        rowData = Array.isArray(data) ? data : (data ? [data] : [])

        // 데이터 로드 시 순번(__rowNum) 명시적으로 추가
        rowData.forEach((row, index) => {
          if (row && typeof row === 'object') {
            row.__rowNum = index + 1
          }
          // 행 상태 초기화
          rowStates.set(index, isCreated ? 'created' : '')
          originalData.set(index, { ...row })
        })

        console.log('[AgGrid] fillByJson 성공:', rowData.length, '행 로드됨 (순번 추가 완료)')

        if (isCreated) {
          this.setAllRowState('created')
        }

        // gridApi가 초기화되어 있으면 반영
        if (gridApi && gridApi.setRowData) {
          gridApi.setRowData(rowData)
          console.log('[AgGrid] gridApi에 rowData 반영 완료')

          // 헤더 스타일 직접 적용 (CSS 우선순위 문제 해결)
          this.applyHeaderStyles()
        } else if (gridApi) {
          // setRowData가 없으면 단순히 rowData 메모리에만 저장
          console.log('[AgGrid] setRowData 메서드가 없어서 rowData 메모리에만 저장됨')
        }

        return true
      } catch (err) {
        console.error('[AgGrid] fillByJson 에러:', err)
        return false
      }
    },

    applyHeaderStyles() {
      if (!gridRef) return

      try {
        // 헤더 셀 찾기
        const headerCells = gridRef.querySelectorAll('.ag-header-cell, .ag-header-group-cell')
        const headerRows = gridRef.querySelectorAll('.ag-header-row')

        console.log('[AgGrid] applyHeaderStyles - 헤더셀:', headerCells.length, '헤더행:', headerRows.length)

        // 헤더 행 스타일
        headerRows.forEach(row => {
          row.style.backgroundColor = '#d4d7db'
          row.style.borderBottom = '1px solid #999'
        })

        // 헤더 셀 스타일
        headerCells.forEach((cell, idx) => {
          cell.style.backgroundColor = '#d4d7db'
          cell.style.color = '#262626'
          cell.style.textAlign = 'center'
          cell.style.display = 'flex'
          cell.style.alignItems = 'center'
          cell.style.justifyContent = 'center'

          // 헤더 셀 내부의 모든 자식 요소도 중앙정렬
          const allChildren = cell.querySelectorAll('*')
          allChildren.forEach(child => {
            child.style.textAlign = 'center'
            child.style.justifyContent = 'center'
          })

          // 헤더 셀 내부의 텍스트 노드도 중앙정렬
          const headerLabel = cell.querySelector('.ag-header-cell-text, .ag-header-label')
          if (headerLabel) {
            headerLabel.style.width = '100%'
            headerLabel.style.textAlign = 'center'
            headerLabel.style.display = 'flex'
            headerLabel.style.justifyContent = 'center'
            headerLabel.style.alignItems = 'center'
          }

          // 마지막 셀 제외 우측 보더
          if (idx < headerCells.length - 1) {
            cell.style.borderRight = '1px solid #999'
          }
        })

        // 셀 보더 스타일
        const cells = gridRef.querySelectorAll('.ag-cell')
        cells.forEach(cell => {
          const rect = cell.getBoundingClientRect()
          const isLastColumn = cell.classList.contains('ag-cell-last')
          if (!isLastColumn) {
            cell.style.borderRight = '1px solid #d1d6d9'
          }
        })

        // 행 보더 스타일
        const rows = gridRef.querySelectorAll('.ag-row')
        rows.forEach(row => {
          row.style.borderBottom = '1px solid #d1d6d9'
        })

        console.log('[AgGrid] 헤더/셀 스타일 적용 완료')
      } catch (err) {
        console.warn('[AgGrid] applyHeaderStyles 에러:', err)
      }
    },

    fillByCsv(data, isCreated = false) {
      const lines = data.split('\n')
      const headers = lines[0].split(',')
      const parsedData = []

      for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim() === '') continue
        const values = lines[i].split(',')
        const row = {}
        headers.forEach((header, idx) => {
          row[header.trim()] = values[idx] ? values[idx].trim() : ''
        })
        parsedData.push(row)
      }

      this.fillByJson(parsedData, isCreated)
    },

    getCurrent() {
      if (!gridApi) return { dataRow: -1 }
      const selectedNodes = gridApi.getSelectedNodes()
      if (selectedNodes.length === 0) return { dataRow: -1 }
      return {
        dataRow: selectedNodes[0].rowIndex,
        column: 0,
        itemIndex: selectedNodes[0].rowIndex
      }
    },

    getCurrentDataRow() {
      const current = this.getCurrent()
      return current.dataRow === -1 ? {} : (rowData[current.dataRow] || {})
    },

    getCurrentData() {
      const current = this.getCurrent()
      return current.dataRow === -1 ? {} : (rowData[current.dataRow] || {})
    },

    // ==================== Save Methods ====================
    getDataForSave() {
      const gridSaveData = {
        updated: [],
        created: [],
        deleted: []
      }

      rowData.forEach((row, idx) => {
        const state = rowStates.get(idx)
        const original = originalData.get(idx)

        if (state === 'deleted') {
          row.dataRow = idx
          gridSaveData.deleted.push(row)
        } else if (state === 'created') {
          row.dataRow = idx
          gridSaveData.created.push(row)
        } else if (state === 'updated' || (original && !_.isEqual(row, original))) {
          row.dataRow = idx
          gridSaveData.updated.push(row)
        }
      })

      return gridSaveData
    },

    setAllRowState(state) {
      rowData.forEach((_, idx) => {
        rowStates.set(idx, state)
      })
    },

    addRow(setData = {}) {
      if (!gridApi) return

      const newRow = {
        ...setData,
        recv_status: '',
        is_change: ''
      }
      delete newRow.__rowNum // __rowNum 제거 (재계산 위해)

      const selectedNodes = gridApi.getSelectedNodes()
      if (selectedNodes.length > 0) {
        gridApi.applyTransaction({
          add: [newRow],
          addIndex: selectedNodes[0].rowIndex + 1
        })
      } else {
        gridApi.applyTransaction({ add: [newRow] })
      }

      const newIdx = rowData.length
      rowStates.set(newIdx, 'created')

      // 신규 행 추가 후 모든 행의 순번 재계산
      this.recalculateRowNumbers()

      const lastRowIndex = gridApi.getDisplayedRowCount() - 1
      gridApi.setFocusedCell(lastRowIndex, 0, true)
    },

    // ==================== Row Number Recalculation ====================
    /**
     * 모든 행의 순번(__rowNum)을 현재 표시 순서대로 재계산
     * 정렬, 필터링, 행 추가/삭제 후 호출됨
     */
    recalculateRowNumbers() {
      if (!gridApi) return

      const displayedRows = gridApi.getRenderedNodes()
      console.log('[AgGrid] 순번 재계산 시작 - 표시된 행 수:', displayedRows.length)

      displayedRows.forEach((node, index) => {
        if (node.data) {
          node.data.__rowNum = index + 1
        }
      })

      // 순번 컬럼만 갱신
      gridApi.refreshCells({
        columns: ['__rowNum'],
        force: true
      })

      console.log('[AgGrid] 순번 재계산 완료')
    },
    eventSetter(eventName, func) {
      if (!gridApi) return
      gridApi.addEventListener(eventName, func)
    },

    onDataCellClickedApplyStateViewer(clickFunc, dblClickFunc, title = '결제 진행 상태', targetCol = 'APPNUM') {
      if (!gridApi) return

      gridApi.addEventListener('cellClicked', (event) => {
        if (event.colDef.field === 'STATE_T') {
          const rowData = event.data
          if (rowData && rowData.STATE_T !== '작성중' && rowData.STATE_T !== '회수' && rowData[targetCol]) {
            // ESS API 제거 상태에서는 기존 결재진행상태 팝업 연동을 건너뛴다.
            if (typeof getApprovalStateUrl !== 'function') {
              if (clickFunc && typeof clickFunc === 'function') {
                clickFunc(event)
              }
              return
            }
            const reqObj = {
              appnum: rowData[targetCol],
              pernr: rowData.PERNR
            }
            getApprovalStateUrl(reqObj).then(res => {
              if (res.gwurl && window.jglib) {
                window.jglib.openApprovalPopup(res.gwurl, title, false)
              }
            }).catch(() => {})
          }
        }
        if (clickFunc && typeof clickFunc === 'function') {
          clickFunc(event)
        }
      })

      gridApi.addEventListener('cellDoubleClicked', (event) => {
        if (event.colDef.field !== 'STATE_T' && dblClickFunc && typeof dblClickFunc === 'function') {
          dblClickFunc(event)
        }
      })
    },

    // ==================== Dynamic Invocation ====================
    gInvoke(func, ...params) {
      if (gridApi && gridApi[func]) {
        return gridApi[func](...params)
      }
      console.warn(`[AgGrid] Method ${func} not found on gridApi`)
    },

    aInvoke(func, ...params) {
      if (gridApi && gridApi[func]) {
        return gridApi[func](...params)
      }
      console.warn(`[AgGrid] Method ${func} not found on gridApi`)
    },

    cInvoke(func, ...params) {
      if (columnApi && columnApi[func]) {
        return columnApi[func](...params)
      }
      console.warn(`[AgGrid] Method ${func} not found on columnApi`)
    },

    // ==================== Column Sizing ====================
    autoSizeAllColumns() {
      if (!gridApi) return
      gridApi.autoSizeAllColumns()
    },

    // ==================== Excel Export ====================
    excelDown(fileName) {
      if (!gridApi) return

      const finalFileName = fileName && fileName.trim() ? `${fileName.trim()}.xlsx` : 'gridExport.xlsx'

      gridApi.exportDataAsExcel({
        fileName: finalFileName,
        onlySelected: false,
        allColumns: true
      })

      Message.success('엑셀 다운로드가 완료되었습니다.')
    },

    // ==================== Cleanup ====================
    destroy() {
      if (gridApi) {
        gridApi.destroy()
        gridApi = null
      }
      columnApi = null
      rowData = []
      rowStates.clear()
      originalData.clear()
      inited = false
    }
  }
}

export default AgGridFactory
