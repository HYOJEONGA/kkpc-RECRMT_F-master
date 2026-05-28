<template>
  <div>
    <h2 class="pb-2">Form</h2>
    <div class="flex flex-wrap">
      <div class="w-full md:w-3/5 lg:w-3/5 xl:w-full h-auto mx-auto xl:m-2">
        <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8">
          <h3 class="text-left">공용</h3>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_box (label과 input의 부모)</span>
            <span class="word_keep">기본 폰트: Malgun Gothic, overflow: hidden</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.w-full</span>
            <span class="word_keep">가로: 100%</span>
          </p>
          <h4 class="text-left mt-2">label, span</h4>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_title</span>
            <span class="word_keep">폰트컬러: #000, 폰트사이즈: 15px, 높이 및 줄높이: 34px</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.title_icon</span>
            <span class="word_keep">position: relative, 좌측패딩: 10px, display: inline-block;</span>
            <span class="font-bold block pb-1">.title_icon::before</span>
            <span class="word_keep">position: absolute, 가로 및 세로: 5px, 배경: #009bdf, top: 가운데 정렬, left:0</span>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8 overflow-hidden">
          <p class="frame_box pb-4">
            <label class="frame_title float-left text-left w-full inline-block pr-3" for="formText">
              <span class="title_icon">ID</span>
            </label>
            <input type="text" name="name" id="formText" size="20" class="frame_txt w-full float-left">
          </p>
          <p class="frame_box pb-4">
            <label class="frame_title float-left text-left w-full inline-block pr-3" for="formPw">
              <span class="title_icon">비밀번호</span>
            </label>
            <input type="password" name="user" id="formPw" size="20" class="frame_txt w-full float-left">
          </p>
          <button type="button" class="abacus_btn sm_btn sm_ver2 float-right mr-0">Sign In</button>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:p-8">
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_txt</span>
            <span class="word_keep">border: 1px 선 #d3dbe3, 높이 및 줄높이: 34px, 좌우패딩: 10px</span>
            <span class="font-bold block pb-1">.frame_txt:focus</span>
            <span class="word_keep">아웃라인없음, border-color: #009bdf</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.w-5/6</span>
            <span class="word_keep">가로값: width: 83.33333%</span>
            <span class="font-bold block pb-1">.xl:w-full (가로값 1200px 이상일때 적용)</span>
            <span class="word_keep">가로: 100%</span>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8">
          <p class="frame_box pb-4">
            <label class="frame_title float-left text-left w-full inline-block pr-3" for="formTextarea">
              <span class="title_icon">비고</span>
            </label>
            <textarea rows="4" cols="30" id="formTextarea" class="frame_txtarea w-full float-left"></textarea>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:p-8">
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_txtarea</span>
            <span class="word_keep">border: 1px 선 #d3dbe3, 좌우패딩: 10px, 상하패딩: 5px</span>
            <span class="font-bold block pb-1">.frame_txtarea:focus</span>
            <span class="word_keep">아웃라인없음, border-color: #009bdf</span>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8">
          <p class="frame_box pb-4">
            <span class="frame_title md:float-left lg:float-left text-left w-full md:w-1/6 lg:w-1/6 xl:w-full inline-block pr-3">
              <span class="title_icon">체크박스</span>
            </span>
            <input type="checkbox" id="formCheck01" name="" value="" class="frame_chk">
            <label for="formCheck01" class="frame_lbl_chk">안녕1</label>
            <input type="checkbox" id="formCheck02" name="" value="" class="frame_chk">
            <label for="formCheck02" class="frame_lbl_chk">안녕2</label>
            <input type="checkbox" id="formCheck03" name="" value="" class="frame_chk">
            <label for="formCheck03" class="frame_lbl_chk">안녕3</label>
          </p>
          <p class="frame_box pb-4">
            <span class="frame_title md:float-left lg:float-left text-left w-full md:w-1/6 lg:w-1/6 xl:w-full inline-block pr-3">
              <span class="title_icon">체크박스</span>
            </span>
            <input type="checkbox" id="formCheck04" name="" value="" class="frame_chk">
            <label for="formCheck04" class="frame_lbl_chk">안녕1</label>
            <input type="checkbox" id="formCheck05" name="" value="" class="frame_chk">
            <label for="formCheck05" class="frame_lbl_chk">안녕2</label>
            <input type="checkbox" id="formCheck06" name="" value="" class="frame_chk">
            <label for="formCheck06" class="frame_lbl_chk">안녕3</label>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:p-8">
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_chk (체크박스)</span>
            <span class="word_keep">border: 1px 선 #d3dbe3, 좌측정렬, 가로 및 세로: 20px, 인라인블럭, 기존체크박스 디자인 없음</span>
            <span class="font-bold block pb-1">.frame_chk:checked::before</span>
            <span class="word_keep">인라인블럭, 가로: 10px, 세로: 7px, border: 2px solid #000(좌측, 하단만 적용), -45도 회전, 마진으로 위치 조정</span>
            <span class="font-bold block pb-1">.frame_chk:focus</span>
            <span class="word_keep">아웃라인없음, border-color: #009bdf</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_lbl_chk</span>
            <span class="word_keep">폰트컬러: #000, 좌측정렬, 우측패딩: 10px, 좌측패딩: 5px, 줄높이: 34px</span>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8">
          <p class="frame_box pb-4">
            <span class="frame_title md:float-left lg:float-left text-left w-full md:w-1/6 lg:w-1/6 xl:w-full inline-block pr-3">
              <span class="title_icon">라디오박스</span>
            </span>
            <input type="radio" id="formRadio01" name="radio" value="" class="frame_rdo ">
            <label for="formRadio01" class="frame_lbl_rdo ">1월</label>
            <input type="radio" id="formRadio02" name="radio" value="" class="frame_rdo ">
            <label for="formRadio02" class="frame_lbl_rdo ">2월</label>
            <input type="radio" id="formRadio03" name="radio" value="" class="frame_rdo ">
            <label for="formRadio03" class="frame_lbl_rdo ">3월</label>
          </p>
          <p class="frame_box pb-4">
            <span class="frame_title md:float-left lg:float-left text-left w-full md:w-1/6 lg:w-1/6 xl:w-full inline-block pr-3">
              <span class="title_icon">라디오박스</span>
            </span>
            <input type="radio" id="formRadio04" name="radio2" value="" class="frame_rdo ">
            <label for="formRadio04" class="frame_lbl_rdo ">1월</label>
            <input type="radio" id="formRadio05" name="radio2" value="" class="frame_rdo ">
            <label for="formRadio05" class="frame_lbl_rdo ">2월</label>
            <input type="radio" id="formRadio06" name="radio2" value="" class="frame_rdo ">
            <label for="formRadio06" class="frame_lbl_rdo ">3월</label>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:p-8">
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_rdo(라디오)</span>
            <span class="word_keep">포지션: relative, border: 1px 선 #d3dbe3, 좌측정렬, 가로 및 세로: 20px, 인라인블럭, 기존라디오 디자인 없음</span>
            <span class="font-bold block pb-1">.frame_rdo:checked::before</span>
            <span class="word_keep">가로 및 세로: 6px, 배경: #000, border-radius: 50%, position: absolute, 마진으로 위치조정</span>
            <span class="font-bold block pb-1">.frame_rdo:focus</span>
            <span class="word_keep">아웃라인없음, border-color: #009bdf</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_lbl_rdo</span>
            <span class="word_keep">폰트컬러: #000, 좌측정렬, 우측패딩: 20px, 좌측패딩: 5px, 줄높이: 34px</span>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:px-32 xl:py-8 overflow-hidden">
          <p class="frame_box pb-4">
            <span class="frame_title float-left text-left pr-3">
              <span class="title_icon">셀렉트박스</span>
            </span>
            <select class="frame_cbo float-left">
              <option value="A" selected>All</option>
              <option value="Y">Y</option>
              <option value="N">N</option>
            </select>
          </p>
          <p class="frame_box pb-4">
            <span class="frame_title text-left w-full inline-block pr-3">
              <span class="title_icon">시작종료일</span>
            </span>
            <el-date-picker
              v-model="value6"
              type="daterange"
              range-separator="-"
              start-placeholder="Start date"
              end-placeholder="End date"
              class="date-picker-box">
            </el-date-picker>
          </p>
          <p class="float-right">
            <button class="abacus_btn sm_btn sm_ver1 mr-2">취소</button>
            <button class="abacus_btn sm_btn sm_ver3">저장</button>
          </p>
        </div>
      </div>

      <div class="w-full md:w-3/5 lg:w-3/5 xl:form-box h-auto mx-auto">
        <div class="border-box p-4 lg:p-8 xl:p-8">
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.frame_cbo (셀렉트 박스)</span>
            <span class="word_keep">border: 1px 선 ##d3dbe3, 높이 및 줄높이: 34px, 최소 최대 가로값: 100px, 기존 디자인없음, 화살표 백그라운드이미지, 이미사이즈: 20px</span>
            <span class="font-bold block pb-1">.frame_cbo::-ms-expand</span>
            <span class="word_keep">익스플로러에서 보이는 기존화살표 display: none</span>
            <span class="font-bold block pb-1">.frame_cbo:focus</span>
            <span class="word_keep">아웃라인없음, border-color: #009bdf</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.el-range-editor.el-input__inner</span>
            <span class="word_keep">가로: 100%, 높이 및 줄높이: 34px, 상하패딩: 3px, 좌우패딩: 5px, 좌측정렬, border-radius: 0, border: 1px 선 #d3dbe3</span>
            <span class="font-bold block pb-1">.el-range-editor.el-input__inner:focus</span>
            <span class="word_keep">아웃라인없음, border-color: #009bdf</span>
          </p>
          <p class="text-left p-2">
            <span class="font-bold block pb-1">.el-range__icon</span>
            <span class="word_keep">줄높이: 22px</span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'formExample',
  data () {
    return {
      pickerOptions2: {
        shortcuts: [{
          text: 'Last week',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: 'Last month',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: 'Last 3 months',
          onClick (picker) {
            const end = new Date()
            const start = new Date()
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
            picker.$emit('pick', [start, end])
          }
        }]
      },
      value6: ''
    }
  }
}
</script>

<style>

</style>
