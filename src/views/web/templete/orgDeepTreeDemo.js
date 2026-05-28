/** 다단계 조직도 데모 데이터 (Template11 팝업, Template15 등 공통) */

export function collectExpandableIds(nodes, out = []) {
  if (!nodes) return out
  nodes.forEach((n) => {
    if (n.children && n.children.length) {
      out.push(n.id)
      collectExpandableIds(n.children, out)
    }
  })
  return out
}

/** 노드 아래의 모든 부서(dept) deptCd 수집 — 상위 조직 클릭 시 그리드 필터용 */
export function collectDeptCdsInSubtree(node) {
  const out = []
  function walk(n) {
    if (!n) return
    if (n.kind === 'dept' && n.deptCd) out.push(n.deptCd)
    if (n.children && n.children.length) n.children.forEach(walk)
  }
  walk(node)
  return out
}

export const demoOrgDeepTree = [
  {
    id: 'C001',
    kind: 'company',
    name: '㈜데모시스템',
    children: [
      {
        id: 'R001',
        kind: 'rootOrg',
        name: '본사',
        children: [
          {
            id: 'P001',
            kind: 'parentOrg',
            name: '경영지원본부',
            children: [
              {
                id: 'M001',
                kind: 'midOrg',
                name: '인사운영실',
                children: [
                  {
                    id: 'D100',
                    kind: 'dept',
                    name: '인사팀',
                    deptCd: 'D100',
                    children: [
                      { id: 'E10001', kind: 'emp', name: '김인사', empNo: '10001' },
                      { id: 'E10002', kind: 'emp', name: '이채용', empNo: '10002' }
                    ]
                  }
                ]
              },
              {
                id: 'M002',
                kind: 'midOrg',
                name: '총무운영실',
                children: [
                  {
                    id: 'D200',
                    kind: 'dept',
                    name: '총무팀',
                    deptCd: 'D200',
                    children: [
                      { id: 'E20001', kind: 'emp', name: '박총무', empNo: '20001' },
                      { id: 'E20002', kind: 'emp', name: '최관리', empNo: '20002' }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: 'P002',
            kind: 'parentOrg',
            name: '생산본부',
            children: [
              {
                id: 'M003',
                kind: 'midOrg',
                name: '1공장 운영실',
                children: [
                  {
                    id: 'D300',
                    kind: 'dept',
                    name: '생산1팀',
                    deptCd: 'D300',
                    children: [{ id: 'E30001', kind: 'emp', name: '정생산', empNo: '30001' }]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
]

export const demoOrgGridRows = [
  { deptCd: 'D100', deptNm: '인사팀', empNo: '10001', empNm: '김인사', position: '과장', task: '채용기획' },
  { deptCd: 'D100', deptNm: '인사팀', empNo: '10002', empNm: '이채용', position: '대리', task: '면접운영' },
  { deptCd: 'D200', deptNm: '총무팀', empNo: '20001', empNm: '박총무', position: '차장', task: '자산관리' },
  { deptCd: 'D200', deptNm: '총무팀', empNo: '20002', empNm: '최관리', position: '사원', task: '문서관리' },
  { deptCd: 'D300', deptNm: '생산1팀', empNo: '30001', empNm: '정생산', position: '사원', task: '라인운영' }
]
