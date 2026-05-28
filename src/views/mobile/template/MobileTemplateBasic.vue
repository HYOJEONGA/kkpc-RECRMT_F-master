<template>
  <div class="m-template-wrap">
    <div class="m-template-header">
      <h2 class="m-template-title">모바일 템플릿 기본형</h2>
      <button type="button" class="uiframe_btn btn_pg_clr1" @click="addRow">추가</button>
    </div>

    <div class="m-template-card">
      <div class="m-template-row" v-for="item in items" :key="item.id">
        <div class="m-template-row__left">
          <p class="m-template-row__title">{{ item.title }}</p>
          <p class="m-template-row__desc">{{ item.desc }}</p>
        </div>
        <div class="m-template-row__right">
          <span class="m-template-badge">{{ item.status }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'MobileTemplateBasic',
  data() {
    return {
      seq: 3,
      items: [
        { id: 1, title: '모바일 템플릿 항목 1', desc: '리스트 + 상태 배지 기본 패턴', status: '진행' },
        { id: 2, title: '모바일 템플릿 항목 2', desc: '업무 화면으로 복사해 확장', status: '대기' },
        { id: 3, title: '모바일 템플릿 항목 3', desc: '상세 화면 이동 라우트 연결 가능', status: '완료' }
      ]
    }
  },
  methods: {
    addRow() {
      this.seq += 1
      this.items.unshift({
        id: this.seq,
        title: `모바일 템플릿 항목 ${this.seq}`,
        desc: '추가 버튼으로 생성된 샘플 데이터',
        status: '신규'
      })
    }
  }
}
</script>

<style scoped>
.m-template-wrap {
  padding: 12px;
}
.m-template-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.m-template-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
}
.m-template-card {
  border: 1px solid #dbe1ea;
  border-radius: 8px;
  background: #fff;
}
.m-template-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 12px;
  border-bottom: 1px solid #edf1f5;
}
.m-template-row:last-child {
  border-bottom: none;
}
.m-template-row__title {
  margin: 0 0 4px;
  font-weight: 600;
}
.m-template-row__desc {
  margin: 0;
  color: #6c7680;
  font-size: 0.86rem;
}
.m-template-badge {
  display: inline-block;
  min-width: 48px;
  padding: 2px 8px;
  border-radius: 12px;
  background: #eef4ff;
  color: #2457a7;
  font-size: 0.8rem;
  text-align: center;
}
</style>
