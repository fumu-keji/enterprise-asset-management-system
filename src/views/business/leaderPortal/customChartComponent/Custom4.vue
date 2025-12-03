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
      data: ["预算金额", "执行金额"],
    },
    xAxis: {
      type: "category",
      data: [
        "办公设备",
        "电子设备",
        "车辆",
        "家具用具",
        "专用设备",
        "通用设备",
      ],
    },
    yAxis: {
      type: "value",
      name: "金额（万元）",
    },
    series: [
      {
        name: "预算金额",
        type: "bar",
        data: [2856, 2125, 1856, 1256, 2125, 1282],
        itemStyle: {
          color: "#409eff",
        },
      },
      {
        name: "执行金额",
        type: "bar",
        data: [2256, 1856, 1625, 1056, 1825, 1194],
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
