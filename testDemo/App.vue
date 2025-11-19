<template>
  <div class="app-container">
    <h1>数据可视化图表示例</h1>
    <IndexComponent />
  </div>
</template>

<script>
import IndexComponent from './pages/index/index.vue'

export default {
  name: 'App',
  components: {
    IndexComponent
  },
  data() {
    return {
      // 全局数据
    }
  },
  mounted() {
    // 应用挂载后的初始化工作
    console.log('应用已挂载')
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f5f5f5;
  color: #333;
}

.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  margin-bottom: 30px;
  color: #2c3e50;
  text-align: center;
}
</style>
