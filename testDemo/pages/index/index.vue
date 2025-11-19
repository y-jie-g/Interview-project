<template>
  <div class="content">
    <div id="myChart" class="chart" style="width: 100%; height: 400px;"></div>
  </div>
</template>

<script>
  // 直接完整引入，手机端更兼容
  import * as echarts from 'echarts';
export default {
  data() {
    return {
      chart: null,
      chartData: {
        time: [],
        value: []
      }
    };
  },
  // 浏览器环境使用mounted生命周期
  mounted() {
    // 浏览器环境下直接初始化
    this.initChart();
    // 获取数据
    this.fetchData();
  },
  // Vue标准生命周期钩子
  beforeUnmount() {
    this.disposeChart();
  },
  methods: {
    // 统一的图表销毁方法
    disposeChart() {
      if (this.chart) {
        this.chart.dispose();
        this.chart = null;
      }
    },
    // 获取数据
    fetchData() {
      try {
        // 使用相对路径API地址（通过Nginx自动转发到后端）
        const apiUrl = '/api/data';
        console.log('正在请求API:', apiUrl);
        
        // 判断是否在uni-app环境中
        if (typeof uni !== 'undefined') {
          // uni-app环境
          uni.request({
            url: apiUrl,
            method: 'GET',
            header: { 'Content-Type': 'application/json' },
            success: (res) => {
              console.log('API响应:', res);
              if (res.data && res.data.time && res.data.value) {
                this.chartData = res.data;
                setTimeout(() => this.updateChart(), 100);
              }
            },
            fail: (err) => {
              console.error('无法连接到后端:', err);
              if (uni.showToast) uni.showToast({ title: '数据加载失败', icon: 'none' });
            }
          });
        } else {
          // 浏览器环境
          fetch(apiUrl, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
          })
          .then(response => response.json())
          .then(data => {
            console.log('API响应:', data);
            if (data && data.time && data.value) {
              this.chartData = data;
              setTimeout(() => this.updateChart(), 100);
            }
          })
          .catch(err => {
            console.error('无法连接到后端:', err);
            alert('数据加载失败');
          });
        }
      } catch (error) {
        console.error('数据获取错误:', error);
      }
    },
    // 更新图表数据
    updateChart() {
      if (this.chart) {
        this.chart.setOption({
          xAxis: {
            data: this.chartData.time
          },
          series: [{
            data: this.chartData.value
          }]
        });
      }
    },
    // 初始化图表
    initChart() {
      // 新增$nextTick：等待页面DOM渲染完成后再初始化ECharts
      this.$nextTick(() => {
        try {
          const chartDom = document.getElementById('myChart');
          if (!chartDom) {
            if (typeof uni !== 'undefined' && uni.showToast) {
              uni.showToast({ title: '图表容器未找到', icon: 'none' });
            } else {
              alert('图表容器未找到');
            }
            return;
          }
          
          // 计算图表宽度
          let chartWidth;
          if (typeof uni !== 'undefined' && uni.getSystemInfoSync) {
            // uni-app环境
            chartWidth = uni.getSystemInfoSync().windowWidth - 40;
          } else {
            // 浏览器环境
            chartWidth = window.innerWidth - 40;
          }
          
          this.chart = echarts.init(chartDom, null, {
            width: chartWidth,
            height: 400
          });
          this.setChartOption();
        } catch (error) {
          console.error('ECharts初始化错误:', error);
          if (typeof uni !== 'undefined' && uni.showToast) {
            uni.showToast({ title: '图表初始化失败', icon: 'none' });
          } else {
            alert('图表初始化失败');
          }
        }
      });
    },
    // 设置图表配置
    setChartOption() {
      const option = {
        backgroundColor: '#ffffff',
        title: {
          text: '数据曲线图',
          left: 'center'
        },
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: this.chartData.time || []
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          name: '数据', // 新增这行
          type: 'line',
          data: this.chartData.value || [],
          lineStyle: {
            color: '#5470c6'
          }
        }]
      };
      this.chart.setOption(option);
    }
  }
};
</script>

<style>
.content {
  padding: 20px;
  background-color: #ffffff;
  box-sizing: border-box;
}

.chart {
  width: 100%;
  height: 400px;
  background-color: #f8f8f8;
  border-radius: 8px;
  box-sizing: border-box;
}
</style>
