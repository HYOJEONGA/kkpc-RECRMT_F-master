const path = require('path')

module.exports = {
  publicPath: './',
  lintOnSave: false,
  productionSourceMap: false,
  devServer: {
    index: 'dev.html',
    host: '0.0.0.0',
    proxy: {
      // v2: RECRMT-WEB-V2 (9041) — JWT 무상태 API
      '^/kkpc': {
        target: 'http://localhost:9041',
        changeOrigin: true,
        pathRewrite: {
          '^/kkpc': ''
        }
      }
    }
  },
  pages: {
    index: {
      entry: 'src/main.js',
      template: 'public/index.html',
      filename: 'index.html'
    },
    dev: {
      entry: 'src/main.js',
      template: 'public/dev.html',
      filename: 'dev.html'
    }
  },
  // 웹팩의 설정을 바로 사용하기 위해서는 configureWebpack에서 정의를 한다.
  configureWebpack: {
    resolve: {
      alias: {
        // webpack4 + highlight.js v11 exports → tui-editor require('highlight.js') 해석 실패 방지
        'highlight.js': path.resolve(__dirname, 'node_modules/highlight.js/lib/index.js'),
        // 예전 라이브리러들 중 jquery-ui를 사용하는 것들이 있는데, jquery-ui/ui를 가르키게 만들어야 한다.
        'jquery-ui': path.resolve(__dirname, 'node_modules/jquery-ui/ui'),
        devtool: 'source-map',
        // vue-echart에서 해당 기능을 사용하는데, 기본 제공은 esm 디렉토리 내부, ie11에서 에러가 있음. 이를 우회
        'resize-detector': path.resolve(__dirname, 'node_modules/resize-detector/dist')
      }
    }
  }
}
