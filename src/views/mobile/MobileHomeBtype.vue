<template>
  <div>
    <el-carousel :interval="5000" arrow="always">
      <el-carousel-item v-for="item in this.colazu" :key="item">
        <p><img :src="item"></p>
      </el-carousel-item>
    </el-carousel>
    <el-row>
      <el-col :span="12" v-for="(card, index) in cardContent" :key="'card_'+index" >
        <el-card :body-style="{ padding: '0px' }">
          <img :src="card.img" class="image">
          <div class="py-1 sub_title">
            <span class="text-xs">{{card.title}}</span>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  name: 'MobileHomeBtype',
  data() {
    return {
      colazu: [
        require('@/assets/image/mobile/main_01.jpg'),
        require('@/assets/image/mobile/main_02.jpg'),
        require('@/assets/image/mobile/main_03.jpg'),
        require('@/assets/image/mobile/main_04.jpg')
      ],
      cardContent: [
        { title: '경영지원1', img: require('@/assets/image/mobile/main_01.jpg') },
        { title: '경영지원2', img: require('@/assets/image/mobile/main_02.jpg') },
        { title: '경영지원3', img: require('@/assets/image/mobile/main_03.jpg') },
        { title: '경영지원4', img: require('@/assets/image/mobile/main_04.jpg') }
      ]
    }
  }
}
</script>

<style scoped>

</style>
