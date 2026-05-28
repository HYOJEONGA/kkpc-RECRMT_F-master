<template>
  <div>
    <div class="w-full">
      <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8">
        <div class="w-full text-left">
          <p>해당 화면은 프레임워크에서 API mock 만들기 위해 fake 값을 생성하기 위해 사용됩니다.</p>
          <a href="https://github.com/marak/Faker.js/" target="_blank">Fake.js 보기</a>
        </div>
        <div class="frame_box pb-4">
          <label class="frame_title text-left w-full inline-block pr-3">
            <span class="title_icon">조정 값</span>
          </label>
        </div>
        <div class="editor_container">
          <json-editor ref="jsonEditor" :change="changeInputData" :editorModel="inputData"/>
        </div>
        <div class="w-full text-right">
          <button type="button" class="my-2 btn_con_clr2" @click="makeFakeData"><i class="el-icon-check mr-1 text-sm"></i>적용</button>
        </div>
      </div>
      <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8">
        <p class="frame_box pb-4">
          <label class="frame_title text-left w-full inline-block pr-3">
            <span class="title_icon">생성 값</span>
          </label>
        </p>
        <div class="editor_container">
          <json-editor ref="resJsonEditor" :editorModel="resData"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import JsonEditor from '@/components/JsonEditor'
import { Message } from 'element-ui'
import faker from 'faker'

const jsonData = {
  data: {
    name: 'name.lastName',
    email: 'internet.email',
    recentDt: 'date.recent'
  },
  count: 10,
  id: 'seq' // Sequence ID를 자동으로 생성하게 함, 'uuid'일 경우 ID 값을 uuid 값으로 생성함
}

export default {
  name: 'FakeDataGenerator',
  components: { JsonEditor },
  data () {
    return {
      inputData: jsonData,
      editingData: '',
      resData: {}
    }
  },
  methods: {
    changeInputData (cm) {
      this.editingData = cm
    },
    makeFakeData () {
      var makedJsonData
      try {
        makedJsonData = JSON.parse(this.editingData)
      } catch (e) {
        Message({
          message: `JSON 데이터가 형식에 맞지 않습니다. Code: ${e.message}`,
          type: 'error',
          duration: 5 * 1000
        })

        return
      }

      var keys = Object.keys(makedJsonData.data)
      var responseData = []
      for (let i = 0; i < makedJsonData.count; i++) {
        var data = {}
        keys.forEach(el => {
          data[el] = this.getFakeValue(makedJsonData.data[el])
        })

        if (makedJsonData.id) {
          if (makedJsonData.id === 'seq') data.id = i + 1
          else if (makedJsonData.id === 'uuid') data.id = faker.random.uuid()
        }
        responseData.push(data)
      }

      this.resData = responseData
    },
    getFakeValue (target) {
      var targets = target.split('.')
      if (targets.length === 2) {
        return faker[targets[0]][targets[1]]()
      } else {
        return faker[targets[0]]()
      }
    }
  }
}
</script>

<style scoped>
.editor_container{
  position: relative;
  height: 100%;
  text-align: left;
}
</style>
