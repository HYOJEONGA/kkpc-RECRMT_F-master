<template>
  <div>
    <button type="button" class="mr-2 bookmark_star" :class="bookMarkStyle" @click="toggleBookMark"></button>
  </div>
</template>

<script>
import { updateBookmarks } from '@/api/bookmark'
import Message from '@/utils/message'
import store from '@/store'
export default {
  name: 'BookMarkButton',
  data() {
    return {
      bookMarkMenuInfo: {}
    }
  },
  computed: {
    // 해당 화면의 주소를 기준으로 bookmark 여부 판단
    markedMenuId() {
      let currnetPath = store.state.log.path
      let targetMyMenu = _.find(store.state.user.myMenu, {
        PNAME: currnetPath
      })
      return targetMyMenu ? targetMyMenu.CMENU : ''
    },
    // bookMark 버튼 스타일 적용하는 부분
    bookMarkStyle() {
      // 해당 페이지가 즐겨찾기에 추가된 사항일 경우 버튼 스타일을 선택된 것으로 구성
      if (this.markedMenuId) {
        return ['el-icon-star-on']
      }
      return ['el-icon-star-off']
    }
  },
  methods: {
    // 즐겨찾기 선택했을때 별모양 체크 여부
    toggleBookMark() {
      // 현재 메뉴 정보를 전체 메뉴에서 찾아온다
      this.bookMarkMenuInfo = store.state.menu.menus.find(menuItem => {
        return menuItem.href === store.state.log.path
      })

      if (!this.bookMarkMenuInfo) {
        Message.warn('해당 화면은 즐겨찾기로 추가하거나 삭제할 수 없습니다.')
        this.bookMarkMenuInfo = {}
        return
      }
      // 기존 메뉴를 수정할 수 없기 때문에 값 복사
      this.bookMarkMenuInfo = Object.assign({}, this.bookMarkMenuInfo)
      // 북마크가 현재 되어 있지 않는 대상을 선택할 경우
      if (!this.markedMenuId) {
        // 추가하는 메뉴는 무조건 1레벨로 추가한다.
        this.bookMarkMenuInfo.MLEVEL = 1
        this.bookMarkMenuInfo.PMENU = '#'
        this.bookMarkMenuInfo.CMENU = jglib.getUniqueKey()
        // 마이메뉴 상에서 생성된 메뉴와 구분하기 위한 데이터 셋팅
        this.bookMarkMenuInfo['NTYPE'] = 'M'
        let targetList = [...store.state.user.myMenu]
        // let targetList = []
        targetList.push(this.bookMarkMenuInfo)
        updateBookmarks(targetList, true)
          .then(res => {
            // 즐겨 찾기 정보가 입력이 완료되면, 재 조회하여 출력한다.
            store.dispatch('GetMyMenu')
            Message.success('즐겨찾기 메뉴가 추가되었습니다.') // 성공시 메시지를 표시한다.
          })
          .catch(() => {
            Message.err('잠시 후 다시 시도해주세요.') // API 에러시 메시지를 표시한다
          })
      } else {
        // 기존 리스트 내 해당 메뉴를 삭제한다.
        let targetList = [...store.state.user.myMenu].filter(
          my => my.CMENU !== this.markedMenuId
        )
        updateBookmarks(targetList, true)
          .then(res => {
            // 즐겨 찾기 정보가 삭제가 완료되면, 재 조회하여 출력한다.
            store.dispatch('GetMyMenu')
            Message.success('즐겨찾기 메뉴가 삭제되었습니다.') // 성공시 메시지를 표시한다
          })
          .catch(() => {
            Message.err('잠시 후 다시 시도해주세요.') // API 에러시 메시지를 표시한다
          })
      }
      // 처리 동안 즐겨찾기 Aside Bar가 출력될 경우 닫는다.
      if (store.state.menu.flag.myMenuVisible) {
        store.dispatch('ToggleMyMenuVisible')
      }
    }
  }
}
</script>

<style scoped>
</style>
