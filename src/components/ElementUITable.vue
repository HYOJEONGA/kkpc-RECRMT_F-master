<template>
  <div class="relative el_paging">
    <el-table :data="tableData" :height="`${heights}px`">
      <el-table-column
        v-for="col in columns"
        header-align="center"
        :key="`el_table_column_${col.label}`"
        :prop="col.prop"
        :label="col.label"
        :width="col.minWidth ? '-' : (col.width || 100)"
        :min-width="col.minWidth || col.width || 100"
        :align="col.align ? col.align : 'left'"
      ></el-table-column>
    </el-table>
    <el-pagination
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page.sync="retrieveCopyData.currentPage"
      :page-sizes="pageArray"
      :page-size="retrieveCopyData.selectPageCnt"
      layout="sizes, prev, pager, next"
      :total="tableDataCnt"
    ></el-pagination>
  </div>
</template>
<script>
export default {
  name: 'ElementUITable',
  data() {
    return {
      tableAllData: [],
      tableData: [],
      tableDataCnt: 1,
      retrieveCopyData: {
        selectPageCnt: 5,
        currentPage: 1
      }
    }
  },
  props: {
    columns: {
      type: Array,
      require: true
    },
    pageArray: {
      type: Array,
      require: false,
      default() {
        return [10, 15, 20, 30]
      }
    },
    retrieveData: {
      type: Object,
      require: true
    },
    retrieveApi: {
      type: Function,
      require: true
    },
    heights: {
      type: Number,
      require: false,
      default() {
        return 339
      }
    }
  },
  created() {
    if (!this.columns) {
      return
    }
    this.retrieveCopyData.selectPageCnt = this.pageArray[0]
    Object.assign(this.retrieveCopyData, this.retrieveData)
  },
  mounted() {},
  methods: {
    retrieve() {
      if (typeof this.retrieveApi !== 'function') {
        return
      }

      let reqObj = {}
      if (this.retrieveCopyData) {
        reqObj = this.retrieveCopyData
      }
      return new Promise((resolve, reject) => {
        this.retrieveApi(reqObj)
          .then(response => {
            this.tableDataCnt = response.length
            this.tableAllData = response
            this.tableData = this.getPaginatedItems(
              response,
              this.retrieveCopyData.currentPage,
              this.retrieveCopyData.selectPageCnt
            )
            resolve()
          })
          .catch(error => {
            reject(error)
          })
      })
    },
    handleSizeChange(val) {
      this.retrieveCopyData.selectPageCnt = val
      this.tableData = this.getPaginatedItems(
        this.tableAllData,
        this.retrieveCopyData.currentPage,
        this.retrieveCopyData.selectPageCnt
      )
    },
    handleCurrentChange(val) {
      this.retrieveCopyData.currentPage = val
      this.tableData = this.getPaginatedItems(
        this.tableAllData,
        this.retrieveCopyData.currentPage,
        this.retrieveCopyData.selectPageCnt
      )
    },
    getPaginatedItems(items, page, selectCnt) {
      let pageCnt = (page - 1) * selectCnt
      return _.chain(items)
        .slice(pageCnt)
        .take(selectCnt)
        .value()
    }
  }
}
</script>
