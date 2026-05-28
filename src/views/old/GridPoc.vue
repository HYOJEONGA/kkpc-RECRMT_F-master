<template>
  <div>
    <p>Grid PoC</p>
    <grid :rowData="rows" :columnData="columns" />
  </div>
</template>

<script>
import Grid from '@/components/grid/TuiGrid'

export default {
  components: {
    Grid
  },
  data() {
    return {
      rows: [
        // for rowData prop
        {
          name: 'Beautiful Lies',
          artist: 'Birdy'
        },
        {
          name: 'X',
          artist: 'Ed Sheeran'
        }
      ],
      columns: [
        // for columnData prop
        {
          title: 'Name',
          name: 'name'
        },
        {
          title: 'Artist',
          name: 'artist'
        }
      ]
    }
  }
}
</script>

<style scoped>
</style>
