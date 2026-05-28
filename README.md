# kkpc-RECRMT_F_v2

`kkpc-RECRMT_F` 프론트엔드 복제본 + **JWT 연동 (kkpc-RECRMT_B_v2 전용)**.

## v1 / v2 매칭

| | v1 | v2 (본 프로젝트) |
|---|-----|------------------|
| 프론트 | `kkpc-RECRMT_F` | `kkpc-RECRMT_F_v2` |
| 백엔드 | `kkpc-RECRMT_B` : **9040** | `kkpc-RECRMT_B_v2` : **9041** |
| 인증 | HttpSession 쿠키 | **JWT Bearer** |
| envs | `useJwtAuth: false` | `useJwtAuth: true` |

## 실행

```bash
# 1) 백엔드 v2
cd ../kkpc-RECRMT_B_v2
.\gradlew.bat :RECRMT-WEB:bootRun

# 2) 프론트 v2
cd ../kkpc-RECRMT_F_v2
npm install
npm run serve
```

- 프론트: `http://localhost:8080` (프록시 → `9041`)
- 로그인 후 `accessToken` / `refreshToken` 쿠키 저장 (`authToken.js`)

## 변경 파일 요약

| 파일 | 내용 |
|------|------|
| `src/envs.js` | `useJwtAuth: true`, `apiBackendPort: 9041` |
| `vue.config.js` | proxy `9041` |
| `src/utils/authToken.js` | JWT 저장·조회 |
| `src/utils/request.js` | `Authorization: Bearer`, 401 시 refresh |
| `src/api/common/login.js` | refresh, logout `/account/logout` |
| `src/store/modules/user.js` | `AuthTokenVO` 파싱 |

## v1과 병행 개발

- v1 프론트는 그대로 `kkpc-RECRMT_F` + 9040
- v2만 이 폴더에서 작업하면 v1에 영향 없음
