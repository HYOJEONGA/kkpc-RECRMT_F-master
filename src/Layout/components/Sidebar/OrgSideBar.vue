<template>
  <div v-show="this.$store.state.menu.flag.asideUse" class="side_menu_box">
    <!-- 메뉴 접었을때 보이는 아이콘 -->
    <i
      v-if="!this.$store.state.menu.flag.asideVisiable"
      class="el-icon-arrow-right"
      :class="asideOuterButtonClass"
      @click="toggleSideMenu"
    ></i>
    <div
      v-show="this.$store.state.menu.flag.asideVisiable"
      class="side_menu"
      :class="asideWidthClass"
    >
      <el-aside width="230px" class="fixed fixed_side_height">
        <vue-scroll :ops="scrollOptions">
          <div class="org_side_height">
            <div class="aside_title">조직도</div>
            <!-- mss일 경우 보여지는 조직도 jstreea -->
            <el-menu class="kkpc_group" :router="true" :default-active="$route.path">
              <i class="el-icon-arrow-left" @click="toggleSideMenu"></i>
              <!-- 검색영역 대채 - 멀티셀렉트 -->
              <div class="w-full select2_custom_style">
                <multiselect
                  v-model="multiSelect.value"
                  label="text"
                  :options="multiSelect.options"
                  :placeholder="multiSelect.multiSelectPlaceholder"
                  :selectedLabel="''"
                  :deselectLabel="''"
                  :selectLabel="''"
                  :optionsLimit="multiSelect.optionLimit"
                  @search-change="searchChange"
                >
                  <span slot="noResult">검색 결과 없습니다.</span>
                  <template slot="afterList">
                    <span v-if="multiSelect.showMore" class="pl-4">
                      ...
                      <b>more({{ multiSelect.showMoreCount }})</b>, 검색해주세요.
                    </span>
                  </template>
                </multiselect>
              </div>
            </el-menu>
            <!-- 조직도 트리 -->
            <div ref="menuTree" class="menuTree_style mt-2 mb-0 w-full"></div>
          </div>
        </vue-scroll>
      </el-aside>
    </div>
  </div>
</template>

<script>
import { getOrgList } from '@/api/common/org'
import Multiselect from 'vue-multiselect'
import { getScrollOption } from '@/utils/scroll'
import EventHandler from '@/utils/eventHandler'
require('@/assets/theme/proton/style.min.css')
require('jstree')

export default {
  name: 'sidebar',
  components: {
    Multiselect
  },
  data() {
    return {
      temps: [],
      scrollOptions: {},
      treeObj: '', // tree 인스턴스가 생성되면 이곳에 저장된다
      treeData: [], // jstree에 필요한 데이터 셋
      allTreeNode: [], // jstree의 전체 노드 정보
      treeOps: {},
      multiSelect: {
        value: [], // single 선택도 초기값이 []로 셋팅해야 placeholder가 출력됨
        options: [],
        multiSelectPlaceholder: '검색어를 입력하세요.',
        multiSelectLabelOptionVal: '',
        showMore: false,
        showMoreCount: 0,
        optionLimit: 5
      }
    }
  },
  props: {
    onlyChief: {
      type: Boolean,
      default: false
    },
    onlyFocus: {
      type: Boolean,
      default: false
    }
  },
  created() {
    this.scrollOps()
  },
  mounted() {
    this.resizeWindow()
    // 트리를 그려준다.
    this.initJstree()
    // jstree 생성 비동기 이슈가 간혹 발생하여 딜레이 제공
    // 트리에 데이터를 셋팅한다.
    this.retrieveOrg()
    // 검색 시, multi select limit 초과 메시지 출력 여부
    this.checkCountforShowLimitText()
  },
  watch: {
    'multiSelect.value': function(newValue, oldValue) {
      // 선택된 값이 있을 경우, jstree 검색 기능을 활성화한다.
      if (newValue) {
        this.treeObj.jstree(true).search(newValue.text)
        // 검색 결과 내역 자동 선택
        this.treeObj.jstree('deselect_all')
        this.treeObj.jstree('select_node', newValue.id)
      } else {
        this.treeObj.jstree(true).search('')
      }
    },
    onlyChief: function(newValue, oldValue) {
      // 체크박스가 변경될 떄마다 조직도를 재조회한다.
      this.retrieveOrg()
    },
    onlyFocus: function(newValue, oldValue) {
      // 체크박스가 변경될 떄마다 조직도를 재조회한다.
      this.retrieveOrg()
    }
  },
  computed: {
    asideOuterButtonClass() {
      return this.$store.state.menu.flag.asideVisiable === false ? 'clo_icon' : ''
    },
    // 사이드바 고정시 감싸고 있는 부모에 가로값 적용 부분
    asideWidthClass() {
      return this.$store.state.menu.flag.asideVisiable === false ? '' : 'aside_width'
    }
  },
  methods: {
    toggleSideMenu() {
      this.$store.dispatch('ToggleAsideMenuVisiable')
      this.resizeWindow()
    },
    scrollOps() {
      this.scrollOptions = getScrollOption()
    },
    resizeWindow() {
      this.$nextTick(() => {
        jglib.callResizeEvent()
      })
    },
    // 조직도 조회
    retrieveOrg() {
      // 조직도 조회간, 서비스 타입이 바로 셋팅 안되는 이슈가 있어서 delay를 줌
      EventHandler.once(() => {
        let reqObj = {
          chief: this.onlyChief ? 'X' : undefined,
          focus: this.onlyFocus ? 'X' : undefined,
          stype: this.$store.state.menu.selectService.name
        }
        getOrgList(reqObj).then(res => {
          this.setTreeData(res) // 트리에 데이터를 넣어준다.
          this.allTreeNode.refresh()
          // MultiSelect option 값 처리
          this.multiSelect.options = this.treeData
        }).catch(() => {})
      }, 'set-service-type')
    },
    // 검색 시, 검색 이상의 데이터가 나올 경우 ..more 정보가 출력되게 함.
    checkCountforShowLimitText: _.debounce(function(str) {
      let cntItem = this.multiSelect.options.length
      let cntFindItem = cntItem
      let cntLimit = this.multiSelect.optionLimit
      let textList = this.multiSelect.options.map(opt => {
        return opt.text
      })
      if (str) {
        let searchTargets = textList.filter(txt => {
          return txt.indexOf(str) !== -1
        })
        cntFindItem = searchTargets.length
      }
      // 검색 개수가 option에 정의한 출력 제한 개수보다 많다면...
      if (cntFindItem > cntLimit) {
        this.multiSelect.showMore = true
        this.multiSelect.showMoreCount = cntFindItem - cntLimit
      }
    }, 300),

    searchChange(str) {
      this.multiSelect.showMore = false
      this.multiSelect.showMoreCount = 0
      this.checkCountforShowLimitText(str)
    },
    setTreeData(orgTreeData) {
      this.treeData = []
      orgTreeData.forEach(treeItem => {
        // POBJID값이 00000000 경우 최상위 값으로 jstree가 최상위로 인식할 수 있도록 # 으로 변경
        if (treeItem.POBJID === '00000000') {
          // 부모메뉴 아이디가 비어있으면 # 셋팅
          treeItem.POBJID = '#'
        }
        if (treeItem.PARENT_ID === '0000000000') {
          // 부모메뉴 아이디가 비어있으면 # 셋팅
          treeItem.PARENT_ID = '#'
        }
        let node = {
          parent: treeItem.PARENT_ID ? treeItem.PARENT_ID : treeItem.POBJID,
          id: treeItem.NODE_ID ? treeItem.NODE_ID : treeItem.OBJID,
          text: treeItem.ZCODT_T ? `${treeItem.STEXT} ${treeItem.ZCODT_T}` : `${treeItem.STEXT}`,
          validation: true,
          data: Object.assign(treeItem, { state: 'none' }) // 조회해서 가져온 데이터는 none으로 셋팅
        }
        // 사용자 중 ZCODT_T 값이 없는 인원들(OTYPE > P)에 대한 보정
        // 전무의 경우 ZCODT_T 값이 없음.
        if (treeItem.OTYPE === 'P' && !treeItem.ZCODT_T) {
          node.text = `${treeItem.STEXT} ${treeItem.ZCODU_T}`
        }
        // 리더의 경우 명칭 옆에 '★' 추가
        if (treeItem.LEADER) {
          node.text = node.text + ' ★'
        }
        this.treeData.push(node)
      })
      this.allTreeNode = this.treeObj.jstree(true) // 전체 노드 정보를 저장 (많이 쓰이는 항목이므로 변수처리)
      this.allTreeNode.settings.core.data = this.treeData
    },
    // 그리드 설정
    initJstree() {
      // Tree instance를 생성한다.
      this.treeObj = $(this.$refs.menuTree).jstree({
        core: {
          data: this.treeData, // State 내 treeData를 저장소로 사용한다.
          themes: {
            name: 'proton',
            responsive: false,
            icons: false,
            dots: false
          }
        },
        plugins: ['search']
      })
      this.treeObj.on('select_node.jstree', (event, select) => {
        // 값이 있는 유효한 조직이나 사용자 선택 시, 부모에게 그 값을 전달한다.
        this.$emit('selectMember', select.node.data)
      })
      this.treeObj.on('hover_node.jstree', function(event, select) { // tooltip 표시
        $('#' + select.node.id).prop('title', select.node.text)
      })
    },
    // 조직도 Tree에서 특정 인원을 선택했을 경우
    selectNodeInJstree() {}
  },
  beforeDestroy() {
    if (this.treeObj.jstree(true)) {
      this.treeObj.off('select_node.jstree')
      this.treeObj.jstree(true).destroy()
    }
  }
}
</script>

<style scoped lang="less" >
.menuTree_style {
  height: 200px;
  text-align: left;
}
</style>
