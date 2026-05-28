<template>
  <div>
    <table class="table_basic w-full">
      <caption class="tts">테이블</caption>
      <thead>
        <tr>
          <th scope="col">Col1</th>
          <th scope="col">SourceTypr</th>
          <th scope="col">Col2</th>
          <th scope="col">Location</th>
          <th scope="col">Col3</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="list in lists" :key="'sample_table1_'+list.id">
          <td>{{ list.id }}</td>
          <td>{{ list.userId }}</td>
          <td>{{ list.msg }}</td>
          <td>{{ list.location }}</td>
          <td>{{ list.Col3 }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'TableCompA',
  data() {
    return {
      lists: [
        {
          id: '1',
          userId: 'user',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root'
        },
        {
          id: '2',
          userId: 'user',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root'
        }
      ]
    }
  }
}
</script>

<style scoped>
</style>
