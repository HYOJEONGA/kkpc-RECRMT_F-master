export default {
  // 해당 프레임워크가 사용될 시스템 이름
  // 특정 타입 템플릿에서 상단에 출력됨
  name: '채용관리',
  // 개발하고 있는 서비스의 고유 ID 값
  // request 해더 및 Log 생성 시, 사용 된다.
  systemId: 'KKPCHR',
  // request 해더에 사용되는 API 버전 기본 정보
  // api 조회 간 meta 값에 apiVersion 정보가 있을 경우, meta값을 우선으로 한다.
  apiVersion: '1.0.0',
  // local 개발환경에서 작업 시, restful mockup 서버 url 정보
  // 차후, 개발 서버가 구축되면 그곳으로 변경
  devUrl: '/',
  // 서버 (개발, 운영) 환경에 build하여 업로드 할 경우, 기본 api base url
  buildUrl: '/',
  framework: {
    // 상세 로그 출력 여부
    showDetailLog: true,
    // local 개발환경에서 작업 시, restful mockup 서버를 사용 여부
    // Server api가 없을 경우, json-server가 default
    // framework에서 제공되는 기본 셋에서만 적용 됨
    // false: 로컬에서도 KKPC(useAPIFlag)·실서버 API 우선. true면 json-server mock 병행
    useRestfulMockup: false,
    localReverseProxy: {
      // 여러 서버를 접근하며 개발하기 위해 편의성을 위한 옵션 추가
      // kkpc, kt, tnl, kpc3g
      // prefix: 'kkpc-test'
      // prefix: 'kkpc'
      // prefix: 'kpc3g-test' // 테스트 서버 로컬 연결
      prefix: 'kkpc' // 테스트 서버 로컬 연결
    },
    // 빌드된 이후에도 mockup을 사용할 경우 true로 셋팅
    // useRestfulMockup 보다 더  상위. useRestfulMockup값이 true여도 이 값이 true 면 무시된다.
    onlyMockup: false,
    /** false: 실제 로그인·세션·메뉴 API 사용. true면 API 없이 프론트만 동작(개발용) */
    frontendTemplate: false,
    /**
     * v2: JWT Bearer 인증 (kkpc-RECRMT_B_v2, 포트 9041).
     * false: v1 HttpSession 쿠키 (kkpc-RECRMT_B, 9040).
     */
    useJwtAuth: true,
    /** 개발 프록시 대상 WAS 포트 (문서용, vue.config.js 와 맞출 것) */
    apiBackendPort: 9041,
    // framework에서는 지원하는 locale형식을 작성해야 한다.
    // 이 값을 각 Locale의 ID로 하며, 서버 조회 및 분기를 한다.
    supportLocales: [
      {
        id: 'ko',
        name: '한국어'
      },
      {
        id: 'en',
        name: 'English'
      }
    ],
    // 기본 locale값을 지정한다. default는 Browser 기본이다.
    // 사용자가 직접 변경한 이후 부터는 local에 셋팅값이 저장되어 그 셋팅 값으로만 사용된다. (차후, localStorage로 저장되어 개인화 됨)
    locale: 'ko',
    // 서버에서 i18n 데이터를 가져와 적용할 것인가 설정하는 부분
    // true일 경우 서버를 조회하는 로직이 수행되고, false일 경우 서버를 조회하지 않고 local의 기본 값을 사용한다.
    getI18nDataFromServer: true,
    template: {
      // 테마 사용 시, 사용될 기본 값 (차후, localStorage로 저장되어 개인화 됨)
      pc: 'ctype',
      mobile: 'default',
      // mobile 테마를 사용할 여부. 사용하지 않으면 PC만 동작한다.
      useMobile: true,
      // 기본 화면으로 사용될 라우터 name (로그인·초기 진입 시 대시보드)
      home: 'dashboard',
      mssHome: 'mss_home',
      mobileHome: 'MobileIndex',

      // 테마 리스트 정의
      pcThemes: [
        {
          id: 'default',
          name: '기본',
          component: () => import('@/Layout/PC')
        },
        // {
        // id: 'btype',
        //  name: 'B Type',
        //  component: () => import('@/Layout/PC/Btype')
        // },
        {
          id: 'ctype',
          name: 'C Type',
          component: () => import('@/Layout/PC/Ctype')
        }
        // {
        //  id: 'dtype',
        //   name: 'D Type',
        //   component: () => import('@/Layout/PC/Dtype')
        // }
      ],
      mobileThemes: [
        {
          id: 'default',
          name: '기본',
          component: () => import('@/Layout/Mobile/index')
        },
        {
          id: 'btype',
          name: 'B Type',
          component: () => import('@/Layout/Mobile/Btype')
        }
      ]
    },
    // login 하지 않아도 접근이 가능한 URL 항목 리스트
    whiteList: ['/phoneCertificate', '/regist', '/login', '/not-found', '/session-out', '/not-allow']
  },
  hr: {
    YEAR_END_URL: '/api/tax/taxmain.jsp',
    CRM_URL: 'http://183.110.228.12',
    BUKRS_OBJ: {
      '1000': { NAME: '금호석유화학' },
      '2000': { NAME: '금호피앤비' },
      '3000': { NAME: '금호미쓰이' },
      '4000': { NAME: '금호폴리켐' },
      '5000': { NAME: '금호개발상사' },
      '6000': { NAME: '금호티앤엘' }
    },
    WAS_TIMEZONE_OFFSET: 410799600000, // Asia/Seoul Timezone으로 WAS가 위치하기 때문에, 해외 지원을 위한 Offset 값 설정
    OFFSET_TARGET: [
      'ORDDT',
      'GRDDT',
      'LORDT',
      'GBDAT',
      'FAMDT',
      'REQDA',
      'ISUDA',
      'EFFDA',
      'MODDA',
      'BEGDA',
      'ENDDA',
      'PAYDT',
      'AGREE_DATE',
      'AGREE_DATE2',
      'FGBDT',
      'ADPDT',
      'HNBEG',
      'HNEND',
      'REQDY',
      'EXDAT',
      'REQTI',
      'MODTI',
      'BEGUZ',
      'ENDUZ',
      'ZUPUZ',
      'GUBEGUZ',
      'GUENDUZ',
      'ZUPDY',
      'GUBEGDA',
      'GUENDDA',
      'DATUM',
      'DESTA',
      'DEEND',
      'PDBEG',
      'PDEND',
      'ZBEGDA',
      'ZENDDA',
      'AEDTM',
      'REQDY_2',
      'STADT',
      'ENDDT',
      'STATM',
      'ENDTM',
      'BUDAT',
      'ZEVDY',
      'ZENDY',
      'WKDAY',
      'SOBEG',
      'SOEND',
      'STTIM',
      'ENTIM',
      'OVTIM',
      'CRDAT',
      'CRTIM',
      'CHDAT',
      'CHTIM',
      'SCHKZ_BEGDA',
      'SCHKZ_ENDDA',
      'ZKJDT',
      'ZKJDTF',
      'ZKJDTT',
      'ACCDT',
      'CLEAR_DATE',
      'PSTNG_DATE',
      'DOC_DATE',
      'ENTRY_DATE',
      'BLINE_DATE',
      'LAST_DUNN',
      'ISSUE_DATE',
      'USAGEDATE',
      'WORKDA',
      'ZSNDDY',
      'PBEG1',
      'PEND1',
      'WSTDAZ'
    ]
  }
}
