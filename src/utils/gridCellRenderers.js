/**
 * 공통 AG Grid cellRenderer 유틸.
 * - 각 화면에서 반복되는 DOM 생성 로직(밑줄 텍스트/조건부 체크박스)을 공통화한다.
 * - 화면에서는 "필드명/활성 조건"만 옵션으로 주고 재사용할 수 있다.
 */

/**
 * 밑줄 텍스트 렌더러 팩토리.
 * @param {Object} options
 * @param {string} [options.color='#111827'] 텍스트 색상
 * @param {boolean} [options.underline=true] 밑줄 여부
 * @param {string} [options.cursor='pointer'] 마우스 커서 스타일
 * @returns {(params: any) => HTMLElement}
 */
export function createUnderlineTextRenderer(options = {}) {
  const { color = '#111827', underline = true, cursor = 'pointer' } = options

  return (params) => {
    const span = document.createElement('span')
    span.textContent = params && params.value != null ? String(params.value) : ''
    span.style.color = color
    span.style.textDecoration = underline ? 'underline' : 'none'
    span.style.cursor = cursor
    return span
  }
}

/**
 * 조건부 활성 체크박스 렌더러 팩토리.
 * @param {Object} options
 * @param {string} options.targetField 체크 변경 시 setDataValue 할 대상 필드명
 * @param {string} options.enableWhenField 활성/비활성 판단용 필드명
 * @param {Array<string>} [options.enableWhenValues=[]] 활성화 허용 값 목록
 * @returns {(params: any) => HTMLElement}
 */
export function createConditionalCheckboxRenderer(options = {}) {
  const {
    targetField = 'ADD_PASS_YN',
    enableWhenField = 'PASS_YN',
    enableWhenValues = ['불합격']
  } = options

  return (params) => {
    if (params && params.eGridCell && params.eGridCell.classList) {
      params.eGridCell.classList.add('ag-custom-checkbox-cell')
    }
    const wrap = document.createElement('span')
    wrap.className = 'ag-custom-checkbox-renderer'
    wrap.style.display = 'flex'
    wrap.style.alignItems = 'center'
    wrap.style.justifyContent = 'center'
    wrap.style.width = '100%'
    wrap.style.height = '100%'

    const rawValue = params && params.data ? params.data[enableWhenField] : ''
    const judgeValue = String(rawValue == null ? '' : rawValue)
    const enabled = enableWhenValues.includes(judgeValue)

    /**
     * AG Grid 기본 체크박스 스타일 구조를 그대로 사용해
     * 삭제 컬럼 체크박스와 시각적으로 통일한다.
     */
    const checkbox = document.createElement('span')
    checkbox.className = 'ag-selection-checkbox'
    checkbox.style.display = 'inline-flex'
    checkbox.style.alignItems = 'center'
    checkbox.style.justifyContent = 'center'
    checkbox.style.cursor = enabled ? 'pointer' : 'default'
    checkbox.style.opacity = enabled ? '1' : '0.55'
    checkbox.style.lineHeight = '1'

    const icon = document.createElement('span')
    const isChecked = !!(params && params.value)
    icon.className = isChecked ? 'ag-icon ag-icon-checkbox-checked' : 'ag-icon ag-icon-checkbox-unchecked'
    icon.setAttribute('unselectable', 'on')
    icon.setAttribute('role', 'presentation')

    checkbox.appendChild(icon)
    checkbox.addEventListener('click', () => {
      if (!enabled) return
      if (!params || !params.node || typeof params.node.setDataValue !== 'function') return
      const nextChecked = !isChecked
      params.node.setDataValue(targetField, nextChecked)
    })

    wrap.appendChild(checkbox)
    return wrap
  }
}

/**
 * 일반 체크박스 렌더러 팩토리.
 * @param {Object} options
 * @param {string} options.targetField 체크 변경 시 setDataValue 할 대상 필드명
 * @param {(params:any)=>boolean} [options.enabledWhen] 체크박스 활성화 조건 함수
 * @returns {(params: any) => HTMLElement}
 */
export function createCheckboxRenderer(options = {}) {
  const {
    targetField = '',
    enabledWhen = null
  } = options

  return (params) => {
    if (params && params.eGridCell && params.eGridCell.classList) {
      params.eGridCell.classList.add('ag-custom-checkbox-cell')
    }
    const wrap = document.createElement('span')
    wrap.className = 'ag-custom-checkbox-renderer'
    wrap.style.display = 'flex'
    wrap.style.alignItems = 'center'
    wrap.style.justifyContent = 'center'
    wrap.style.width = '100%'
    wrap.style.height = '100%'

    const enabled = typeof enabledWhen === 'function' ? !!enabledWhen(params) : true

    const checkbox = document.createElement('span')
    checkbox.className = 'ag-selection-checkbox'
    checkbox.style.display = 'inline-flex'
    checkbox.style.alignItems = 'center'
    checkbox.style.justifyContent = 'center'
    checkbox.style.cursor = enabled ? 'pointer' : 'default'
    checkbox.style.opacity = enabled ? '1' : '0.55'
    checkbox.style.lineHeight = '1'

    const icon = document.createElement('span')
    const isChecked = !!(params && params.value)
    icon.className = isChecked ? 'ag-icon ag-icon-checkbox-checked' : 'ag-icon ag-icon-checkbox-unchecked'
    icon.setAttribute('unselectable', 'on')
    icon.setAttribute('role', 'presentation')

    checkbox.appendChild(icon)
    checkbox.addEventListener('click', () => {
      if (!enabled) return
      if (!targetField) return
      if (!params || !params.node || typeof params.node.setDataValue !== 'function') return
      const nextChecked = !isChecked
      params.node.setDataValue(targetField, nextChecked)
    })

    wrap.appendChild(checkbox)
    return wrap
  }
}
