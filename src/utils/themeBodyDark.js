/** 다크 모드 시 append-to-body(모달·메시지 등)에 동일 톤 적용용 body 클래스 */
export const THEME_DARK_BODY_CLASS = 'theme-dark-popup'

export function setBodyThemeDark(isDark) {
  if (typeof document === 'undefined') return
  document.body.classList.toggle(THEME_DARK_BODY_CLASS, !!isDark)
}

export function clearBodyThemeDark() {
  if (typeof document === 'undefined') return
  document.body.classList.remove(THEME_DARK_BODY_CLASS)
}
