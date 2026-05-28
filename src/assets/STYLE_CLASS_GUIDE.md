# 스타일 클래스 디자인 가이드

`src/assets` 폴더의 `css/less` 파일에 정의된 주요 커스텀 클래스 기준 가이드입니다.  
(`.lss` 파일은 현재 폴더 내 존재하지 않음)

## 1) Grid 스타일

### `ag-grid-custom.css`
- `.ag-grid-container`: AG Grid 전체 컨테이너 (`width:100%`, `height:100%`, `min-height:300px`)
- `.ag-cell-editable-bg`: 편집 가능 셀 배경 강조 (`background-color: #d9e7f1`)
- `.ag-cell-valided-bg`: 검증 완료 셀 강조 (`background-color: #e6f7ff`)
- `.ag-cell-link-text`: 링크형 셀 텍스트 (`underline`, `pointer`, `blue`)
- `[col-id='__rowNum'] .ag-cell-value`: 행번호 셀 중앙 정렬/굵게

### `aggrid.less`
- `.ag-grid-wrapper`: 그리드 래퍼 레이아웃 (`display:flex`, `flex-direction:column`)
- `.row-selected`: 선택 행 배경 커스터마이징 (`#d2e7fe`)
- `.ag-cell-focus`(wrapper 내부): 포커스 셀 윤곽선 강조 (`outline: 2px solid #1976d2`)
- 정렬 아이콘 오버라이드 영역: 기본 아이콘 대신 `▲/▼` 텍스트 표시

## 2) Table/Form 컴포넌트

### `table.less`
- `.tbl_border`: 단순 테이블 보더 유틸
- `.tbl_box`: 레거시 테이블 래퍼(상단 보더 강조)
- `.table_basic`: 기본 테이블 스킨
- `.table_list`: 목록형 테이블 hover 강조
- `.table_view`, `.table_write`: 상세/입력형 테이블 변형
- `.uiframe_pgnv`: 페이징 영역 래퍼
- `.table_row_basic`: 가로형 테이블 보더 보정
- `.table_th_center`, `.table_td_center`: 헤더/바디 중앙정렬
- `.action-list`: 테이블 액션 버튼 스킨

### `form.less`
- `.focus_border`, `.focus_border_btn`: 포커스 시 보더/링 강조
- `.frame_txt`, `.frame_txtarea`: 기본 텍스트 입력/텍스트에어리어
- `.frame_cbo`, `.frame_cbo-no_width`, `.frame_cbo_signin`: 셀렉트 박스 계열
- `.uiframe_box`, `.uiframe_box_custom_popup`: 폼 섹션 박스
- `.uiframe_lbl`, `.icon_lbl`, `.uiframe_lbl_req`, `.uiframe_lbl_srch`: 라벨 계열
- `.uiframe_txt`, `.uiframe_txtarea`, `.uiframe_cbo`, `.uiframe_chk`, `.uiframe_rdo`: 공통 입력 컨트롤 계열
- `.disabled_bg`, `.disabled`, `.input_disabled_clean`, `.retrieve_disabled`: 비활성/조회전용 상태
- `.working_hours_picker`, `.el_no_icon`, `.time_pickier_p`: 날짜/시간 입력 보정
- `.file_box`, `.file_btn`, `.file_btn_disabled`: 파일 업로드 UI
- `.multiselect`(및 하위): 멀티셀렉트 스킨
- `.jstree_box`, `.viewer_box`, `.table_thead_none`: 특수 케이스 유틸

### `button.less`
- `.btn_base`: 버튼 기본 골격
- `.btn_pg_clr1`, `.btn_pg_clr2`: 페이지 액션 1/2
- `.btn_con_clr1`, `.btn_con_clr2`: 컨텐츠 액션 1/2
- `.btn_srch1`: 검색 버튼
- `.btn_add`, `.btn_delete`, `.btn_save`: 그리드/CRUD 액션 버튼
- `.abacus_btn`, `.big_btn`, `.sm_btn`, `.sm_ver1~3`: 크기/버전 계열
- `.uiframe_btn` + 변형: UI 프레임 버튼 시스템
- `.btn_vrtcl_align`, `.vrtcl_align`: 수직 정렬 보조

## 3) 팝업/메뉴/레이아웃

### `popup.less`
- `.con_popup_h_30~90`: 팝업 높이 프리셋
- `.min_width_300~750`: 최소 너비 프리셋
- `.max_height_10~300`: 최대 높이 프리셋(뷰포트 기준)
- `.draggable_width_300~1050`, `.draggable_height_283~900`: 드래그 팝업 크기 프리셋
- `.mt_0px~100px`, `.mt_355px`: 상단 여백 프리셋
- `.popup_bg`: 공통 모달 배경
- `.draggable`, `.draggable_popup_mobile`: 데스크톱/모바일 팝업 레이아웃
- `.long_popup_h`, `.long_con_h`, `.draggable_content_border`: 긴 팝업 보조
- `.confirm`, `.error`, `.info`, `.warning`: 의미별 상태 테마
- `.yes_btn`, `.no_btn`: 확인/취소 버튼(비활성 포함)
- `.mobile_message`: 모바일 메시지 z-index 보정

### `menu.less`
- `.aside_title`: 좌측 메뉴 타이틀
- `.side_menu_box`: 사이드 메뉴 컨테이너 + 접힘 아이콘 위치
- `.aside_width`: 사이드 고정 너비(`230px`)
- `.bookmark_menu_box`, `.bookmark_box_width`: 북마크 영역 래퍼
- `.jstree-anchor .tree_icon_size`: 트리 텍스트/아이콘 조정
- `.select2_custom_style`, `.menuTree_style`: 트리 패딩 보정

### `main.less`
- `.dev_box`: 개발 모드 강조 박스
- `.color_box_btn`, `.color_btn`, `.vertical_box`: 컬러 선택 UI
- `.body_scroll`: 스크롤 숨김 처리 유틸
- `.fixed_margin`, `.fixed_margin_bottom`, `.fixed_height`, `.fixed_side_height`: 고정 레이아웃 높이/여백
- `.section_width_onSideber`, `.section_width_offSideber`: 사이드바 on/off 폭 조정
- `.alert_msg`: 경고 텍스트
- `.bookmark_menu_wrap`, `.bookmark_box_width`: 북마크 레이아웃
- `.kkpc_group`: 그룹 영역 카드
- `.txt_underline`, `.txt_blue`, `.txt_red`: 텍스트 유틸
- `.prog_pos`, `.prog_neg`: 진행바(양/음) 스킨
- `.div_readonly`, `.div_readonly_white`, `.hide-scrollbar`: 읽기전용/스크롤 유틸

## 4) 테마별 클래스

### `theme/ctype/main.less`
- `.w-45`: 너비 유틸(45%)
- `.lang_switch`, `.switch_on`: 언어 토글 스위치
- `.gnb_bookmark`, `.gnb_btn`, `.dashboard_full_icon`: 상단 유틸 버튼
- `.topbar`, `.topbar_close`: GNB 2depth 영역
- `.section_width_onSideber`, `.fixed_side_height`: Ctype 레이아웃 치수
- `.main_section_scroll`, `.fixed_height-content`, `.history_area`, `.history_box`: 컨텐츠/히스토리 스크롤
- `.photo_popup`: 프로필 팝업 보정
- `.homt_right_content`, `.list_box`, `.list_box_kkpc`: 홈 우측 리스트
- `.text_abbreviate`: 한 줄 말줄임
- `.table_x_scroll`: 테이블 가로 스크롤 보정
- `.profile_img`, `.profile_img_medium`, `.profile_table(_medium)`: 프로필 크기 계열
- `.uiframe_main_box` 계열(`.profile_box`, `.annual_plan_box`, `.chart_box`, `.plan_list`): 홈 카드 레이아웃
- `.month_calendar`, `.ess_home_title`, `.font_15px`, `.font_13px`: 캘린더/타이포 유틸

### `theme/dtype/main.less`
- `.badge_bell`, `.badge_message`: 뱃지 색상 테마
- `.icon_bell`, `.icon_message`, `.icon_logout`: 아이콘 스프라이트 클래스
- `.fixed_margin`, `.fixed_side_height`: Dtype 레이아웃
- `.icon_lbl`(override): 라벨 포인트 색상
- `.uiframe_pgnv .total .num`, `.uiframe_pgnv .pager .active`: 페이징 강조색

### `theme/btype/main.less`
- `.top_navi_box`: 상단 네비 래퍼
- `.top_navi_btn`, `.btn_transform`: 네비 토글 버튼/회전 상태
- `.top_navi`: Btype 상단 유틸 메뉴 행
- `.fixed_margin`, `.fixed_side_height`: Btype 레이아웃
- `.section_width_onSideber`, `.section_width_offSideber`: 사이드바 연동 폭
- `.bookmark_menu_wrap`, `.bookmark_box_width`: 북마크 패널
- `.side_menu_box .clo_icon`: 접힘 아이콘 위치 보정

### `theme/default/color01.less`
- `.ui_framework_color_type_01`: 컬러 테마 래퍼(세트 1)
- `.btn_pg_clr1`, `.btn_pg_clr2`, `.btn_con_clr1`, `.btn_con_clr2`, `.btn_srch1`: 버튼 계열 색상 재정의
- `.popup_bg .modal/.confirm/.info`: 팝업 상태 색상
- `.tab_active`: 활성 탭 색상
- `.topbar ... is-active`: GNB 활성 상태 보더/색상

### `theme/default/color02.less`
- `.ui_framework_color_type_02`: 컬러 테마 래퍼(세트 2)
- `.font_color_type_02`: 다크 헤더 텍스트 유틸
- `.bookmark_menu_btn`, `.dashboard_full_icon`, `.gnb_btn`: 상단 아이콘 색상
- `.topbar`, `.topbar_close`: Ctype 상단 메뉴 색상
- `.tab_active`: 활성 탭 강조색
- `.el-footer` 하위: 푸터 배경/텍스트/로고 색상

## 5) 기타 CSS 파일

### `theme/proton/style.css`
- 외부/서드파티 스타일셋 성격이 강한 파일로, 프로젝트 커스텀 클래스 가이드 대상에서는 제외 권장

---

## 운영 가이드 (권장)
- 신규 화면 개발 시: `form.less`, `button.less`, `table.less`의 공통 클래스 우선 사용
- 레이아웃 조정 시: `main.less` 또는 타입별 테마(`theme/*/main.less`) 클래스 우선 재사용
- 색상 변경은 가능하면 `theme/default/color01.less`, `theme/default/color02.less`에서 테마 단위로 처리
- AG Grid 스타일은 `ag-grid-custom.css`, `aggrid.less`에서만 관리
