<template>
  <li>
    <div
      v-if="node.kind !== 'emp'"
      :class="['tpl-tree-node', levelClass, 'is-org-selectable']"
    >
      <button
        v-if="hasChildren"
        type="button"
        class="tpl-tree-toggle"
        @click.stop="onToggle"
      >
        {{ expanded ? '-' : '+' }}
      </button>
      <span v-else class="tpl-tree-toggle tpl-tree-toggle--spacer" aria-hidden="true"></span>
      <span class="tpl-tree-label" @click="onOrgLabelClick">{{ node.name }}</span>
      <span class="tpl-tree-kind">{{ kindLabel }}</span>
    </div>
    <div
      v-else
      class="tpl-tree-node tpl-tree-node--emp"
      @click="onEmpClick"
    >
      {{ node.name }} ({{ node.empNo }})
    </div>
    <ul v-show="hasChildren && expanded" class="tpl-tree-child">
      <org-deep-tree-node
        v-for="ch in node.children"
        :key="ch.id"
        :node="ch"
        :expanded-ids="expandedIds"
        @toggle="$emit('toggle', $event)"
        @select-org="$emit('select-org', $event)"
        @select-emp="$emit('select-emp', $event)"
      />
    </ul>
  </li>
</template>

<script>
/**
 * 다단계 조직 트리 재귀 노드 (Template11/15). kind: company|rootOrg|parentOrg|midOrg|dept|emp
 * 이벤트: toggle(id), select-org(node), select-emp(node)
 */
export default {
  name: 'OrgDeepTreeNode',
  props: {
    node: {
      type: Object,
      required: true
    },
    expandedIds: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    hasChildren() {
      return this.node.children && this.node.children.length > 0
    },
    expanded() {
      return this.expandedIds.includes(this.node.id)
    },
    levelClass() {
      const map = {
        company: 'tpl-tree-node--company',
        rootOrg: 'tpl-tree-node--rootOrg',
        parentOrg: 'tpl-tree-node--parentOrg',
        midOrg: 'tpl-tree-node--midOrg',
        dept: 'tpl-tree-node--dept'
      }
      return map[this.node.kind] || ''
    },
    kindLabel() {
      const labels = {
        company: '회사',
        rootOrg: '최상위',
        parentOrg: '상위',
        midOrg: '중간',
        dept: '부서'
      }
      return labels[this.node.kind] || ''
    }
  },
  methods: {
    onToggle() {
      this.$emit('toggle', this.node.id)
    },
    onOrgLabelClick() {
      this.$emit('select-org', this.node)
    },
    onEmpClick() {
      this.$emit('select-emp', this.node)
    }
  }
}
</script>

<style lang="less" scoped>
/* 각 계층마다 자식 ul에 들여쓰기 (부모 SFC scoped는 자식 내부 ul에 적용되지 않음) */
ul.tpl-tree-child {
  list-style: none;
  margin: 4px 0 6px 0;
  padding: 0 0 0 20px;
}
.tpl-tree-node {
  padding: 4px 6px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
.tpl-tree-toggle {
  width: 20px;
  height: 20px;
  margin-right: 4px;
  border: 1px solid #c9ced6;
  background: #fff;
  line-height: 1;
  flex-shrink: 0;
}
.tpl-tree-toggle--spacer {
  visibility: hidden;
  pointer-events: none;
}
.tpl-tree-kind {
  margin-left: 6px;
  font-size: 11px;
  font-weight: 400;
  color: #64748b;
}
.is-org-selectable .tpl-tree-label {
  cursor: pointer;
}
.tpl-tree-label {
  user-select: none;
}
.tpl-tree-node--emp {
  cursor: pointer;
  padding-left: 28px;
  font-weight: 400;
}
.tpl-tree-node--company {
  font-weight: 800;
}
.tpl-tree-node--rootOrg {
  font-weight: 700;
}
.tpl-tree-node--parentOrg {
  font-weight: 600;
}
.tpl-tree-node--midOrg {
  font-weight: 600;
}
.tpl-tree-node--dept {
  font-weight: 600;
}
</style>
