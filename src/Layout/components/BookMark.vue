<template>
  <!-- 리스트 버튼 클릭했을 떄 -->
  <div :class="bookMarkWidthClass" class="bookmark_menu_box">
    <div class="fixed_side_height text-left bg-black bookmark_menu">
      <vue-scroll :ops="bookMarkOps">
        <!-- 즐겨찾기 타이틀 영역 -->
        <div class="title_box flex relative">
          <div class="bookmark_title flex">즐겨찾기</div>
          <div class="bookmark_right_btn_box flex absolute">
            <button type="button" v-if="!editMode" @click="editBookMarkMenu">
              <i class="mr-1 el-icon-edit-outline"></i>편집
            </button>
            <template v-if="editMode">
              <button type="button" class="ml-2" @click="addMyMenu">
                <i data-v-53fb45a3 class="mr-1 el-icon-plus"></i>추가
              </button>
              <button type="button" class="ml-2" @click="deleteMyMenu">
                <i class="mr-1 el-icon-minus"></i>삭제
              </button>
              <button type="button" class="ml-2" @click="modifyMyMenuName">
                <i class="mr-1 el-icon-edit"></i>이름 변경
              </button>
              <button type="button" class="ml-2" @click="saveMyMenu">
                <i class="el-icon-check mr-1"></i>저장
              </button>
              <button type="button" @click="editBookMarkMenu">
                <i class="mr-1 el-icon-edit-outline"></i>취소
              </button>
            </template>
            <button type="button" @click="closeBookMarkMenu">
              <i class="mr-1 el-icon-close"></i>닫기
            </button>
          </div>
        </div>
        <!-- 즐겨찾기 메뉴(jstree) 영역 -->
        <div class="bookmark_menu_box">
          <div ref="menuTree" class="mt-2 mb-0 menu_tree"></div>
        </div>
      </vue-scroll>
    </div>
  </div>
</template>

<script>
import Message from '@/utils/message'
import { updateBookmarks } from '@/api/bookmark'
import { getScrollOption } from '@/utils/scroll'
import store from '@/store'
require('@/assets/theme/proton/style.min.css')
require('jstree')

export default {
  name: 'BookMark',
  data() {
    return {
      jstreeData: [], // jstree 에 필요한 데이터셋
      jstreeObj: null,
      temps: [],
      // 즐겨찾기 사이드 메뉴 영역 스타일
      bookMarkOps: {},
      editButton: true,
      editMode: false,
      editPopup: false,
      selectNode: ''

    }
  },
  created() {
    this.scrollOps()
  },
  mounted() {
    this.retrieve()
  },
  computed: {
    // 사이드바 고정시 감싸고 있는 부모에 가로값 적용 부분
    bookMarkWidthClass() {
      return store.state.menu.flag.myMenuVisible === false
        ? ''
        : 'bookmark_box_width'
    }
  },
  watch: {

  },
  methods: {
    retrieve(treeData) {
      let setTree = menuData => {
        if (this.jstreeObj) this.jstreeObj.jstree(true).destroy() // 트리가 존재하면 트리 삭제
        this.initTree() // 트리 재설정
        this.setTreeMenu(menuData) // 새로운 메뉴 값으로 메뉴 그려줌
        this.setTreeClickEvent() // 트리가 그려진 후 tree 클릭 이벤트 셋팅
        this.setMoveNodeEvent()
      }

      if (!treeData) {
        store.dispatch('GetMyMenu').then(() => {
          setTree(store.state.user.myMenu) // 새로운 메뉴 값으로 메뉴 그려줌
        }).catch(() => {})
      } else {
        setTree(treeData)
      }
    },
    initTree() {
      // Tree instance를 생성한다.
      this.jstreeObj = $(this.$refs.menuTree).jstree({
        core: {
          check_callback: (e, node, parent) => {
            if (e === 'move_node') {
              if (this.editMode) {
                // 노드 이동시 이벤트
                if (
                  parent.data &&
                  parent.data.NTYPE &&
                  parent.data.NTYPE === 'F'
                ) {
                  // node_type 이 F 인 노드의 하위로만 이동 가능하다
                  return true
                } else return false
              } else {
                return false
              }
            } else if (e === 'rename_node' || e === 'edit') {
              console.log('e : ', e)
              console.log('node : ', node)
              return true
            } else {
              return true
            }
          },

          data: this.jstreeData,
          themes: {
            // 테마 적용
            name: 'proton',
            responsive: false,
            icons: true // 아이콘 사용함
          }
        },
        checkbox: {
          visible: false, // checkbox 최초 조회시에는 보이지 않게
          keep_selected_style: false, // 선택된 노드들 남아있는 것 남아있지 않게 처리
          // select_node 와 check_node 를 분리하기 위한 옵션 값으로 두가지 다 들어가야 합니다
          whole_node: false,
          tie_selection: false
        },
        // type 에 따라 아이콘 class 분리
        types: {
          F: {
            icon: 'far fa-folder-open text-white tree_icon_size'
          },
          M: {
            icon: 'far fa-file text-white tree_icon_size'
          }
        },
        plugins: ['checkbox', 'realcheckboxes', 'dnd', 'types'] // 체크박스, drag&drop, 수정 사용
      })
    },
    // jstree 셋팅
    setTreeMenu(menuData) {
      var treeNode = this.jstreeObj.jstree(true)
      this.jstreeData = []
      menuData.forEach(menuItem => {
        this.jstreeData.push({
          id: menuItem.CMENU,
          text: menuItem.PTEXT,
          parent: menuItem.PMENU,
          data: menuItem,
          type: menuItem.NTYPE // 아이콘 셋팅을 위한 값 셋팅
        })
      })
      treeNode.settings.core.force_text = true
      treeNode.settings.core.data = this.jstreeData
      treeNode.refresh()
    },
    // jstree 노드 클릭 이벤트 셋팅
    setTreeClickEvent() {
      this.jstreeObj.on('select_node.jstree', (e, selectNode) => {
        this.selectNode = selectNode.node
        // 노드 선택시 이벤트
        if (!this.editMode) {
          // ID 를 가진 메뉴만 라우터로 이동 가능하다
          if (this.selectNode.data.NTYPE === 'M') {
            this.$router.push(this.selectNode.data.PNAME) // 선택된 노드의 href(PNAME) 값으로 보내준다.
          }
        }
      })
    },
    // jstree 노드 이동 시 호출되는 이벤트 셋팅
    setMoveNodeEvent() {
      this.jstreeObj.on('move_node.jstree', (e, moveNodeInstance) => {
        let moveNode = moveNodeInstance.node
        let newParentId = moveNodeInstance.node.parent
        let parentNode = this.jstreeObj.jstree(true).get_node(newParentId)
        // 옮긴 노드에 대한 부모 아이디 셋팅
        moveNode.data.PMENU = parentNode.id
        // 1레벨 메뉴일 경우
        if (parentNode.id === '#') {
          // 메뉴 레벨 셋팅
          moveNode.data.MLEVEL = 1
        } else {
          // 그 이외의 경우에는 부모 노드 레벨 + 1
          moveNode.data.MLEVEL = parentNode.data.MLEVEL + 1
        }
        // 이동된 노드의 정렬 순서는 0 번이다
        moveNode.data.mnu_seq = 0
        if (parentNode.children.length > 1) {
          for (let i = 0; i < parentNode.children.length; i++) {
            // get_json 으로 가져오면 값 변경했을 때 반영이 되지 않아서 각 노드 ID 넣어서 노드 데이터 가져옴
            let sameLevelNode = this.jstreeObj
              .jstree(true)
              .get_node(parentNode.children[i])
            sameLevelNode.data.mnu_seq = i // 순서대로 mnu_seq 업데이트
            if (!sameLevelNode.data.node_status) {
              // node_status 값이 없으면 update 셋팅
              sameLevelNode.data['node_status'] = 'updated'
            }
          }
        }
        // node_status 값이 없을 경우에만 updated 셋팅
        if (!moveNode.data.node_status) moveNode.data.node_status = 'updated'
        // 자식 노드가 있을 경우
        if (moveNode.children.length > 0) {
          // 자식 노드에 대한 level, status 셋팅
          this.childNodeSet(moveNode.children, moveNode.data.MLEVEL)
        }
      })
    },
    // 자식 노드들에 대한 데이터 셋팅
    childNodeSet(nodeData, level) {
      nodeData.forEach(nodeId => {
        // nodeId 를 통해 자식 노드 데이터를 가져온다
        let node = this.jstreeObj.jstree(true).get_node(nodeId)
        // 부모 노드 레벨 + 1
        node.data.MLEVEL = level + 1
        // node_statue 가 없는 경우에만 updated 셋팅
        if (!node.data.node_status) node.data.node_status = 'updated'
        // 자식 노드가 존재할 때
        if (node.children.length > 0) {
          // 자식 노드에 대한 데이터 셋팅
          this.childNodeSet(node.children, node.data.MLEVEL)
        }
      })
    },
    // 편집버튼을 클릭했을 때 삭제버튼 노출 여부
    editBookMarkMenu() {
      this.editMode = !this.editMode
      // editMode 가 종료될 시점에 재조회 (편집중이던 내용 날림)
      if (!this.editMode) {
        this.retrieve()
      } else {
        // editMode 가 시작될 시점에 checkBox 셋팅
        this.setCheckBox()
      }
    },
    // 체크박스 셋팅 이벤트
    setCheckBox() {
      // editMode 일 떄마
      if (this.editMode) {
        // 체크박스 보이게 처리
        this.jstreeObj.jstree(true).show_checkboxes()
        this.jstreeObj.jstree(true).uncheck_all() // 삭제 성공 후 전체 체크 해제
      }
    },
    // 닫기 버튼 선택 시
    closeBookMarkMenu() {
      store.dispatch('ToggleMyMenuVisible')
    },
    // 마이메뉴 추가 (무조건 1레벨에 추가)
    addMyMenu() {
      if (this.editMode) {
        let treeAllData = this.jstreeObj.jstree(true).get_json('#')
        let menuSeq = treeAllData.length
        let myFolderId = jglib.getUniqueKey()
        this.jstreeObj.jstree('create_node', '#', {
          id: myFolderId,
          text: '새폴더',
          parent: '#',
          type: 'F',
          data: {
            CMENU: myFolderId,
            PTEXT: '새폴더',
            NTYPE: 'F',
            mnu_seq: menuSeq,
            PMENU: '#',
            node_status: 'created', // 저장시 사용할 상태값 업데이트
            MLEVEL: 1
          }
        })
      }
    },
    // 마이메뉴 삭제
    deleteMyMenu() {
      var checkedNodeList = this.jstreeObj.jstree(true).get_checked(true)
      if (checkedNodeList && checkedNodeList.length > 0) {
        // 체크된 노드 검사
        checkedNodeList.forEach(nodeData => {
          this.jstreeObj.jstree(true).delete_node(nodeData.id)
        })
      } else {
        Message.warn('선택된 노드가 없습니다.') // 선택된 노드 없으면 삭제 메시지 처리
      }
    },
    // 마이메뉴의 name 을 수정한다
    modifyMyMenuName() {
      // 수정 모드일 때만 수정 가능
      if (this.editMode) {
        // node_type 이 F 인 경우에만 수정 가능(기존 메뉴 수정 불가능)
        // edit 이벤트 처리
        this.jstreeObj.jstree(
          'edit',
          this.selectNode.id, // 선택된 node Id
          this.selectNode.text, // 선택된 node의 text 값
          nodeNewVal => {
            // 변경된 데이터를 data 내부에 반영(실제 데이터)

            nodeNewVal.data.PTEXT = nodeNewVal.text
            // 수정이 끝나고 난 후 실행될 callback 함수
            // node_status 값이 없는 경우에만 updated 처리함
            // 있는경우는 created 혹은 updated 가 이미 셋팅된 경우이기 때문
            if (!nodeNewVal.data.node_status) {
              nodeNewVal.data['node_status'] = 'updated' // 저장시 활용하기 위한 상태값 업데이트
            }
          }
        )
      }
    },
    // 마이메뉴 수정 사항을 저장한다 (추가 및 수정)
    saveMyMenu() {
      if (this.editMode) {
        // 트리 전체 데이터 가져옴
        let treeAllData = this.jstreeObj.jstree(true).get_json('#')
        // 저장 틀을 만들기 위한 함수를 호출한다
        let treeSaveData = this.setSaveTreeData(treeAllData)
        // 저장 및 재조회
        updateBookmarks(treeSaveData, true)
          .then(res => {
            Message.success('즐겨찾기 저장이 완료되었습니다.') // 메시지 처리
            this.editBookMarkMenu()
          })
          .catch(() => {
            Message.err(
              '즐겨찾기 저장에 실패하였습니다. 잠시 후 다시 시도해주세요.'
            ) // 저장 실패 시 메시지
          })
      }
    },
    // 트리 저장을 위한 데이터 셋팅
    setSaveTreeData(treeData, listStore) {
      if (!listStore) {
        listStore = []
      }
      treeData.forEach(node => {
        // 추가될 노드 배치
        listStore.push(node.data)

        // 자식 노드가 있을 때
        if (node.children.length > 0) {
          // 자식 노드에 대한 데이터 셋팅
          this.setSaveTreeData(node.children, listStore)
        }
      })
      return listStore
    },
    scrollOps() {
      this.bookMarkOps = getScrollOption()
    }
  },
  beforeDestroy() {
    if (this.jstreeObj) this.jstreeObj.jstree(true).destroy()
  }
}
</script>

<style scoped lang="less" >
</style>
