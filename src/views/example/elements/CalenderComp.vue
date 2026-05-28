<template>
  <div class="calendar_frame_box main_sec_calendar lg:section_h_305">
    <div class="calendar_area">
      <div class="calendar_head md:calendar_head_md">
        <button
          type="button"
          class="btn_direction btn_prev_year inline-block whitespace-no-wrap bg-no-repeat bg-center"
        >이전 년도</button>
        <button
          type="button"
          class="btn_direction btn_prev_month inline-block whitespace-no-wrap bg-no-repeat bg-center"
        >이전 월</button>
        <h3 class="title inline-block md:title_md">2019 February</h3>
        <button
          type="button"
          class="btn_direction btn_next_month inline-block whitespace-no-wrap bg-no-repeat bg-center"
        >다음 월</button>
        <button
          type="button"
          class="btn_direction btn_next_year inline-block whitespace-no-wrap bg-no-repeat bg-center"
        >다음 년도</button>
      </div>
      <div class="calendar_body md:calendar_body_md">
        <table class="table_calendar w-full md:table_calendar_md">
          <caption class="tts">달력</caption>
          <thead>
            <tr>
              <th scope="col">Sun</th>
              <th scope="col">Mon</th>
              <th scope="col">Tue</th>
              <th scope="col">Wed</th>
              <th scope="col">Thu</th>
              <th scope="col">Fri</th>
              <th scope="col">Sat</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="prev_month">27</td>
              <td class="prev_month">28</td>
              <td class="prev_month">29</td>
              <td class="prev_month">30</td>
              <td class="prev_month">31</td>
              <td>1</td>
              <td>2</td>
            </tr>
            <tr>
              <td>3</td>
              <td>4</td>
              <td>5</td>
              <td>6</td>
              <td>7</td>
              <td>8</td>
              <td>9</td>
            </tr>
            <tr>
              <td>10</td>
              <td>11</td>
              <td>12</td>
              <td>13</td>
              <td>14</td>
              <td class="today">15</td>
              <td>16</td>
            </tr>
            <tr>
              <td>17</td>
              <td>18</td>
              <td>19</td>
              <td>20</td>
              <td>21</td>
              <td>22</td>
              <td>23</td>
            </tr>
            <tr>
              <td>24</td>
              <td>25</td>
              <td>26</td>
              <td>27</td>
              <td>28</td>
              <td class="next_month">1</td>
              <td class="next_month">2</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CalenderComp',
  data() {
    return {
      cChartOptions: {
        chart: {
          type: 'gauge',
          plotBackgroundColor: null,
          plotBackgroundImage: null,
          plotBorderWidth: 0,
          plotShadow: false,
          height: 250
        },
        title: {
          text: '온도'
        },
        pane: {
          startAngle: -150,
          endAngle: 150,
          background: [
            {
              backgroundColor: {
                linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                stops: [[0, '#FFF'], [1, '#333']]
              },
              borderWidth: 0,
              outerRadius: '109%'
            },
            {
              backgroundColor: {
                linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                stops: [[0, '#333'], [1, '#FFF']]
              },
              borderWidth: 1,
              outerRadius: '107%'
            },
            {
              backgroundColor: '#DDD',
              borderWidth: 0,
              outerRadius: '105%',
              innerRadius: '103%'
            }
          ]
        },
        yAxis: {
          min: 0,
          max: 200,
          minorTickInterval: 'auto',
          minorTickWidth: 1,
          minorTickLength: 10,
          minorTickPosition: 'inside',
          minorTickColor: '#666',
          tickPixelInterval: 30,
          tickWidth: 2,
          tickPosition: 'inside',
          tickLength: 10,
          tickColor: '#666',
          labels: {
            step: 2,
            rotation: 'auto'
          },
          title: {
            text: 'km/h'
          },
          plotBands: [
            {
              from: 0,
              to: 120,
              color: '#55BF3B' // green
            },
            {
              from: 120,
              to: 160,
              color: '#DDDF0D' // yellow
            },
            {
              from: 160,
              to: 200,
              color: '#DF5353' // red
            }
          ]
        },
        series: [
          {
            name: 'Speed',
            data: [80],
            tooltip: {
              valueSuffix: ' km/h'
            }
          }
        ]
      }
    }
  }
}
</script>

<style scoped>
</style>
