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
    legend: {
      data: ["资产数量", "资产价值"],
    },
    xAxis: {
      type: "category",
      data: [
        "1月",
        "2月",
        "3月",
        "4月",
        "5月",
        "6月",
        "7月",
        "8月",
        "9月",
        "10月",
        "11月",
        "12月",
      ],
    },
    yAxis: [
      {
        type: "value",
        name: "数量（件）",
        position: "left",
      },
      {
        type: "value",
        name: "价值（万元）",
        position: "right",
      },
    ],
    series: [
      {
        name: "资产数量",
        type: "line",
        data: [
          12580, 12856, 13125, 13458, 13826, 14125, 14386, 14625, 14856, 15026,
          15156, 15286,
        ],
        smooth: true,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(64, 158, 255, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(64, 158, 255, 0.05)",
            },
          ]),
        },
      },
      {
        name: "资产价值",
        type: "line",
        yAxisIndex: 1,
        data: [
          23856, 24125, 24586, 25023, 25486, 25856, 26258, 26625, 27012, 27486,
          27956, 28563,
        ],
        smooth: true,
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: "rgba(103, 194, 58, 0.3)",
            },
            {
              offset: 1,
              color: "rgba(103, 194, 58, 0.05)",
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
