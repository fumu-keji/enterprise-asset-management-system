<template>
  <echart-render
    ref="renderRef"
    :options="renderOptions"
    :chartModel="renderModel"
  />
</template>
<script setup>
import { ref, useAttrs, onMounted } from "vue";
import * as echarts from "echarts/core";
const attrs = useAttrs();
let renderRef = ref(null);
let renderOptions = ref(null);
let renderModel = ref("");
onMounted(() => {
  initChart();
});
function initChart() {
  let optionRow = {
    tooltip: {
      trigger: "axis",
    },
    xAxis: {
      type: "category",
      data: [
        "华北分公司",
        "华东分公司",
        "华南分公司",
        "西南分公司",
        "东北分公司",
        "西北分公司",
      ],
    },
    yAxis: {
      type: "value",
      name: "执行率（%）",
      max: 100,
    },
    series: [
      {
        type: "bar",
        data: [82.5, 78.5, 85.2, 76.8, 81.3, 79.6],
        itemStyle: {
          color: (params) => {
            const colorList = [
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#409eff",
                },
                {
                  offset: 1,
                  color: "#a0cfff",
                },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#67c23a",
                },
                {
                  offset: 1,
                  color: "#b3e19d",
                },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#e6a23c",
                },
                {
                  offset: 1,
                  color: "#f3d19e",
                },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#f56c6c",
                },
                {
                  offset: 1,
                  color: "#fab6b6",
                },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#909399",
                },
                {
                  offset: 1,
                  color: "#c8c9cc",
                },
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "#606266",
                },
                {
                  offset: 1,
                  color: "#a8abb2",
                },
              ]),
            ];
            return colorList[params.dataIndex];
          },
        },
        label: {
          show: true,
          position: "top",
          formatter: "{c}%",
        },
      },
    ],
  };
  if (optionRow) {
    renderOptions.value = optionRow;
    renderModel.value = attrs.darkModel ? "dark" : "light";
    renderRef.value.initRenderChart();
  }
}
defineExpose({
  initChart,
});
</script>
