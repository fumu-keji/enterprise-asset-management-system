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
      data: ["资产数量", "资产原值"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: [
        "研发中心",
        "总部",
        "生产部",
        "市场部",
        "财务部",
        "人力资源部",
        "采购部",
        "质检部",
        "销售部",
        "客服部",
      ],
    },
    yAxis: [
      {
        type: "value",
        name: "数量(件)",
        position: "left",
      },
      {
        type: "value",
        name: "原值(万元)",
        position: "right",
      },
    ],
    series: [
      {
        name: "资产数量",
        type: "bar",
        data: [342, 256, 189, 167, 145, 128, 112, 98, 87, 76],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "#83bff6",
            },
            {
              offset: 1,
              color: "#188df0",
            },
          ]),
        },
      },
      {
        name: "资产原值",
        type: "line",
        yAxisIndex: 1,
        data: [
          856.5, 623.8, 445.2, 389.6, 312.4, 267.8, 223.6, 198.4, 167.2, 145.8,
        ],
        itemStyle: {
          color: "#ff7875",
        },
        smooth: true,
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
