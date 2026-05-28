<template>
  <div class="container">
    <input type="file" id="file" ref="file" accept=".xlsx, .xls" v-on:change="handleFileUpload()">
    <el-button type="primary" @click="submitFiles()">{{ $t('common.button.save') }}</el-button>
    <p v-if="isChecked" class="text-left">
      <span>{{ message }}</span>
    </p>
  </div>
</template>

<script>
import axios from 'axios'
import request from '@/utils/request'
export default {
  /*
    Defines the data used by the component
  */
  data() {
    return {
      loading: false,
      file: '',
      message: '',
      isChecked: false
    }
  },

  methods: {
    /*
      Submits all of the files to the server
    */
    submitFiles() {
      /*
        Initialize the form data
      */
      let formData = new FormData()

      /*
        Iteate over any file sent over appending the files
        to the form data.
      */
      formData.append('excelfile', this.file, this.file.name)
      //      const serverUrl = 'http://10.100.16.66/hiway/';
      //      const serverUrl = 'http://localhost:8080/';

      return request({
        url: '/datamerge/excelupload',
        method: 'post',
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' }
      })
        .then(response => {
          this.isChecked = true

          this.message = 'Sucess!!'

          // console.log(response)
        })
        .catch(error => {
          this.isChecked = true
          this.message = 'Failure!! ' + error
          // console.log('FAILURE!!' + error)
        })
      /*
      axios({
          method : 'post',
          url : serverUrl + 'datamerge/excelupload',
          data : formData,
          headers : {'Content-Type': 'multipart/form-data'}

      }).then(response =>{
        this.isChecked = true;

        this.message = 'Sucess!!';

        console.log(response);
      }).catch(error => {
        this.isChecked = true;
        this.message = 'Failure!! ' + error;

        console.log('FAILURE!!' + error);
      });
*/
    },

    /*
      Handles a change on the file upload
    */
    handleFileUpload() {
      this.isChecked = false
      this.file = this.$refs.file.files[0]
      // console.log('>>>> 1st element in files array >>>> ', this.file)
    }
  }
}
</script>
<style scoped>
.excel-upload-input {
  display: none;
  z-index: -9999;
}
.drop {
  border: 2px dashed #bbb;
  width: 600px;
  height: 160px;
  line-height: 160px;
  margin: 0 auto;
  font-size: 24px;
  border-radius: 5px;
  text-align: center;
  color: #bbb;
  position: relative;
}
</style>
