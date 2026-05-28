<template>
  <div v-if="showTagView" class="history_area flex">
    <div class="menu_box relative">
      <div class="menu_tab" @click="openMenu">
        <span class="pr-1">메뉴</span>
        <i class="fas fa-bars"></i>
      </div>
    </div>
    <div class="history_box pl-5 w-11/12 text-left whitespace-no-wrap">
      <vue-scroll :ops="options">
        <draggable v-model="$store.state.tagsView.visitedViews">
          <router-link
            v-for="tag in $store.state.tagsView.visitedViews"
            class="history_tab"
            ref="tag"
            @click.middle.native.stop="closeSelectedTag(tag)"
            :class="isActive(tag)?'tab_active':''"
            :to="{ path: tag.path, query: tag.query, fullPath: tag.fullPath }"
            :key="tag.path"
            tag="span"
          >
            {{ getMenuTitle(tag) }}
            <i
              class="el-icon-close"
              @click.prevent.stop="closeSelectedTag(tag)"
            ></i>
          </router-link>
        </draggable>
      </vue-scroll>
    </div>
  </div>
</template>

<script>
import envs from '@/envs'
import store from '@/store'
import draggable from 'vuedraggable'
import { getScrollOption } from '@/utils/scroll'

export default {
  name: 'TagView',
  components: {
    draggable
  },
  // vuescroll 컴포넌트 사용을 위해 data 값 정의
  data() {
    return {
      options: {}
    }
  },
  computed: {
    visitedViews() {
      return store.state.tagsView.visitedViews
    },
    showTagView() {
      // tag-view 사용 여부와, 1개 일 경우 tag-view는 출력되지 않는다.
      if (!this.$store.state.menu.flag.tagViewUse) return false
      if (this.$store.state.tagsView.visitedViews.length <= 1) {
        // 두개부터 출력되는 경우
        if (this.$store.state.tagsView.viewType === 'FROM_TWO') return false
      }
      return true
    }
  },
  watch: {
    $route() {
      if (this.exceptUrl()) return
      this.addViewTags()
      this.moveToCurrentTag()
      this.$nextTick(() => {
        jglib.callResizeEvent()
      })
    }
  },
  created() {
    this.scrollOps()
  },
  mounted() {
    if (this.exceptUrl()) return
    this.addViewTags()
  },
  methods: {
    exceptUrl() {
      if (
        envs.framework.whiteList.some(whiteUrl => {
          return this.$route.path === whiteUrl
        })
      ) { return true }
      return false
    },
    isActive(route) {
      return route.path === this.$route.path
    },
    getMenuTitle(tag) {
      let currentMenu = _.find(store.state.menu.menus, {
        href: tag.path
      })
      if (!currentMenu) currentMenu = tag.name
      else currentMenu = currentMenu.menu_id
      return this.$t(currentMenu)
    },
    addViewTags() {
      const { name } = this.$route
      if (name) {
        store.dispatch('AddView', this.$route)
      }
      return false
    },
    moveToCurrentTag() {
      const tags = this.$refs.tag
      this.$nextTick(() => {
        if (!tags) return
        for (const tag of tags) {
          if (tag.to.path === this.$route.path) {
            if (tag.to.fullPath !== this.$route.fullPath) {
              store.dispatch('UpdateVisitedView', this.$route)
            }

            break
          }
        }
      })
    },
    closeSelectedTag(view) {
      event.preventDefault()
      store.dispatch('DelView', view).then(({ visitedViews }) => {
        if (this.isActive(view)) {
          const latestView = visitedViews.slice(-1)[0]
          if (latestView) {
            this.$router.push(latestView)
          } else {
            this.$router.push('/')
          }
        }
      }).catch(() => {})
    },
    closeOthersTags() {
      this.$router.push(this.selectedTag)
      store.dispatch('DelOthersViews', this.selectedTag).then(() => {
        this.moveToCurrentTag()
      }).catch(() => {})
    },
    closeAllTags() {
      store.dispatch('DelAllViews')
      this.$router.push('/')
    },
    closeMenu() {
      this.visible = false
    },
    scrollOps() {
      let ops = {
        rail: {
          size: '10px'
        },
        scrollPanel: {
          scrollingY: false, // 스크롤 할 것인지 여부
          scrollingX: true // 스크롤 할 것인지 여부
        }
      }
      this.options = getScrollOption(ops)
    },
    openMenu() {
      this.$emit('openMenu')
    }
  }
}
</script>

<style scoped lang="less">
.menu_box {
  width: 100px;
  height: 34px;
  padding: 0 0 0 27px;
  text-align: left;
  border-bottom: 1px solid #d4dce4;
  &::after {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 1px;
    height: 27px;
    background: #d4dce4;
  }
  .menu_tab {
    border-style: solid;
    display: inline-block;
    text-decoration: none;
    cursor: pointer;
    height: 26px;
    border-color: #d4dce4;
    font-family: 'Malgun Gothic';
    font-size: 14px;
    line-height: 24px;
    color: #333;
  }
}
</style>
