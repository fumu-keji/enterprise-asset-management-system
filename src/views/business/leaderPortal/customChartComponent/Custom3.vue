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
      axisPointer: {
        type: "shadow",
      },
    },
    legend: {
      data: ["华北分公司", "华东分公司", "华南分公司", "西南分公司"],
    },
    xAxis: {
      type: "category",
      data: ["资产数量", "资产价值", "新增资产", "闲置资产", "利用率"],
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "华北分公司",
        type: "bar",
        data: [3856, 6825, 456, 128, 91.5],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#409eff",
            },
            {
              offset: 1,
              color: "#a0cfff",
            },
          ]),
        },
      },
      {
        name: "华东分公司",
        type: "bar",
        data: [4256, 7856, 586, 156, 89.8],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#67c23a",
            },
            {
              offset: 1,
              color: "#b3e19d",
            },
          ]),
        },
      },
      {
        name: "华南分公司",
        type: "bar",
        data: [3625, 6256, 425, 142, 90.2],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#e6a23c",
            },
            {
              offset: 1,
              color: "#f3d19e",
            },
          ]),
        },
      },
      {
        name: "西南分公司",
        type: "bar",
        data: [3549, 5626, 389, 102, 93.6],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#f56c6c",
            },
            {
              offset: 1,
              color: "#fab6b6",
            },
          ]),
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
