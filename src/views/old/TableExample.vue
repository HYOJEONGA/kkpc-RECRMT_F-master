<template>
  <div>
    <h2 class="pb-2">Table</h2>
    <div class="flex flex-wrap">
      <div class="w-full p-2 xl:w-1/2 xl:float-left">
        <table class="tbl_box">
          <caption class="cap_title">테이블1</caption>
          <thead class="tbl_head">
            <tr>
              <th>Col1</th>
              <th>SourceTypr</th>
              <th>Col2</th>
              <th>Location</th>
              <th>Col3</th>
            </tr>
          </thead>
          <tbody class="tbl_body">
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

      <div class="w-full p-2 xl:w-1/2 xl:float-left">
        <table class="tbl_box">
          <caption class="cap_title">테이블1</caption>
          <thead class="tbl_head">
            <tr>
              <th>Source</th>
              <th class="hidden lg:table-cell xl:table-cell">Col4</th>
              <th>Key</th>
              <th>Timestamp</th>
              <th>Tags</th>
            </tr>
          </thead>
          <tbody class="tbl_body">
            <tr v-for="list2 in lists2" :key="'sample_table2_'+list2.id">
              <td>{{ list2.id }}</td>
              <td class="hidden lg:table-cell xl:table-cell">{{ list2.userId }}</td>
              <td>{{ list2.msg }}</td>
              <td>{{ list2.location }}</td>
              <td>{{ list2.Col3 }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="w-full p-2">
        <table class="tbl_box">
          <caption class="cap_title">테이블1</caption>
          <thead class="tbl_head">
            <tr>
              <th>Col1</th>
              <th>SourceTypr</th>
              <th class="hidden lg:table-cell xl:table-cell">Col2</th>
              <th>Location</th>
              <th>Col3</th>
              <th class="hidden lg:table-cell xl:table-cell">Source</th>
              <th class="hidden lg:table-cell xl:table-cell">Col4</th>
              <th>Key</th>
              <th class="hidden lg:table-cell xl:table-cell">Timestamp</th>
              <th class="hidden lg:table-cell xl:table-cell">Tags</th>
            </tr>
          </thead>
          <tbody class="tbl_body">
            <tr v-for="list3 in lists3" :key="'sample_table3_'+list3.id">
              <td>{{ list3.id }}</td>
              <td>{{ list3.userId }}</td>
              <td class="hidden lg:table-cell xl:table-cell">{{ list3.msg }}</td>
              <td>{{ list3.location }}</td>
              <td>{{ list3.Col3 }}</td>
              <td class="hidden lg:table-cell xl:table-cell">{{ list3.Source }}</td>
              <td class="hidden lg:table-cell xl:table-cell">{{ list3.Col4 }}</td>
              <td>{{ list3.Key }}</td>
              <td class="hidden lg:table-cell xl:table-cell">{{ list3.Timestamp }}</td>
              <td class="hidden lg:table-cell xl:table-cell">{{ list3.Tags }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="w-full p-2 tbl_border">
        <div class="w-full xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left md:w-1/2 md:float-left px-4">
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.tbl_box</span>
            <span class="word_keep">border-top: 2px 선 #757984, 가로: 100%</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.cap_title</span>
            <span class="word_keep">캡션 안보이고 영역안잡히게 처리(text-indent, overfole)</span>
          </p>
        </div>
        <div class="w-full xl:w-1/2 xl:float-left lg:w-1/2 lg:float-left md:w-1/2 md:float-left px-4">
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.tbl_head</span>
            <span class="word_keep">배경: #edeef3, 폰트사이즈: 15px</span>
            <span class="font-bold block pb-1">.tbl_head th</span>
            <span class="word_keep">border: 1px 선 #d3dbe3, 폰트컬러: #edeef3, 높이: 30px</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.tbl_body tr:active</span>
            <span class="word_keep">배경: #a5adbe, 폰트컬러: #fff</span>
            <span class="font-bold block pb-1">.tbl_body td</span>
            <span class="word_keep">border: 1px 선 #d3dbe3, 높이: 30px, 텍스트 좌측정렬, 좌우패딩: 3px</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data () {
    return {
      lists: [
        { id: '1', userId: 'user', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root' },
        { id: '2', userId: 'user', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root' }
      ],
      lists2: [
        { id: '1', userId: 'Administrator', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root' },
        { id: '2', userId: 'Administrator', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root' }
      ],
      lists3: [
        { id: '1', userId: 'user', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root', Source: 'Administrator', Col4: '2', Key: '1', Timestamp: '2019-01-30', Tags: 'id' },
        { id: '2', userId: 'user', msg: '기준 정보 관리', location: '01.00000.0', Col3: 'root', Source: 'Administrator', Col4: '2', Key: '1', Timestamp: '2019-01-30', Tags: 'id' }
      ]
    }
  }
}
</script>

<style>

</style>
