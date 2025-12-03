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
      data: ["预算金额", "实际执行"],
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "3%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["第一季度", "第二季度", "第三季度", "第四季度"],
    },
    yAxis: {
      type: "value",
      name: "金额(万元)",
    },
    series: [
      {
        name: "预算金额",
        type: "bar",
        data: [200, 200, 200, 200],
        itemStyle: {
          color: "#409eff",
        },
      },
      {
        name: "实际执行",
        type: "bar",
        data: [180, 150, 140, 110],
        itemStyle: {
          color: "#67c23a",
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
