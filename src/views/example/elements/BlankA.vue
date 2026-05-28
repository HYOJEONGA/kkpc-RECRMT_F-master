<template>
  <div>
    <h2>Blank A</h2>
    <p>{{ itemData.title }}</p>
  </div>
</template>

<script>
export default {
  name: 'BlankA',
  props: {
    itemData: Object
  }
}
</script>

<style scoped>
</style>
