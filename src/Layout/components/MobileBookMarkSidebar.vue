<template>
  <!-- 리스트 버튼 클릭했을 떄 -->
  <div :class="bookMarkWidthClass" class="bookmark_menu_box fixed">
    <div class="text-left h-full">
      <!-- 즐겨찾기 타이틀 영역 -->
      <div class="title_box flex justify-between">
        <div class="bookmark_title flex">즐겨찾기</div>
        <div class="bookmark_right_btn_box flex">
          <button type="button" v-if="editButton" class="el-icon-edit" @click="editBookMarkMenu"></button>
          <button
            type="button"
            v-if="deleteButton"
            class="el-icon-delete ml-2"
            @click="deleteMyMenu"
          ></button>
          <button type="button" class="el-icon-close" @click="bookMarkClose('true')"></button>
        </div>
      </div>
      <!-- 즐겨찾기 메뉴(jstree) 영역 -->
      <div class="bookmark_tree_h">
        <vue-scroll :ops="mobileBookMarkOps">
          <div class="bookmark_menu_jstree">
            <div ref="menuTree" class="mt-2 mb-0 menu_tree"></div>
          </div>
        </vue-scroll>
      </div>
    </div>
  </div>
</template>

<script>
import Message from '@/utils/message'
import { getMyMenu, saveMyMenu } from '@/api/common/user'
import { getScrollOption } from '@/utils/scroll'
require('@/assets/theme/proton/style.min.css')
require('jstree')

export default {
  name: 'MobileBookMarkSidebar',
  data() {
    return {
      jstreeData: [], // jstree 에 필요한 데이터셋
      jstreeObj: null,
      temps: [],
      // 즐겨찾기 사이드 메뉴 영역 스타일
      mobileBookMarkOps: {},
      editButton: true,
      deleteButton: false
    }
  },
  props: {
    retrieve: Function,
    close: Function
  },
  created() {
    this.scrollOps()
  },
  mounted() {
    if (this.$store.state.user.myMenu) {
      this.initTree()
      this.setTreeClickEvent()
      this.setTreeMenu(this.$store.state.user.myMenu)
    }
  },
  computed: {
    // 사이드바 고정시 감싸고 있는 부모에 가로값 적용 부분
    bookMarkWidthClass() {
      return this.$store.state.menu.flag.myMenuVisible === false
        ? ''
        : 'bookmark_box_width'
    }
  },
  watch: {
    '$store.state.user.myMenu'(newVal) {
      this.jstreeObj.jstree(true).destroy() // 트리 삭제
      this.initTree() // 트리 재설정
      this.setTreeClickEvent() // 트리 노트 선택시 이벤트 설정
      this.setTreeMenu(newVal) // 새로운 메뉴 값으로 메뉴 그려줌
    }
  },
  methods: {
    initTree() {
      // Tree instance를 생성한다.
      this.jstreeObj = $(this.$refs.menuTree).jstree({
        core: {
          check_callback: true, // 생성, 이름 바꾸기, 삭제, 이동 또는 복사와 같은 모든 작업이 수행
          data: this.jstreeData,
          themes: {
            // 테마 적용
            name: 'proton',
            responsive: false,
            icons: false
          }
        },
        plugins: ['checkbox'],
        checkbox: {
          visible: false, // checkbox 최초 조회시에는 보이지 않게
          keep_selected_style: false // 선택된 노드들 남아있는 것 남아있지 않게 처리
        }
      })
    },
    setTreeMenu(menuData) {
      var treeNode = this.jstreeObj.jstree(true)
      this.jstreeData = []
      menuData.forEach(menuItem => {
        this.jstreeData.push({
          id: menuItem.menu_id,
          text: menuItem.title,
          parent: menuItem.prnt_menu_id,
          data: menuItem
        })
      })
      treeNode.settings.core.data = this.jstreeData
      treeNode.refresh()
    },
    setTreeClickEvent() {
      this.jstreeObj.on('select_node.jstree', (e, selectNode) => {
        // 노드 선택시 이벤트
        if (!this.deleteButton) {
          // 삭제 버튼이 false 일 때만 router 이동가능
          var treeNode = this.jstreeObj.jstree()
          // 선택된 node 데이터를 가져온다.
          var sel = treeNode.get_selected(true)
          if (!sel.length) return false // 선택된 노드가 없으면 return
          sel = sel[0] // 선택된 노드들 중 가장 첫번째 노드
          this.$router.push(sel.data.href) // 선택된 노드의 href 값으로 보내준다.
          treeNode.deselect_all(true) // 전체 선택 해제, 안해주면 select_node 값 가져올 때 영향 받음
          this.bookMarkClose(true)
        }
      })
    },
    // 편집버튼을 클릭했을 때 삭제버튼 노출 여부
    editBookMarkMenu() {
      this.deleteButton = !this.deleteButton
      if (this.deleteButton) {
        // 삭제 버튼 여부에 따라 체크박스 보이고 안보이게 처리
        this.jstreeObj.jstree(true).show_checkboxes()
        this.jstreeObj.jstree(true).uncheck_all() // 삭제 성공 후 전체 체크 해제
      } else {
        this.jstreeObj.jstree(true).hide_checkboxes()
        this.jstreeObj.jstree(true).uncheck_all() // 삭제 성공 후 전체 체크 해제
      }
    },
    deleteMyMenu() {
      var checkedNodeList = this.jstreeObj.jstree(true).get_checked(true)
      if (checkedNodeList && checkedNodeList.length > 0) {
        var treeSaveData = {
          deleted: [],
          retrieveData: { userId: this.$store.state.user.userId }
        }
        checkedNodeList.forEach(nodeData => {
          treeSaveData.deleted.push(nodeData.data)
        })
        saveMyMenu(treeSaveData)
          .then(res => {
            Message.success('즐겨찾기 삭제가 완료되었습니다.')
            this.jstreeObj.jstree(true).uncheck_all() // 삭제 성공 후 전체 체크 해제
            this.retrieve() // 삭제 성공 후 즐겨찾기 리스트 재조회
          })
          .catch(() => {
            Message.err('즐겨찾기 삭제가 실패하였습니다.') // 삭제 실패시 메시지
          })
      } else {
        Message.warn('선택된 노드가 없습니다.') // 선택된 노드 없으면 삭제 메시지 처리
      }
    },
    // 닫기버튼 클릭했을 떄 즐겨찾기 사이드메뉴 닫힘
    bookMarkClose(callback) {
      this.$emit('close', {
        ok: callback === 'true'
      })
    },
    scrollOps() {
      let ops = {
        rail: {
          gutterOfEnds: '20px', // X축, Y축 양 끝에서의 거리, default : 2px
          gutterOfSide: '0px' // 컨테이너 측면으로부터 거리, default : 2px
        }
      }
      this.mobileBookMarkOps = getScrollOption(ops)
    }
  },
  beforeDestroy() {
    this.jstreeObj.jstree(true).destroy()
  }
}
</script>

<style scoped lang="less" >
</style>
