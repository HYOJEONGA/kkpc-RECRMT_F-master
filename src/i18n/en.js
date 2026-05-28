const messages = {
  logout: 'Logout',
  administrator: 'Administrator',
  help: 'Help',
  'code-regist': 'Code Regist',
  'code-modify': 'Code Modify',
  // footer
  address: 'Rm1108, 20, Digital-ro 31-gil, Guro-gu, Seoul KOREA. 08380',
  tel: 'Tel : +82-2-2109-5400',
  legal: 'Legal',
  email: 'Reject email',
  'header-ci': 'ci_en',
  'footer-ci': 'footer_ci_en',
  'i18n-btn': 'i18n_btn_en',

  // 메뉴에 없는 항목처리
  KkpcDashboard: 'ESS Home',
  PersonalInformationTeam: 'MSS Home',
  Hass: 'HASS Home',
  Service: 'HR Service',
  // title
  'InputGrid.title.establishing-plan': 'Establishing Production Plan based on Design W/O', // 설계 W/O에 의한 생산계획 수립
  'MpItemManagement.title.standard-bulk': 'Standard Bulk MP Item Management', // Standard Bulk MP Item 관리
  'Grid3ea.title.grid-3ea': 'Grid3ea',
  'TemplateExt.title.template-example-6': 'Template Example 6',
  'Grid1eaTree1ea.title.grid-tree-example': 'Grid / Tree Example',
  'TuiGridUserMgr.title.user-management': 'User Management',
  'SearchTemplate1.title.template-example-10': 'Template Example 10',
  'layoutGrid.subtitle.grid-layout': 'Grid example',
  'layoutGrid.subtitle.responsive-example': 'Responsive example',
  'layoutGrid.subtitle.form-example': 'Form example',
  'CommonBoard.title.noticeBoard': 'Board',
  'CommonDatail.title.boardDetails': 'Board Details',
  'handsontableResponsive.title.responsive': 'HandsonTable responsive sample',
  'webSocket.title.smple-page': 'WebSocket sample page',
  'screenshot.title.download-screenshot': 'Download screenshot',
  'signpad.title.example-signpad': 'Example of using a signpad',

  // subtitle
  'common.subtitle.search-condition': 'Search Condition',
  'TuiGridUserMgr.subtitle.organization': 'Organization',
  'buttonSet.subtitle.basic-button': 'Button basic',
  'buttonSet.subtitle.page-button': 'Page Button',
  'buttonSet.subtitle.selection-button': 'Section Button',
  'buttonSet.subtitle.search-button': 'Search Button',
  'common.label.modal-popup': 'Modal popup',
  'common.label.confirm-popup': 'Confirm popup',
  'common.label.error-popup': 'Error popup',
  'common.label.warn-popup-info': 'Warning Popup (Informative)',
  'common.label.warn-popup': 'Warning Popup',
  'common.label.slot-popup': 'Slot popup',
  'common.label.custom-popup': 'Custom Popup',
  'common.label.drag-popup': 'Drag Popup',
  'signpad.stitle.written-estimate': 'Written estimate',

  // button
  'common.button.signature': 'Signature', // 서명
  'common.button.editing': 'Editing', // 편집
  'common.button.change': 'Change', // 전환
  'common.button.generat': 'Generate', // 생성
  'common.button.backward': 'Backward', // 뒤로가기
  'common.button.regist': 'Regist', // 등록
  'common.button.cancel': 'Cancel', // 취소
  'common.button.help': 'Help', // 헬프
  'common.button.retrieve': 'Retrieve', // 조회
  'common.button.save': 'Save', // 저장
  'common.button.search': 'Search',
  'common.button.delete': 'Delete', // 삭제
  'common.button.excel': 'Excel', // 엑셀
  'common.button.apply': 'Apply', // 적용
  'common.button.optional-apply': 'Optional Apply', // 선택적용
  'common.button.input': 'Input', // 입력
  'common.button.update': 'Update', // 수정
  'common.button.export': 'Export', // export
  'common.button.import': 'Import', // import
  'common.button.print': 'Print', // 출력
  'common.button.add': 'Add', // 추가
  'common.button.fileUpload': 'File Upload',
  'common.button.searchData': 'Search Data', // 데이터 조회
  'common.button.addPopup': 'Add Popup', // 추가 Popup
  'common.button.search-content': 'Search Content', // 조회내용
  'common.button.additional-content': 'Additional Content', // 추가설명 기술
  'common.button.selection': 'Selection', // 파일선택

  'MpItemManagement.button.insert-row': 'Insert Row', // Insert Row
  'MpItemManagement.button.add-row': 'Add Row', // Add Row
  'MpItemManagement.button.sort': 'Sort', // Sort
  'MpItemManagement.button.option': 'Option', // Option
  'MpItemManagement.button.close': 'Close', // Close
  'MpItemManagement.button.standard-mp-search': 'Standard MP Search for MP Input of Public Corporation Standard', // 공사표준 MP입력을 위한 표준MP 조회
  'TuiGridUserMgr.button.search-organization': 'Search Organization', // 조직정보조회
  'TuiGridUserMgr.button.new-user': 'New User', // 신규사용자
  'TuiGridUserMgr.button.code-password': 'Code Password', // 비번암호화
  'TuiGridUserMgr.button.reset-password': 'Reset Password(Employee Number)', // 암호초기화(사번)

  // label
  'buttonSet.subtitle.watch-list': 'View list',
  'buttonSet.label.watch-chart': 'View chart',
  'buttonSet.label.disabled': 'disabled',
  'buttonSet.title.button-title': 'Button',
  'buttonSet.label.activation': 'Activation', // 활성
  'buttonSet.label.inactive': 'Inactive', // 비활성
  'buttonSet.label.type1': 'Type1',
  'buttonSet.label.type2': 'Type2',
  'buttonSet.label.main-color': 'main color : @subColor_01;',
  'buttonSet.label.main-color2': 'main color : @subColor_04;',
  'buttonSet.label.main-color3': 'main color : @mainColor03;',
  'buttonSet.label.main-color4': 'main color : @mainColor01;',
  'buttonSet.label.messeage1':
    'The spacing between buttons and buttons is defined as 2px (using .btn_margin_right or .btn_margin_right)',
  'buttonSet.label.messeage2':
    'Minimum horizontal value 80px, height 26px, left and right padding 8px, font Malgun Gothic',
  'buttonSet.label.button-explain': 'When you hover your mouse, the cursor appears as an arrow.',
  'buttonSet.label.button-explain2':
    'Default font: Malgun Gothic, Background: #eeefef, Font Color: # 4c5256, Minimum Horizontal Value: 80px, No Rounding Round, Box Cocky: Based on border, No outline of focus',
  'buttonSet.label.button-explain3':
    'Left and right padding: 50px, height: 50px, font size: 20px, border: 2px lines, border- color: # acafb1',
  'buttonSet.label.button-explain4':
    'Font color: #448abd, border: 2px, border- color: gradient from above (# 56bccd) to below(# 448abd)',
  'buttonSet.label.button-explain5': 'font and border-color: #00469c',
  'buttonSet.label.button-explain7': 'Height: 30px, left and right padding: 20px, font size: 14px',
  'buttonSet.label.condition': 'When the mouse is raised',
  'buttonSet.label.space-adjustment': 'Space adjustment',
  'buttonSet.label.search-my-info': 'Find my information',
  'buttonSet.label.font-and': 'fonts and',
  'buttonSet.label.font-color': 'font color',
  'buttonSet.label.none': 'none',
  'buttonSet.label.line': 'line',
  'table.label.table': 'table',
  'table.label.first': 'first',
  'table.label.previous': 'previous',
  'table.label.next': 'next',
  'table.label.end': 'end',
  'common.label.background': 'background',
  'common.label.slot-popup-explanation':
    '(It looks the same as a modal pop- up, but its full-screen on mobile because its long.)',
  'common.label.custom-popup-explanation': '(The pop-up vertical value changes depending on the content)',
  'common.label.depth2-popup': 'depth2 popup',
  'common.label.depth3-popup': 'depth3 popup',
  'common.label.public': 'Public',
  'common.label.id': 'ID', // 아이디
  'common.label.passowrd': 'Password', // 비밀번호
  'common.label.text': 'text', // 텍스트
  'common.label.disabled1': 'Deactivating 1',
  'common.label.category': 'category',
  'common.label.category1': 'Category1',
  'common.label.category2': 'Category2',
  'common.label.category3': 'Category3',
  'common.label.category4': 'Category4',
  'common.label.customize1': 'Custom 1',
  'common.label.customize2': 'Custom 2',
  'common.label.customize1-2': 'Custom 1-2',
  'common.label.customize1-3': 'Custom 1-3',
  'common.label.customize1-4': 'Custom 1-4',
  'common.label.messege1': 'messege1',
  'common.label.messege2': 'messege2',
  'common.label.add-file': 'Add file',
  'common.label.start-date': 'start date',
  'common.label.start-end-date': 'Start End Date',
  'common.label.remark': 'Remarks',
  'common.label.title': 'Title',
  'common.label.writer': 'writer',
  'CommonDetail.label.date': 'Date of write',
  'CommonDetail.label.views': 'Views',
  'common.label.content': 'Content',
  'common.label.keyword': 'keyword',
  'common.label.name': 'Name', // 이름
  'common.label.nick-name': 'Nickname', // 닉네임
  'common.label.mp-info': 'Standard MP Information', // 표준MP정보
  'common.label.standard-mp': 'Public Corporation Standard MP', // 공사별 표준MP
  'common.label.condition1': 'condition1', // 조건1
  'common.label.condition2': 'condition2', // 조건2
  'common.label.condition3': 'condition3', // 조건3
  'common.label.condition4': 'condition4', // 조건4
  'InputGrid.label.project': 'Project', // Project
  'InputGrid.label.discipline': 'Discipline', // Discipline
  'InputGrid.label.block': 'Block', // 블록
  'InputGrid.label.module': 'Module', // 모듈
  'InputGrid.label.wo-no': 'W/O No', // W/O No
  'InputGrid.label.type': 'Type', // 구분
  'InputGrid.label.work-department': 'Work Department', // 작업부서
  'InputGrid.label.plan-period': 'Plan Period', // 계획기간
  'InputGrid.label.production-plan': 'W/O Production Plan Status', // W/O 생산계획 현황
  'InputGrid.label.commission-request': 'Request Commission', // 위탁 요청
  'MpItemManagement.label.public-corporation-no': 'Public corporation N.o', // 공사번호
  'MpItemManagement.label.common-code': 'Common Code', // 공종코드
  'MpItemManagement.label.password': 'Password', // 패스워드
  'MpItemManagement.label.public-corporation-type': 'Public corporation Type', // 공사 Type
  'TemplateExt.label.xtra-tab-page1': 'xtraTabPage1', // xtraTabPage1
  'TemplateExt.label.xtra-tab-page2': 'xtraTabPage2', // xtraTabPage2
  'TuiGridUserMgr.label.organization-type': 'Organization Type', // 조직구분
  'TuiGridUserMgr.label.department-name': 'Department Name', // 부서명
  'TuiGridUserMgr.label.code': 'Code', // Code
  'TuiGridUserMgr.label.corporate-no': 'Corporate No', // 사업자번호
  'TuiGridUserMgr.label.user-name': 'User Name', // 사용자명
  'TuiGridUserMgr.label.department-no': 'Department No', // 부서코드
  'common.label.name': 'name', // 이름
  'common.label.email': 'email', // 이메일
  'common.label.address': 'address', // 주소
  'SearchTemplate1.label.native-foreigner': 'native/foreign', // 내외국인
  'SearchTemplate1.label.table-page1': 'TablePage1', // TablePage1
  'SearchTemplate1.label.table-page2': 'TablePage2', // TablePage2
  'SearchTemplate1.label.table-page3': 'TablePage3', // TablePage3
  'SearchTemplate1.label.table-page4': 'TablePage4', // TablePage4
  'form.label.explanation': 'Please add .uiframe_lbl_red to the required input value label.',
  'form.label.explanation2':
    'When you use the button with input, add .btn_vrtcl_align to the tag that wraps the button.',
  'form.label.explanation3': 'Disable: add disabled to tag',
  'form.label.explanation4': 'Disable: Please add disabled to the tag. Please add label as class. (.disabled)',

  'icon.subtitle.use-basic': 'Basic use',
  'icon.subtitle.resize': 'Resize',
  'icon.subtitle.rotation': 'Adjust rotation',
  'icon.subtitle.change-color': 'Change color',
  'icon.subtitle.change-size-color': 'Change size and color',
  'icon.label.explanation': '- Controlling the style with a class, the class starts with fa of Font Awesome.',
  'icon.label.explanation2': 'Check and apply style for each icon! Paid styles are sometimes free.',
  'icon.label.explanation3': 'Select the icon on the site and copy and use the source.',
  'icon.label.explanation4':
    '- It can be adjusted to a relative size so that if the parent has a font-size, it is based on the parents size',
  'icon.label.explanation5': '- Style can be adjusted like text.',
  'icon.label.explanation6': 'After selecting the icon on the site, copy and use the class',
  'icon.label.free': 'Free',
  'icon.label.pay': 'Pay',
  'icon.label.tag': 'The tag',
  'icon.label.use-available': 'is available.',
  'icon.label.move-site': 'Move site',
  'icon.label.usage-style': 'Usage and style',
  'icon.label.watch-icon': 'View icon',
  'icon.label.class-icon-control': '- Controlled by class or icon',
  'icon.label.font-size-control': '- Adjust to Font style',
  '404.label.service-not-work': 'We apologize for any inconvenience this may have caused you.',
  '404.label.page-not-found': 'The page you requested could not be found.',
  '404.label.messege-not-found1': 'If the page you requested is incorrectly typed,',
  '404.label.messege-not-found2': 'You can not use it because of changing or removing the page address.',
  '404.label.messege-not-found3': 'Please confirm that the address of the page you entered is correct.',
  '404.label.back-to-page': 'Back page',
  '404.label.go-to-main': 'To main',
  'common.label.all': 'All',
  'handsontable.label.page-explanation': 'An example that takes a menu.json value and applies the setting',
  'handsontableResponsive.label.page-explanation':
    'Screen to check HandsonTable column that changes according to screen size',
  'vueDataTable.label.default-example-created':
    'Default example created with vue-data-tables by importing the menu.json value',
  'popup.lable.drag-popup-text': 'If there is no background, the horizontal and vertical values are fixed at px.',
  'popup.lable.display': 'Drag Pop-up Display',
  'webEditor.lable.rendering-console':
    'When the Save button is pressed, the results of the completed history are output to the console.',
  'webEditor.label.viewer-screen':
    'Viewer screen. When the switch button is pressed, the created item will be displayed below.',
  'webSocket.label.value': 'WebSocket Response Value',
  'webSocket.label.tune': 'WebSocket Response Time',
  'dashboardByUser.lable.add-widget': 'Add Widget',
  'dashboardByUser.lable.no-widget-add': 'No widgets to add.',
  'iframe.lable.iframe-area': 'The iframe area.',
  'video.lable.video-overlay': 'Video overlay sample.',
  'screenshot.lable.download-screenshot-html':
    'Examples of the ability to convert specific areas of the HTML screen into images and download them.',
  'signpad.lable.estimated-infor': 'Estimated information',
  'signpad.lable.estimated': 'Estimate',
  'signpad.lable.validity': 'Validity',
  'signpad.lable.supplier': 'Supplier',
  'signpad.lable.company': 'Company',
  'signpad.lable.representative': 'Representative',
  'signpad.lable.registration-number': 'Registration number',
  'common.lable.tel': 'Tel',
  'common.lable.fax': 'Fax',
  'common.lable.estimated-amount': 'Estimated amount',
  'signpad.lable.estimated-details': 'Estimated details',
  'signpad.lable.product-name': 'Product name',
  'signpad.lable.standard': 'Standard',
  'signpad.lable.quantity': 'Quantity',
  'signpad.lable.unit-price': 'Unit price',
  'signpad.lable.supply-value': 'Supply value',
  'signpad.lable.tax-amount': 'Tax amount',
  'signpad.lable.sum': 'Sum',

  // msg
  'common.msg.save': 'Successfully Saved.', // 저장이 완료되었습니다.
  'common.msg.add': 'Successfully Added.', // 추가가 완료되었습니다.
  'common.msg.update': 'Successfully Updated.', // 수정이 완료되었습니다.
  'common.msg.delete': 'Successfully Deleted.', // 삭제가 완료되었습니다.
  'common.msg.no-file-select': 'No file selected.', // 선택된 파일이 없습니다.
  'common.msg.excel-upload-only': 'Only Excel files can be uploaded', // 엑셀 파일만 업로드 가능합니다.
  'common.mag.enter-title': 'Please enter a title.', // 제목을 입력하세요.
  'common.mag.enter-content': 'Please enter your content.', // 내용을 입력하세요
  'common.mag.please-url': 'Please enter url.', // url를 입력해주세요.
  'common.mag.only-url-form': 'You can only enter in url format.', // url 형식으로만 입력 가능합니다.
  'common.msg.confirm-delete': 'Do you want to delete?', // 삭제하시겠습니까?
  'common.msg.confirm-apply': 'Do you want to apply?', // 신청하시겠습니까?
  'common.msg.confirm-approval': 'Do you want to approval?', // 승인하시겠습니까?
  'common.msg.warn-printable-state': 'Only applications with an application or approval status can be printed.', // 신청 또는 승인 상태의 신청서만 인쇄 가능합니다.
  'common.msg.evaluation-complete': 'Do you want to complete the evaluation?', // 평가 완료하시겠습니까?
  'common.msg.evaluation-approval': 'Do you want to approval?', // 상신하시겠습니까?
  'common.msg.org-apply-guide-select-user': 'You can apply after selecting a user in the organization chart.', // 조직도에서 사용자 선택 후 신청 가능합니다.
  'common.msg.reset-password': 'ID and password are the same. Please change the password first.' // 아이디와 비밀번호가 동일합니다. 비밀번호를 먼저 변경하여 주십시요.
}

export default messages
