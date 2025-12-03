<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="领导门户"
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <date-range-picker-component
            ref="date_range_picker_1"
            id="date_range_picker_1"
            class="date_range_picker_1"
            :isFormOrSearch="false"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
          />
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            placeholder="请选择单位"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Refresh"
            buttonText="刷新数据"
          />
        </flex-component>
      </flex-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="资产总数"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              text="15,286"
            />
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="环比 +5.2%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="资产总价值（万元）"
            />
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="28,563"
            />
            <text-component
              id="text_7"
              ref="text_7"
              class="text_7"
              text="环比 +3.8%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="预算执行率"
            />
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="78.5%"
            />
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="同比 +2.3%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_7" ref="flex_7" class="flex_7">
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="资产利用率"
            />
            <text-component
              id="text_12"
              ref="text_12"
              class="text_12"
              text="92.3%"
            />
            <text-component
              id="text_13"
              ref="text_13"
              class="text_13"
              text="同比 -1.2%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <image-component
            id="image_5"
            ref="image_5"
            class="image_5"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="年度新增资产"
            />
            <text-component
              id="text_15"
              ref="text_15"
              class="text_15"
              text="1,856"
            />
            <text-component
              id="text_16"
              ref="text_16"
              class="text_16"
              text="环比 +12.5%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_9" ref="flex_9" class="flex_9">
          <image-component
            id="image_6"
            ref="image_6"
            class="image_6"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_7" ref="normal_7" class="normal_7">
            <text-component
              id="text_17"
              ref="text_17"
              class="text_17"
              text="闲置资产"
            />
            <text-component
              id="text_18"
              ref="text_18"
              class="text_18"
              text="528"
            />
            <text-component
              id="text_19"
              ref="text_19"
              class="text_19"
              text="环比 +8.3%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_10" ref="flex_10" class="flex_10">
          <image-component
            id="image_7"
            ref="image_7"
            class="image_7"
            fit=""
            src="8293837581582374.png"
          />
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <text-component
              id="text_20"
              ref="text_20"
              class="text_20"
              text="待处置资产"
            />
            <text-component
              id="text_21"
              ref="text_21"
              class="text_21"
              text="156"
            />
            <text-component
              id="text_22"
              ref="text_22"
              class="text_22"
              text="环比 +2.6%"
            />
          </normal-component>
        </flex-component>
        <flex-component id="flex_11" ref="flex_11" class="flex_11">
          <image-component
            id="image_8"
            ref="image_8"
            class="image_8"
            fit=""
            src="8293837839532070.png"
          />
          <normal-component id="normal_9" ref="normal_9" class="normal_9">
            <text-component
              id="text_23"
              ref="text_23"
              class="text_23"
              text="预警资产"
            />
            <text-component
              id="text_24"
              ref="text_24"
              class="text_24"
              text="89"
            />
            <text-component
              id="text_25"
              ref="text_25"
              class="text_25"
              text="环比 +15.6%"
            />
          </normal-component>
        </flex-component>
      </flex-component>
      <flex-component id="flex_12" ref="flex_12" class="flex_12">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="资产增长趋势"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_10" ref="normal_10" class="normal_10">
            <custom-1 class="custom_1" />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="按月"
            />
            <button-component
              plain
              type="default"
              icon=""
              compSize="default"
              buttonText="按季度"
            />
          </template>
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="资产类别分布"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_11" ref="normal_11" class="normal_11">
            <custom-2 class="custom_2" />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="数量"
            />
            <button-component
              plain
              type="default"
              icon=""
              compSize="default"
              buttonText="价值"
            />
          </template>
        </card-component>
      </flex-component>
      <normal-component id="normal_12" ref="normal_12" class="normal_12">
        <card-component
          id="card_3"
          class="card_3"
          shadow="always"
          title="各单位资产对比分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_13" ref="normal_13" class="normal_13">
            <custom-3 class="custom_3" />
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="资产数量"
            />
            <button-component
              plain
              type="default"
              icon=""
              compSize="default"
              buttonText="资产价值"
            />
            <button-component
              plain
              type="default"
              icon=""
              compSize="default"
              buttonText="利用率"
            />
          </template>
        </card-component>
      </normal-component>
      <flex-component id="flex_13" ref="flex_13" class="flex_13">
        <card-component
          id="card_4"
          class="card_4"
          shadow="always"
          title="预算执行进度"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_14" ref="normal_14" class="normal_14">
            <normal-component id="normal_15" ref="normal_15" class="normal_15">
              <flex-component id="flex_14" ref="flex_14" class="flex_14">
                <text-component
                  id="text_26"
                  ref="text_26"
                  class="text_26"
                  text="年度预算总额"
                />
                <text-component
                  id="text_27"
                  ref="text_27"
                  class="text_27"
                  text="12,500万元"
                />
              </flex-component>
              <flex-component id="flex_15" ref="flex_15" class="flex_15">
                <text-component
                  id="text_28"
                  ref="text_28"
                  class="text_28"
                  text="已执行金额"
                />
                <text-component
                  id="text_29"
                  ref="text_29"
                  class="text_29"
                  text="9,812万元"
                />
              </flex-component>
              <flex-component id="flex_16" ref="flex_16" class="flex_16">
                <text-component
                  id="text_30"
                  ref="text_30"
                  class="text_30"
                  text="执行进度"
                />
                <text-component
                  id="text_31"
                  ref="text_31"
                  class="text_31"
                  text="78.5%"
                />
              </flex-component>
              <flex-component id="flex_17" ref="flex_17" class="flex_17">
                <text-component
                  id="text_32"
                  ref="text_32"
                  class="text_32"
                  text="预算余额"
                />
                <text-component
                  id="text_33"
                  ref="text_33"
                  class="text_33"
                  text="2,688万元"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_16" ref="normal_16" class="normal_16">
              <flex-component id="flex_18" ref="flex_18" class="flex_18">
                <text-component
                  id="text_34"
                  ref="text_34"
                  class="text_34"
                  text="时间进度"
                />
                <text-component
                  id="text_35"
                  ref="text_35"
                  class="text_35"
                  text="75.0%"
                />
              </flex-component>
              <flex-component id="flex_19" ref="flex_19" class="flex_19">
                <text-component
                  id="text_36"
                  ref="text_36"
                  class="text_36"
                  text="执行偏差"
                />
                <text-component
                  id="text_37"
                  ref="text_37"
                  class="text_37"
                  text="+3.5%"
                />
              </flex-component>
            </normal-component>
          </normal-component>
        </card-component>
        <card-component
          id="card_5"
          class="card_5"
          shadow="always"
          title="预算对比分析"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_17" ref="normal_17" class="normal_17">
            <custom-4 class="custom_4" />
          </normal-component>
        </card-component>
        <card-component
          id="card_6"
          class="card_6"
          shadow="always"
          title="各单位预算执行率"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_18" ref="normal_18" class="normal_18">
            <custom-5 class="custom_5" />
          </normal-component>
        </card-component>
      </flex-component>
      <flex-component id="flex_20" ref="flex_20" class="flex_20">
        <card-component
          id="card_7"
          class="card_7"
          shadow="always"
          title="资产利用率"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_19" ref="normal_19" class="normal_19">
            <custom-6 class="custom_6" />
          </normal-component>
        </card-component>
        <card-component
          id="card_8"
          class="card_8"
          shadow="always"
          title="闲置率趋势"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_20" ref="normal_20" class="normal_20">
            <custom-7 class="custom_7" />
          </normal-component>
        </card-component>
        <card-component
          id="card_9"
          class="card_9"
          shadow="always"
          title="报修率统计"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_21" ref="normal_21" class="normal_21">
            <custom-8 class="custom_8" />
          </normal-component>
        </card-component>
      </flex-component>
      <normal-component id="normal_22" ref="normal_22" class="normal_22">
        <card-component
          id="card_10"
          class="card_10"
          shadow="always"
          title="异常预警信息"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_23" ref="normal_23" class="normal_23">
            <normal-component id="normal_24" ref="normal_24" class="normal_24">
              <flex-component id="flex_21" ref="flex_21" class="flex_21">
                <flex-component id="flex_22" ref="flex_22" class="flex_22">
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="danger"
                    tagText="严重"
                  />
                  <text-component
                    id="text_38"
                    ref="text_38"
                    class="text_38"
                    text="预算超支预警"
                  />
                </flex-component>
                <text-component
                  id="text_39"
                  ref="text_39"
                  class="text_39"
                  text="2024-01-15 14:23"
                />
              </flex-component>
              <text-component
                id="text_40"
                ref="text_40"
                class="text_40"
                text="华东分公司办公设备采购项目预算超支12.5%，已执行金额582万元，预算额度518万元，需立即调整采购计划。"
              />
            </normal-component>
            <normal-component id="normal_25" ref="normal_25" class="normal_25">
              <flex-component id="flex_23" ref="flex_23" class="flex_23">
                <flex-component id="flex_24" ref="flex_24" class="flex_24">
                  <tag-component
                    id="tag_2"
                    ref="tag_2"
                    class="tag_2"
                    type="warning"
                    tagText="中等"
                  />
                  <text-component
                    id="text_41"
                    ref="text_41"
                    class="text_41"
                    text="盘点异常"
                  />
                </flex-component>
                <text-component
                  id="text_42"
                  ref="text_42"
                  class="text_42"
                  text="2024-01-15 10:05"
                />
              </flex-component>
              <text-component
                id="text_43"
                ref="text_43"
                class="text_43"
                text="华南分公司第四季度资产盘点发现实物与账面不符资产156项，盘盈23项，盘亏8项，待核实处理。"
              />
            </normal-component>
            <normal-component id="normal_26" ref="normal_26" class="normal_26">
              <flex-component id="flex_25" ref="flex_25" class="flex_25">
                <flex-component id="flex_26" ref="flex_26" class="flex_26">
                  <tag-component
                    id="tag_3"
                    ref="tag_3"
                    class="tag_3"
                    tagText="一般"
                  />
                  <text-component
                    id="text_44"
                    ref="text_44"
                    class="text_44"
                    text="长期闲置资产"
                  />
                </flex-component>
                <text-component
                  id="text_45"
                  ref="text_45"
                  class="text_45"
                  text="2024-01-14 16:42"
                />
              </flex-component>
              <text-component
                id="text_46"
                ref="text_46"
                class="text_46"
                text="检测到89项资产闲置超过6个月，涉及金额236万元，建议启动资产调拨或处置程序以提高资产利用率。"
              />
            </normal-component>
            <normal-component id="normal_27" ref="normal_27" class="normal_27">
              <flex-component id="flex_27" ref="flex_27" class="flex_27">
                <flex-component id="flex_28" ref="flex_28" class="flex_28">
                  <tag-component
                    id="tag_4"
                    ref="tag_4"
                    class="tag_4"
                    type="success"
                    tagText="提示"
                  />
                  <text-component
                    id="text_47"
                    ref="text_47"
                    class="text_47"
                    text="资产年检提醒"
                  />
                </flex-component>
                <text-component
                  id="text_48"
                  ref="text_48"
                  class="text_48"
                  text="2024-01-14 09:30"
                />
              </flex-component>
              <text-component
                id="text_49"
                ref="text_49"
                class="text_49"
                text="本月有326项特种设备和精密仪器需进行年度检测，请相关单位提前安排检测计划，确保按时完成。"
              />
            </normal-component>
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="danger"
              icon=""
              compSize="default"
              buttonText="查看全部预警"
            />
          </template>
        </card-component>
      </normal-component>
      <card-component
        id="card_11"
        class="card_11"
        shadow="always"
        title="决策报表中心"
        headerColor="#000"
        :headerShow="true"
      >
        <flex-component id="flex_29" ref="flex_29" class="flex_29">
          <normal-component id="normal_28" ref="normal_28" class="normal_28">
            <image-component
              id="image_9"
              ref="image_9"
              class="image_9"
              fit=""
              src="8293837581582374.png"
            />
            <text-component
              id="text_50"
              ref="text_50"
              class="text_50"
              text="资产配置报表"
            />
            <text-component
              id="text_51"
              ref="text_51"
              class="text_51"
              text="查看集团及各单位资产配置情况，分析资产结构合理性"
            />
          </normal-component>
          <normal-component id="normal_29" ref="normal_29" class="normal_29">
            <image-component
              id="image_10"
              ref="image_10"
              class="image_10"
              fit=""
              src="8293837839532070.png"
            />
            <text-component
              id="text_52"
              ref="text_52"
              class="text_52"
              text="资产效益分析报表"
            />
            <text-component
              id="text_53"
              ref="text_53"
              class="text_53"
              text="评估资产使用效益，包括利用率、闲置率等关键指标"
            />
          </normal-component>
          <normal-component id="normal_30" ref="normal_30" class="normal_30">
            <image-component
              id="image_11"
              ref="image_11"
              class="image_11"
              fit=""
              src="8293837581582374.png"
            />
            <text-component
              id="text_54"
              ref="text_54"
              class="text_54"
              text="预算执行分析报表"
            />
            <text-component
              id="text_55"
              ref="text_55"
              class="text_55"
              text="对比预算编制与执行情况，分析预算偏差原因"
            />
          </normal-component>
          <normal-component id="normal_31" ref="normal_31" class="normal_31">
            <image-component
              id="image_12"
              ref="image_12"
              class="image_12"
              fit=""
              src="8293837839532070.png"
            />
            <text-component
              id="text_56"
              ref="text_56"
              class="text_56"
              text="资产变动报表"
            />
            <text-component
              id="text_57"
              ref="text_57"
              class="text_57"
              text="统计资产新增、处置、调拨等变动情况"
            />
          </normal-component>
          <normal-component id="normal_32" ref="normal_32" class="normal_32">
            <image-component
              id="image_13"
              ref="image_13"
              class="image_13"
              fit=""
              src="8293837581582374.png"
            />
            <text-component
              id="text_58"
              ref="text_58"
              class="text_58"
              text="资产盘点报表"
            />
            <text-component
              id="text_59"
              ref="text_59"
              class="text_59"
              text="查看资产盘点结果，包括盘盈盘亏明细"
            />
          </normal-component>
          <normal-component id="normal_33" ref="normal_33" class="normal_33">
            <image-component
              id="image_14"
              ref="image_14"
              class="image_14"
              fit=""
              src="8293837839532070.png"
            />
            <text-component
              id="text_60"
              ref="text_60"
              class="text_60"
              text="异常资产报表"
            />
            <text-component
              id="text_61"
              ref="text_61"
              class="text_61"
              text="汇总各类异常资产情况，支持预警管理"
            />
          </normal-component>
          <normal-component id="normal_34" ref="normal_34" class="normal_34">
            <image-component
              id="image_15"
              ref="image_15"
              class="image_15"
              fit=""
              src="8293837581582374.png"
            />
            <text-component
              id="text_62"
              ref="text_62"
              class="text_62"
              text="管理驾驶舱报表"
            />
            <text-component
              id="text_63"
              ref="text_63"
              class="text_63"
              text="综合展示资产管理关键指标，支持决策分析"
            />
          </normal-component>
        </flex-component>
      </card-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./leaderPortal";
import mixinConfig from "./leaderPortalConfig";
import Custom8 from "./customChartComponent/Custom8.vue";
import Custom7 from "./customChartComponent/Custom7.vue";
import Custom6 from "./customChartComponent/Custom6.vue";
import Custom5 from "./customChartComponent/Custom5.vue";
import Custom4 from "./customChartComponent/Custom4.vue";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "leaderPortal",
  components: {
    Custom8,
    Custom7,
    Custom6,
    Custom5,
    Custom4,
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_1: "",
        date_range_picker_1: "",
      },
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {},
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_1 {
      margin: 0px 0px 20px 0px;
      align-items: center;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .text_1 {
        font-size: 18px;
        box-sizing: border-box;
        color: #303133;
        font-weight: bold;
        display: flex;
      }
      .flex_2 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        :deep(.date_range_picker_1) {
          width: 280px;
          box-sizing: border-box;
        }
        .select_1 {
          width: 200px;
          margin: 0px 0px 0px 10px;
          box-sizing: border-box;
          margin-left: 10px;
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
    }
    .flex_3 {
      margin: 0px 0px 20px 0px;
      flex-wrap: wrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .flex_4 {
        padding: 20px;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .image_1 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_2 {
          flex: 1;
          box-sizing: border-box;
          .text_2 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_3 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_4 {
            font-size: 12px;
            box-sizing: border-box;
            color: #67c23a;
            display: flex;
          }
        }
      }
      .flex_5 {
        padding: 20px;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .image_2 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_3 {
          flex: 1;
          box-sizing: border-box;
          .text_5 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_6 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_7 {
            font-size: 12px;
            box-sizing: border-box;
            color: #67c23a;
            display: flex;
          }
        }
      }
      .flex_6 {
        padding: 20px;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .image_3 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_4 {
          flex: 1;
          box-sizing: border-box;
          .text_8 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_9 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_10 {
            font-size: 12px;
            box-sizing: border-box;
            color: #67c23a;
            display: flex;
          }
        }
      }
      .flex_7 {
        padding: 20px;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .image_4 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_5 {
          flex: 1;
          box-sizing: border-box;
          .text_11 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_12 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_13 {
            font-size: 12px;
            box-sizing: border-box;
            color: #f56c6c;
            display: flex;
          }
        }
      }
      .flex_8 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        justify-content: flex-start;
        .image_5 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_6 {
          flex: 1;
          box-sizing: border-box;
          .text_14 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_15 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_16 {
            font-size: 12px;
            box-sizing: border-box;
            color: #67c23a;
            display: flex;
          }
        }
      }
      .flex_9 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        justify-content: flex-start;
        .image_6 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_7 {
          flex: 1;
          box-sizing: border-box;
          .text_17 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_18 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_19 {
            font-size: 12px;
            box-sizing: border-box;
            color: #f56c6c;
            display: flex;
          }
        }
      }
      .flex_10 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        justify-content: flex-start;
        .image_7 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_8 {
          flex: 1;
          box-sizing: border-box;
          .text_20 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_21 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_22 {
            font-size: 12px;
            box-sizing: border-box;
            color: #e6a23c;
            display: flex;
          }
        }
      }
      .flex_11 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        width: calc(25% - 15px);
        box-sizing: border-box;
        justify-content: flex-start;
        .image_8 {
          margin-right: 15px;
          width: 50px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 50px;
        }
        .normal_9 {
          flex: 1;
          box-sizing: border-box;
          .text_23 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_24 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 24px;
            margin-bottom: 5px;
            font-weight: bold;
          }
          .text_25 {
            font-size: 12px;
            box-sizing: border-box;
            color: #f56c6c;
            display: flex;
          }
        }
      }
    }
    .flex_12 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .card_1 {
        width: calc(50% - 10px);
        box-sizing: border-box;
        border-radius: 8px;
        height: 400px;
        .normal_10 {
          box-sizing: border-box;
          height: 100%;
          .custom_1 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_2 {
        width: calc(50% - 10px);
        box-sizing: border-box;
        border-radius: 8px;
        height: 400px;
        .normal_11 {
          box-sizing: border-box;
          height: 100%;
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .normal_12 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .card_3 {
        width: 100%;
        box-sizing: border-box;
        border-radius: 8px;
        height: 400px;
        .normal_13 {
          box-sizing: border-box;
          height: 100%;
          .custom_3 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .flex_13 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .card_4 {
        width: calc(33.33% - 14px);
        box-sizing: border-box;
        border-radius: 8px;
        .normal_14 {
          padding: 20px 0;
          box-sizing: border-box;
          .normal_15 {
            margin: 0px 0px 25px 0px;
            box-sizing: border-box;
            margin-bottom: 25px;
            .flex_14 {
              margin: 0px 0px 10px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_26 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_27 {
                font-size: 14px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
            .flex_15 {
              margin: 0px 0px 10px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_28 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_29 {
                font-size: 14px;
                box-sizing: border-box;
                color: #409eff;
                font-weight: bold;
                display: flex;
              }
            }
            .flex_16 {
              margin: 0px 0px 10px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_30 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_31 {
                font-size: 14px;
                box-sizing: border-box;
                color: #67c23a;
                font-weight: bold;
                display: flex;
              }
            }
            .flex_17 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_32 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
              .text_33 {
                font-size: 14px;
                box-sizing: border-box;
                color: #e6a23c;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .normal_16 {
            padding: 15px;
            box-sizing: border-box;
            border-radius: 6px;
            background: #f5f7fa;
            .flex_18 {
              margin: 0px 0px 8px 0px;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .text_34 {
                font-size: 13px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_35 {
                font-size: 13px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_19 {
              box-sizing: border-box;
              flex-wrap: nowrap;
              justify-content: space-between;
              display: flex;
              .text_36 {
                font-size: 13px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_37 {
                font-size: 13px;
                box-sizing: border-box;
                color: #67c23a;
                display: flex;
              }
            }
          }
        }
      }
      .card_5 {
        width: calc(33.33% - 14px);
        box-sizing: border-box;
        border-radius: 8px;
        height: 400px;
        .normal_17 {
          box-sizing: border-box;
          height: 100%;
          .custom_4 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_6 {
        width: calc(33.33% - 14px);
        box-sizing: border-box;
        border-radius: 8px;
        height: 400px;
        .normal_18 {
          box-sizing: border-box;
          height: 100%;
          .custom_5 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .flex_20 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: space-between;
      .card_7 {
        width: calc(33.33% - 14px);
        box-sizing: border-box;
        border-radius: 8px;
        height: 350px;
        .normal_19 {
          box-sizing: border-box;
          height: 100%;
          .custom_6 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_8 {
        width: calc(33.33% - 14px);
        box-sizing: border-box;
        border-radius: 8px;
        height: 350px;
        .normal_20 {
          box-sizing: border-box;
          height: 100%;
          .custom_7 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_9 {
        width: calc(33.33% - 14px);
        box-sizing: border-box;
        border-radius: 8px;
        height: 350px;
        .normal_21 {
          box-sizing: border-box;
          height: 100%;
          .custom_8 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
    }
    .normal_22 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .card_10 {
        width: 100%;
        box-sizing: border-box;
        border-radius: 8px;
        .normal_23 {
          box-sizing: border-box;
          .normal_24 {
            border-left: 4px solid #f56c6c;
            padding: 15px 20px;
            margin: 0px 0px 15px 0px;
            border-radius: 4px;
            background: #fef0f0;
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_21 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .flex_22 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .tag_1 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_38 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
              }
              .text_39 {
                font-size: 13px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .text_40 {
              font-size: 14px;
              line-height: 1.6;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .normal_25 {
            border-left: 4px solid #e6a23c;
            padding: 15px 20px;
            margin: 0px 0px 15px 0px;
            border-radius: 4px;
            background: #fdf6ec;
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_23 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .flex_24 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .tag_2 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_41 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
              }
              .text_42 {
                font-size: 13px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .text_43 {
              font-size: 14px;
              line-height: 1.6;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .normal_26 {
            border-left: 4px solid #409eff;
            padding: 15px 20px;
            margin: 0px 0px 15px 0px;
            border-radius: 4px;
            background: #ecf5ff;
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_25 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .flex_26 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .tag_3 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_44 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
              }
              .text_45 {
                font-size: 13px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .text_46 {
              font-size: 14px;
              line-height: 1.6;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .normal_27 {
            border-left: 4px solid #67c23a;
            padding: 15px 20px;
            box-sizing: border-box;
            border-radius: 4px;
            background: #f0f9ff;
            .flex_27 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: space-between;
              .flex_28 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .tag_4 {
                  margin-right: 10px;
                  margin: 0px 10px 0px 0px;
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_47 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
              }
              .text_48 {
                font-size: 13px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .text_49 {
              font-size: 14px;
              line-height: 1.6;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
        }
      }
    }
    .card_11 {
      width: 100%;
      box-sizing: border-box;
      border-radius: 8px;
      .flex_29 {
        box-sizing: border-box;
        flex-wrap: wrap;
        justify-content: flex-start;
        display: flex;
        gap: 20px;
        .normal_28 {
          border: 1px solid #e4e7ed;
          cursor: pointer;
          padding: 20px;
          border-radius: 8px;
          width: calc(25% - 15px);
          box-sizing: border-box;
          transition: all 0.3s;
          .image_9 {
            width: 50px;
            margin: 0px 0px 15px 0px;
            box-sizing: border-box;
            margin-bottom: 15px;
            height: 50px;
          }
          .text_50 {
            margin: 0px 0px 10px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .text_51 {
            font-size: 13px;
            line-height: 1.6;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
        .normal_29 {
          border: 1px solid #e4e7ed;
          cursor: pointer;
          padding: 20px;
          border-radius: 8px;
          width: calc(25% - 15px);
          box-sizing: border-box;
          transition: all 0.3s;
          .image_10 {
            width: 50px;
            margin: 0px 0px 15px 0px;
            box-sizing: border-box;
            margin-bottom: 15px;
            height: 50px;
          }
          .text_52 {
            margin: 0px 0px 10px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .text_53 {
            font-size: 13px;
            line-height: 1.6;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
        .normal_30 {
          border: 1px solid #e4e7ed;
          cursor: pointer;
          padding: 20px;
          border-radius: 8px;
          width: calc(25% - 15px);
          box-sizing: border-box;
          transition: all 0.3s;
          .image_11 {
            width: 50px;
            margin: 0px 0px 15px 0px;
            box-sizing: border-box;
            margin-bottom: 15px;
            height: 50px;
          }
          .text_54 {
            margin: 0px 0px 10px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .text_55 {
            font-size: 13px;
            line-height: 1.6;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
        .normal_31 {
          border: 1px solid #e4e7ed;
          cursor: pointer;
          padding: 20px;
          border-radius: 8px;
          width: calc(25% - 15px);
          box-sizing: border-box;
          transition: all 0.3s;
          .image_12 {
            width: 50px;
            margin: 0px 0px 15px 0px;
            box-sizing: border-box;
            margin-bottom: 15px;
            height: 50px;
          }
          .text_56 {
            margin: 0px 0px 10px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .text_57 {
            font-size: 13px;
            line-height: 1.6;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
        .normal_32 {
          border: 1px solid #e4e7ed;
          cursor: pointer;
          padding: 20px;
          border-radius: 8px;
          width: calc(25% - 15px);
          box-sizing: border-box;
          transition: all 0.3s;
          .image_13 {
            width: 50px;
            margin: 0px 0px 15px 0px;
            box-sizing: border-box;
            margin-bottom: 15px;
            height: 50px;
          }
          .text_58 {
            margin: 0px 0px 10px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .text_59 {
            font-size: 13px;
            line-height: 1.6;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
        .normal_33 {
          border: 1px solid #e4e7ed;
          cursor: pointer;
          padding: 20px;
          border-radius: 8px;
          width: calc(25% - 15px);
          box-sizing: border-box;
          transition: all 0.3s;
          .image_14 {
            width: 50px;
            margin: 0px 0px 15px 0px;
            box-sizing: border-box;
            margin-bottom: 15px;
            height: 50px;
          }
          .text_60 {
            margin: 0px 0px 10px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .text_61 {
            font-size: 13px;
            line-height: 1.6;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
        .normal_34 {
          border: 1px solid #e4e7ed;
          cursor: pointer;
          padding: 20px;
          border-radius: 8px;
          width: calc(25% - 15px);
          box-sizing: border-box;
          transition: all 0.3s;
          .image_15 {
            width: 50px;
            margin: 0px 0px 15px 0px;
            box-sizing: border-box;
            margin-bottom: 15px;
            height: 50px;
          }
          .text_62 {
            margin: 0px 0px 10px 0px;
            color: #303133;
            display: block;
            box-sizing: border-box;
            font-size: 16px;
            margin-bottom: 10px;
            font-weight: bold;
          }
          .text_63 {
            font-size: 13px;
            line-height: 1.6;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
      }
    }
  }
}
</style>
