<template>
  <div>
    <!-- 폼샘플 헤더 -->
    <div class="flex flex-wrap mb-4">
      <!-- 타이틀 -->
      <div class="w-full lg:w-1/2 text-left">
        <h2 class="uiframe_tlt_page">Table</h2>
      </div>
      <!-- 버튼 -->
      <div class="w-full lg:w-1/2 text-right mt-2 lg:mt-0">
        <button
          type="button"
          class="uiframe_btn btn_pg_clr1"
        >{{ $t('buttonSet.title.button-title') }}</button>
        <button
          type="button"
          class="uiframe_btn btn_pg_clr1"
          disabled
        >{{ $t('buttonSet.title.button-title') }}</button>
        <button type="button" class="uiframe_btn btn_pg_clr2">{{ $t('common.button.cancel') }}</button>
        <button
          type="button"
          class="uiframe_btn btn_pg_clr1 hidden"
          disabled
        >{{ $t('common.button.cancel') }}</button>
      </div>
    </div>
    <!-- 테이블 영역 -->
    <div class="flex flex-wrap">
      <!-- 테이블 1 -->
      <div class="w-full">
        <table class="table_basic w-full mb-4">
          <caption class="tts">{{ $t('table.label.table') }}</caption>
          <thead>
            <tr>
              <th scope="col">Col1</th>
              <th scope="col">SourceTypr</th>
              <th scope="col" class="hidden lg:table-cell">Col2</th>
              <th scope="col">Location</th>
              <th scope="col">Col3</th>
              <th scope="col" class="hidden lg:table-cell">Source</th>
              <th scope="col" class="hidden lg:table-cell">Col4</th>
              <th scope="col">Key</th>
              <th scope="col" class="hidden lg:table-cell">Timestamp</th>
              <th scope="col" class="hidden lg:table-cell">Tags</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="list3 in lists3" :key="'sample_table3_'+list3.id">
              <td>{{ list3.id }}</td>
              <td>{{ list3.userId }}</td>
              <td class="hidden lg:table-cell">{{ list3.msg }}</td>
              <td>{{ list3.location }}</td>
              <td>{{ list3.Col3 }}</td>
              <td class="hidden lg:table-cell">{{ list3.Source }}</td>
              <td class="hidden lg:table-cell">{{ list3.Col4 }}</td>
              <td>{{ list3.Key }}</td>
              <td class="hidden lg:table-cell">{{ list3.Timestamp }}</td>
              <td class="hidden lg:table-cell">{{ list3.Tags }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- 테이블 2 -->
      <div class="w-full xl:w-1/2">
        <div class="xl:mr-2">
          <table class="table_basic w-full mb-4">
            <caption class="tts">{{ $t('table.label.table') }}</caption>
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
      </div>
      <!-- 테이블 3 -->
      <div class="w-full xl:w-1/2">
        <div class="xl:ml-2">
          <table class="table_basic w-full mb-4">
            <caption class="tts">{{ $t('table.label.table') }}</caption>
            <thead>
              <tr>
                <th scope="col">Source</th>
                <th scope="col" class="hidden lg:table-cell">Col4</th>
                <th scope="col">Key</th>
                <th scope="col">Timestamp</th>
                <th scope="col">Tags</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="list2 in lists2" :key="'sample_table2_'+list2.id">
                <td>{{ list2.id }}</td>
                <td class="hidden lg:table-cell">{{ list2.userId }}</td>
                <td>{{ list2.msg }}</td>
                <td>{{ list2.location }}</td>
                <td>{{ list2.Col3 }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <!-- 테이블 4 -->
      <div class="w-full">
        <table class="table_basic table_list w-full mb-4">
          <caption class="tts">{{ $t('table.label.table') }}</caption>
          <thead>
            <tr>
              <th scope="col" rowspan="2">Col1</th>
              <th scope="col">SourceTypr</th>
              <th scope="col" rowspan="2" class="hidden lg:table-cell">Col2</th>
              <th scope="col">Location</th>
              <th scope="col">Col3</th>
              <th scope="col" class="hidden lg:table-cell">Source</th>
              <th scope="col" class="hidden lg:table-cell">Col4</th>
              <th scope="col">Key</th>
              <th scope="col" class="hidden lg:table-cell">Timestamp</th>
              <th scope="col" class="hidden lg:table-cell">Tags</th>
            </tr>
            <tr>
              <th scope="col">SourceTypr</th>
              <th scope="col">Location</th>
              <th scope="col">Col3</th>
              <th scope="col" class="hidden lg:table-cell">Source</th>
              <th scope="col" class="hidden lg:table-cell">Col4</th>
              <th scope="col">Key</th>
              <th scope="col" class="hidden lg:table-cell">Timestamp</th>
              <th scope="col" class="hidden lg:table-cell">Tags</th>
            </tr>
          </thead>
          <!-- tbody 영역 -->
          <tbody v-for="list4 in lists4" :key="'sample_table4_'+list4.id">
            <tr>
              <td rowspan="2">{{ list4.col1 }}</td>
              <td>{{ list4.col1SourceTypr1 }}</td>
              <td rowspan="2" class="hidden lg:table-cell">{{ list4.col2 }}</td>
              <td>{{ list4.col2Location1 }}</td>
              <td>{{ list4.col3_1 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col3Source1 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col4_1 }}</td>
              <td>{{ list4.col4Key1 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col4Timestamp1 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col4Tags1 }}</td>
            </tr>
            <tr>
              <td>{{ list4.col1SourceTypr2 }}</td>
              <td>{{ list4.col2Location2 }}</td>
              <td>{{ list4.col3_2 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col3Source2 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col4_2 }}</td>
              <td>{{ list4.col4Key2 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col4Timestamp2 }}</td>
              <td class="hidden lg:table-cell">{{ list4.col4Tags2 }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <!-- 정보 및 페이징 영역 -->
    <div class="w-full">
      <div class="uiframe_pgnv relative">
        <!-- 총 개수 -->
        <p class="total text-left sm:absolute top-0 left-0">
          Total :
          <span class="num">80000</span> 개
        </p>
        <!-- 페이징 -->
        <div class="pager text-center mt-5 lg:mt-0">
          <a
            href="#"
            class="direction first whitespace-no-wrap overflow-hidden"
          >{{ $t('table.label.first') }}</a>
          <a
            href="#"
            class="direction prev whitespace-no-wrap overflow-hidden"
          >{{ $t('table.label.previous') }}</a>
          <strong class="active">1</strong>
          <a href="#">2</a>
          <a href="#">3</a>
          <a href="#">4</a>
          <a href="#">5</a>
          <a
            href="#"
            class="direction next whitespace-no-wrap overflow-hidden"
          >{{ $t('table.label.next') }}</a>
          <a
            href="#"
            class="direction last whitespace-no-wrap overflow-hidden"
          >{{ $t('table.label.end') }}</a>
        </div>
        <!-- 리스트에 뿌려주는 수 -->
        <select class="select_count absolute top-0 right-0">
          <option value>10</option>
          <option value>20</option>
          <option value>30</option>
        </select>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Table',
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
      ],
      lists2: [
        {
          id: '1',
          userId: 'Administrator',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root'
        },
        {
          id: '2',
          userId: 'Administrator',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root'
        }
      ],
      lists3: [
        {
          id: '1',
          userId: 'user',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root',
          Source: 'Administrator',
          Col4: '2',
          Key: '1',
          Timestamp: '2019-01-30',
          Tags: 'id'
        },
        {
          id: '2',
          userId: 'user',
          msg: '기준 정보 관리',
          location: '01.00000.0',
          Col3: 'root',
          Source: 'Administrator',
          Col4: '2',
          Key: '1',
          Timestamp: '2019-01-30',
          Tags: 'id'
        }
      ],
      lists4: [
        {
          id: '1',
          col1: '200',
          col1SourceTypr1: 'text1',
          col1SourceTypr2: 'text2',
          col2: '201',
          col2Location1: 'text1',
          col2Location2: 'text2',
          col3_1: '201',
          col3_2: '201',
          col3Source1: 'text1',
          col3Source2: 'text2',
          col4_1: '201',
          col4_2: '201',
          col4Key1: 'text1',
          col4Key2: 'text2',
          col4Timestamp1: 'text1',
          col4Timestamp2: 'text2',
          col4Tags1: 'text1',
          col4Tags2: 'text2'
        },
        {
          id: '2',
          col1: '300',
          col1SourceTypr1: 'text1',
          col1SourceTypr2: 'text2',
          col2: '201',
          col2Location1: 'text1',
          col2Location2: 'text2',
          col3_1: '201',
          col3_2: '201',
          col3Source1: 'text1',
          col3Source2: 'text2',
          col4_1: '201',
          col4_2: '201',
          col4Key1: 'text1',
          col4Key2: 'text2',
          col4Timestamp1: 'text1',
          col4Timestamp2: 'text2',
          col4Tags1: 'text1',
          col4Tags2: 'text2'
        }
      ]
    }
  }
}
</script>

<style>
</style>
