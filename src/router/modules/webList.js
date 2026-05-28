import RouterSection from '@/Layout/components/RouterSection'

export default {
  path: '/web',
  name: 'web_home',
  component: RouterSection,
  // `/web` 직접 진입 시 템플릿 샘플 첫 화면(초기 화면 대시보드와 별개)
  redirect: { name: 'Template01SingleGrid' },
  children: [
    {
      path: 'templete',
      redirect: { name: 'Template01SingleGrid' }
    },
    {
      path: 'master',
      redirect: { name: 'applMst' }
    },
    {
      path: 'applStatic',
      redirect: { name: 'applUniv' }
    },
    {
      path: 'applDyn',
      redirect: { name: 'applAi' }
    },
    {
      path: 'applResult',
      redirect: { name: 'paperResult' }
    },
    {
      path: 'applCalc',
      redirect: { name: 'paperResult' }
    },
    {
      path: 'templete/Template01SingleGrid',
      name: 'Template01SingleGrid',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template01SingleGrid.vue')
    },
    {
      path: 'templete/Template02DualGrid',
      name: 'Template02DualGrid',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template02DualGrid.vue')
    },
    {
      path: 'templete/Template03TripleGrid',
      name: 'Template03TripleGrid',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template03TripleGrid.vue')
    },
    {
      path: 'templete/Template04RecruitCertScorePopup',
      name: 'Template04RecruitCertScorePopup',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template04RecruitCertScorePopup.vue')
    },
    {
      path: 'templete/Template05RecruitDocScreeningScorePopup',
      name: 'Template05RecruitDocScreeningScorePopup',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template05RecruitDocScreeningScorePopup.vue')
    },
    {
      path: 'templete/Template06GridFormSplit',
      name: 'Template06GridFormSplit',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template06GridFormSplit.vue')
    },
    {
      path: 'templete/Template07MasterDetailGridForm',
      name: 'Template07MasterDetailGridForm',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template07MasterDetailGridForm.vue')
    },
    {
      path: 'templete/Template08GridDoubleClickPopup',
      name: 'Template08GridDoubleClickPopup',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template08GridDoubleClickPopup.vue')
    },
    {
      path: 'templete/Template08Popup',
      name: 'Template08Popup',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template08Popup.vue')
    },
    {
      path: 'templete/Template09GridWithCombo',
      name: 'Template09GridWithCombo',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template09GridWithCombo.vue')
    },
    {
      path: 'templete/Template10OrgTreeGrid',
      name: 'Template10OrgTreeGrid',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template10OrgTreeGrid.vue')
    },
    {
      path: 'templete/Template11DeptEmpSearchWithOrgPopup',
      name: 'Template11DeptEmpSearchWithOrgPopup',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template11DeptEmpSearchWithOrgPopup.vue')
    },
    {
      path: 'templete/Template12GridDoubleClickTabDetail',
      name: 'Template12GridDoubleClickTabDetail',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template12GridDoubleClickTabDetail.vue')
    },
    {
      path: 'templete/Template13SearchExpandGrid',
      name: 'Template13SearchExpandGrid',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template13SearchExpandGrid.vue')
    },
    {
      path: 'templete/Template14GridPagination',
      name: 'Template14GridPagination',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template14GridPagination.vue')
    },
    {
      path: 'templete/Template15DeepOrgTreeGrid',
      name: 'Template15DeepOrgTreeGrid',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template15DeepOrgTreeGrid.vue')
    },
    {
      path: 'templete/Template16ReadOnlyScorePopup',
      name: 'Template16ReadOnlyScorePopup',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template16ReadOnlyScorePopup.vue')
    },
    {
      path: 'templete/Template17MasterDetailDualGrid',
      name: 'Template17MasterDetailDualGrid',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/templete/Template17MasterDetailDualGrid.vue')
    },
    {
      path: 'acom/comGrp',
      name: 'comGrp',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/acom/comGrp.vue')
    },
    {
      path: 'master/applMst',
      name: 'applMst',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/master/applMst.vue')
    },
    {
      path: 'master/applDtlMst',
      name: 'applDtlMst',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/master/applDtlMst.vue')
    },
    {
      path: 'master/krUnivMst',
      name: 'krUnivMst',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/master/krUnivMst.vue')
    },
    {
      path: 'master/glUnivMst',
      name: 'glUnivMst',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/master/glUnivMst.vue')
    },
    {
      path: 'master/majorMst',
      name: 'majorMst',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/master/majorMst.vue')
    },    
    {
      path: 'master/licenseMst',
      name: 'licenseMst',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/master/licenseMst.vue')
    },  
    {
      path: 'master/langTestMst',
      name: 'langTestMst',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/master/langTestMst.vue')
    },      
    {
      path: 'standard/stdGlUniv',
      name: 'stdGlUniv',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/standard/stdGlUniv.vue')
    }, 
    {
      path: 'standard/stdKrUniv',
      name: 'stdKrUniv',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/standard/stdKrUniv.vue')
    },   
    {
      path: 'standard/stdMajor',
      name: 'stdMajor',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/standard/stdMajor.vue')
    },     
    {
      path: 'standard/stdScore',
      name: 'stdScore',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/standard/stdScore.vue')
    },      
    {
      path: 'standard/stdMajorReg',
      name: 'stdMajorReg',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/standard/stdMajorReg.vue')
    },     

    {
      path: 'applStatic/applUniv',
      name: 'applUniv',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applStatic/applUniv.vue')
    },
    {
      path: 'applStatic/applScore',
      name: 'applScore',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applStatic/applScore.vue')
    },
    {
      path: 'applStatic/applMajor',
      name: 'applMajor',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applStatic/applMajor.vue')
    },
    {
      path: 'applStatic/applLicence',
      name: 'applLicence',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applStatic/applLicence.vue')
    },
    {
      path: 'applStatic/applLangTest',
      name: 'applLangTest',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applStatic/applLangTest.vue')
    },
    {
      path: 'applStatic/applIntern',
      name: 'applIntern',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applStatic/applIntern.vue')
    },
    {
      path: 'applStatic/applEtc',
      name: 'applEtc',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applStatic/applEtc.vue')
    },
    {
      path: 'applDyn/applAi',
      name: 'applAi',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applDyn/applAi.vue')
    },
    {
      path: 'applDyn/applPaper',
      name: 'applPaper',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applDyn/applPaper.vue')
    },
    {
      path: 'applDyn/applAptitude',
      name: 'applAptitude',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applDyn/applAptitude.vue')
    },
    {
      path: 'applDyn/applCodetest',
      name: 'applCodetest',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applDyn/applCodetest.vue')
    },
    {
      path: 'applResult/paperResult',
      name: 'paperResult',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applResult/paperResult.vue')
    },
    {
      path: 'applResult/qualEvalResult',
      name: 'qualEvalResult',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applResult/qualEvalResult.vue')
    },
    {
      path: 'applResult/interviewResult',
      name: 'interviewResult',
      component: () => import(/* webpackChunkName: "kkpc-hr-web" */ '@/views/web/applResult/interviewResult.vue')
    },
    {
      path: 'applCalc/applCalcRound1',
      redirect: { name: 'paperResult' }
    },
    {
      path: 'applCalc/applCalcRound2',
      redirect: { name: 'qualEvalResult' }
    },
    {
      path: 'applCalc/applCalcRound3',
      redirect: { name: 'interviewResult' }
    }
  ]
}
