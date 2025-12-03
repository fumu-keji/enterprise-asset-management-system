<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="管理员工作台"
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <avatar-component
            id="avatar_1"
            class="avatar_1"
            type="picture"
            fit="cover"
            typeValue="8290554823573539.png"
          />
          <text-component
            id="text_2"
            ref="text_2"
            class="text_2"
            text="管理员"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Plus"
            buttonText="快速入库"
          />
          <button-component
            id="button_2"
            ref="button_2"
            class="button_2"
            type="success"
            icon="DocumentCopy"
            buttonText="发起盘点"
          />
          <button-component
            id="button_3"
            ref="button_3"
            class="button_3"
            type="warning"
            icon="Connection"
            buttonText="资产调拨"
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
              id="text_3"
              ref="text_3"
              class="text_3"
              text="总资产数"
            />
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="3586"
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
              text="使用中"
            />
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="2854"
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
              id="text_7"
              ref="text_7"
              class="text_7"
              text="闲置"
            />
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="586"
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
              id="text_9"
              ref="text_9"
              class="text_9"
              text="待维修"
            />
            <text-component
              id="text_10"
              ref="text_10"
              class="text_10"
              text="126"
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
              id="text_11"
              ref="text_11"
              class="text_11"
              text="总价值"
            />
            <text-component
              id="text_12"
              ref="text_12"
              class="text_12"
              text="¥5286万"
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
              id="text_13"
              ref="text_13"
              class="text_13"
              text="本月变动"
            />
            <text-component
              id="text_14"
              ref="text_14"
              class="text_14"
              text="+158"
            />
          </normal-component>
        </flex-component>
      </flex-component>
      <flex-component id="flex_10" ref="flex_10" class="flex_10">
        <card-component
          id="card_1"
          class="card_1"
          shadow="always"
          title="资产分类分布"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <custom-1 class="custom_1" />
          </normal-component>
        </card-component>
        <card-component
          id="card_2"
          class="card_2"
          shadow="always"
          title="资产状态对比"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_9" ref="normal_9" class="normal_9">
            <custom-2 class="custom_2" />
          </normal-component>
        </card-component>
        <card-component
          id="card_3"
          class="card_3"
          shadow="always"
          title="资产价值趋势"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_10" ref="normal_10" class="normal_10">
            <custom-3 class="custom_3" />
          </normal-component>
        </card-component>
      </flex-component>
      <flex-component id="flex_11" ref="flex_11" class="flex_11">
        <card-component
          id="card_4"
          class="card_4"
          shadow="always"
          title="待办任务"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_11" ref="normal_11" class="normal_11">
            <!-- 选项卡 -->
            <el-tabs
              id="tabs_1"
              class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
              :style="{ '--tabsItemColor': '#303133' }"
              v-model="tabs1ActiveName"
              tab-position="top"
              type=""
            >
              <el-tab-pane name="Uqkrpp" label="全部">
                <template v-if="tabs1ActiveName === 'Uqkrpp'">
                  <!-- 高级表格 -->
                  <div id="table_1" class="table_1 table-render-box">
                    <el-table
                      class="custom-table-default"
                      highlight-current-row
                      :data="table1List"
                      :tooltip-options="{
                        'popper-class':
                          'custom-table-tool-tips-default table-tool-tips',
                      }"
                      :style="{ '--lineHeight': '23px' }"
                      @select="table1Select"
                      @select-all="table1SelectAll"
                      :stripe="true"
                      :border="true"
                      max-height="320"
                    >
                      <!-- 表格列 -->
                      <el-table-column
                        prop="taskContent"
                        label="任务内容"
                        width=""
                        minWidth="200"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="submitter"
                        label="提交人"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="submitTime"
                        label="提交时间"
                        width=""
                        minWidth="150"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                      </el-table-column>
                      <el-table-column
                        prop="urgency"
                        label="紧急程度"
                        width=""
                        minWidth="100"
                        align="center"
                        :fixed="false"
                        :show-overflow-tooltip="true"
                      >
                        <template #default="scope">
                          <component
                            :is="$tableUtils.setTableColumnCompName('tagText')"
                            :style="
                              $tableUtils.setConfigureComponentStyle('center')
                            "
                            :configObject="table1CustomData.urgency.configData"
                            :filterArray="table1CustomData.urgency.filterData"
                            :columnValue="scope.row.urgency"
                          />
                        </template>
                      </el-table-column>
                      <!-- 操作列 -->
                      <el-table-column
                        label="操作"
                        type="operateButton"
                        width="186"
                        align="left"
                      >
                        <template #default="scope">
                          <div class="operate-box operate-box-left">
                            <button-component
                              icon=""
                              type="success"
                              :style="{ 'margin-left': '0px' }"
                              plain
                              compSize="default"
                              buttonText="通过"
                            />
                            <button-component
                              icon=""
                              type="danger"
                              :style="{ 'margin-left': '10px' }"
                              plain
                              compSize="default"
                              buttonText="驳回"
                            />
                          </div>
                        </template>
                      </el-table-column>
                    </el-table>
                    <el-pagination
                      background
                      :popper-class="$setPopperClass('default')"
                      layout="total, sizes, prev, pager, next, jumper"
                      class="custom-pagination-default"
                      :total="table1Total"
                      v-model:page-size="table1PageSize"
                      :page-sizes="[10, 20, 50, 100]"
                      v-model:current-page="table1PageNumber"
                    >
                    </el-pagination>
                  </div>
                </template>
              </el-tab-pane>
              <el-tab-pane name="Bdfrlf" label="审批类"> </el-tab-pane>
              <el-tab-pane name="Gzracf" label="盘点类"> </el-tab-pane>
              <el-tab-pane name="Lrndzv" label="预警类"> </el-tab-pane>
            </el-tabs>
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="批量审批"
            />
          </template>
        </card-component>
        <card-component
          id="card_5"
          class="card_5"
          shadow="always"
          title="盘点任务"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_12" ref="normal_12" class="normal_12">
            <normal-component id="normal_13" ref="normal_13" class="normal_13">
              <flex-component id="flex_12" ref="flex_12" class="flex_12">
                <text-component
                  id="text_15"
                  ref="text_15"
                  class="text_15"
                  text="办公设备盘点任务"
                />
                <tag-component
                  id="tag_1"
                  ref="tag_1"
                  class="tag_1"
                  type="success"
                  tagText="进行中"
                />
              </flex-component>
              <flex-component id="flex_13" ref="flex_13" class="flex_13">
                <text-component
                  id="text_16"
                  ref="text_16"
                  class="text_16"
                  text="发起时间："
                />
                <text-component
                  id="text_17"
                  ref="text_17"
                  class="text_17"
                  text="2025-01-05 09:00"
                />
              </flex-component>
              <flex-component id="flex_14" ref="flex_14" class="flex_14">
                <text-component
                  id="text_18"
                  ref="text_18"
                  class="text_18"
                  text="完成进度："
                />
                <text-component
                  id="text_19"
                  ref="text_19"
                  class="text_19"
                  text="75%"
                />
              </flex-component>
              <flex-component id="flex_15" ref="flex_15" class="flex_15">
                <text-component
                  id="text_20"
                  ref="text_20"
                  class="text_20"
                  text="责任人："
                />
                <text-component
                  id="text_21"
                  ref="text_21"
                  class="text_21"
                  text="张三"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_14" ref="normal_14" class="normal_14">
              <flex-component id="flex_16" ref="flex_16" class="flex_16">
                <text-component
                  id="text_22"
                  ref="text_22"
                  class="text_22"
                  text="固定资产年度盘点"
                />
                <tag-component
                  id="tag_2"
                  ref="tag_2"
                  class="tag_2"
                  type="success"
                  tagText="进行中"
                />
              </flex-component>
              <flex-component id="flex_17" ref="flex_17" class="flex_17">
                <text-component
                  id="text_23"
                  ref="text_23"
                  class="text_23"
                  text="发起时间："
                />
                <text-component
                  id="text_24"
                  ref="text_24"
                  class="text_24"
                  text="2025-01-03 14:30"
                />
              </flex-component>
              <flex-component id="flex_18" ref="flex_18" class="flex_18">
                <text-component
                  id="text_25"
                  ref="text_25"
                  class="text_25"
                  text="完成进度："
                />
                <text-component
                  id="text_26"
                  ref="text_26"
                  class="text_26"
                  text="92%"
                />
              </flex-component>
              <flex-component id="flex_19" ref="flex_19" class="flex_19">
                <text-component
                  id="text_27"
                  ref="text_27"
                  class="text_27"
                  text="责任人："
                />
                <text-component
                  id="text_28"
                  ref="text_28"
                  class="text_28"
                  text="李四"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_15" ref="normal_15" class="normal_15">
              <flex-component id="flex_20" ref="flex_20" class="flex_20">
                <text-component
                  id="text_29"
                  ref="text_29"
                  class="text_29"
                  text="IT设备专项盘点"
                />
                <tag-component
                  id="tag_3"
                  ref="tag_3"
                  class="tag_3"
                  type="warning"
                  tagText="待开始"
                />
              </flex-component>
              <flex-component id="flex_21" ref="flex_21" class="flex_21">
                <text-component
                  id="text_30"
                  ref="text_30"
                  class="text_30"
                  text="发起时间："
                />
                <text-component
                  id="text_31"
                  ref="text_31"
                  class="text_31"
                  text="2025-01-08 10:00"
                />
              </flex-component>
              <flex-component id="flex_22" ref="flex_22" class="flex_22">
                <text-component
                  id="text_32"
                  ref="text_32"
                  class="text_32"
                  text="完成进度："
                />
                <text-component
                  id="text_33"
                  ref="text_33"
                  class="text_33"
                  text="0%"
                />
              </flex-component>
              <flex-component id="flex_23" ref="flex_23" class="flex_23">
                <text-component
                  id="text_34"
                  ref="text_34"
                  class="text_34"
                  text="责任人："
                />
                <text-component
                  id="text_35"
                  ref="text_35"
                  class="text_35"
                  text="王五"
                />
              </flex-component>
            </normal-component>
            <normal-component id="normal_16" ref="normal_16" class="normal_16">
              <flex-component id="flex_24" ref="flex_24" class="flex_24">
                <text-component
                  id="text_36"
                  ref="text_36"
                  class="text_36"
                  text="车辆资产盘点任务"
                />
                <tag-component
                  id="tag_4"
                  ref="tag_4"
                  class="tag_4"
                  type="success"
                  tagText="进行中"
                />
              </flex-component>
              <flex-component id="flex_25" ref="flex_25" class="flex_25">
                <text-component
                  id="text_37"
                  ref="text_37"
                  class="text_37"
                  text="发起时间："
                />
                <text-component
                  id="text_38"
                  ref="text_38"
                  class="text_38"
                  text="2025-01-04 16:00"
                />
              </flex-component>
              <flex-component id="flex_26" ref="flex_26" class="flex_26">
                <text-component
                  id="text_39"
                  ref="text_39"
                  class="text_39"
                  text="完成进度："
                />
                <text-component
                  id="text_40"
                  ref="text_40"
                  class="text_40"
                  text="50%"
                />
              </flex-component>
              <flex-component id="flex_27" ref="flex_27" class="flex_27">
                <text-component
                  id="text_41"
                  ref="text_41"
                  class="text_41"
                  text="责任人："
                />
                <text-component
                  id="text_42"
                  ref="text_42"
                  class="text_42"
                  text="赵六"
                />
              </flex-component>
            </normal-component>
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon=""
              compSize="default"
              buttonText="查看全部"
            />
          </template>
        </card-component>
      </flex-component>
      <card-component
        id="card_6"
        class="card_6"
        shadow="always"
        title="预警提醒"
        headerColor="#000"
        :headerShow="true"
      >
        <normal-component id="normal_17" ref="normal_17" class="normal_17">
          <!-- 高级表格 -->
          <div id="table_2" class="table_2 table-render-box">
            <el-table
              class="custom-table-default"
              highlight-current-row
              :data="table2List"
              :tooltip-options="{
                'popper-class':
                  'custom-table-tool-tips-default table-tool-tips',
              }"
              :style="{ '--lineHeight': '23px' }"
              @select="table2Select"
              @select-all="table2SelectAll"
              :stripe="true"
              :border="true"
              max-height="180"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="warningType"
                label="预警类型"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
                <template #default="scope">
                  <component
                    :is="$tableUtils.setTableColumnCompName('tagText')"
                    :style="$tableUtils.setConfigureComponentStyle('center')"
                    :configObject="table2CustomData.warningType.configData"
                    :filterArray="table2CustomData.warningType.filterData"
                    :columnValue="scope.row.warningType"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="assetName"
                label="资产名称"
                width=""
                minWidth="180"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="warningContent"
                label="预警内容"
                width=""
                minWidth="250"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="warningTime"
                label="预警时间"
                width=""
                minWidth="150"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <!-- 操作列 -->
              <el-table-column
                label="操作"
                type="operateButton"
                width="120"
                align="left"
              >
                <template #default="scope">
                  <div class="operate-box operate-box-left">
                    <button-component
                      icon=""
                      type="primary"
                      :style="{ 'margin-left': '0px' }"
                      plain
                      compSize="default"
                      buttonText="处理"
                    />
                  </div>
                </template>
              </el-table-column>
            </el-table>
            <el-pagination
              background
              :popper-class="$setPopperClass('default')"
              layout="total, sizes, prev, pager, next, jumper"
              class="custom-pagination-default"
              :total="table2Total"
              v-model:page-size="table2PageSize"
              :page-sizes="[10, 20, 50, 100]"
              v-model:current-page="table2PageNumber"
            >
            </el-pagination>
          </div>
        </normal-component>
        <template #operateButtonBox>
          <button-component
            plain
            type="primary"
            icon=""
            compSize="default"
            buttonText="查看更多"
          />
        </template>
      </card-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="500px"
        title="审批操作"
        v-model:dialogVisible="dialog1Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_1"
          class="form_1 form-render-box"
          ref="form_1"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="radio_1"
              id="radio_1"
              class="radio_1"
              label-width="120px"
              label="审批结果"
              prop="radio_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择审批结果',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_1"
                  :optionItem="radio1OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="120px"
              label="驳回原因"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入驳回原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入驳回原因"
                  rows="4"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="800px"
        title="盘点任务详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog2Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="基本信息"
          :column="2"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <divider-component
          id="divider_1"
          class="divider_1"
          contentPosition="center"
          :style="{
            'background-color': '#969799',
          }"
        />
        <descriptions-component
          id="descriptions_2"
          class="descriptions_2"
          title="盘点结果"
          :descriptionsItem="descriptions2DescriptionsItem"
          :descriptionsData="descriptions2DescriptionsData"
        />
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="900px"
        title="预警详情"
        cancelButtonText="关闭"
        confirmButtonText="批量处理"
        v-model:dialogVisible="dialog3Flag"
      >
        <!-- 高级表格 -->
        <div id="table_3" class="table_3 table-render-box">
          <el-table
            class="custom-table-default"
            highlight-current-row
            :data="table3List"
            :tooltip-options="{
              'popper-class': 'custom-table-tool-tips-default table-tool-tips',
            }"
            :style="{ '--lineHeight': '23px' }"
            @select="table3Select"
            @select-all="table3SelectAll"
            :stripe="true"
            :border="true"
            max-height="400"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="assetCode"
              label="资产编号"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="assetName"
              label="资产名称"
              width=""
              minWidth="180"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="assetType"
              label="资产类型"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="warningReason"
              label="预警原因"
              width=""
              minWidth="200"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="currentStatus"
              label="当前状态"
              width=""
              minWidth="100"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
              <template #default="scope">
                <component
                  :is="$tableUtils.setTableColumnCompName('tagText')"
                  :style="$tableUtils.setConfigureComponentStyle('center')"
                  :configObject="table3CustomData.currentStatus.configData"
                  :filterArray="table3CustomData.currentStatus.filterData"
                  :columnValue="scope.row.currentStatus"
                />
              </template>
            </el-table-column>
          </el-table>
          <el-pagination
            background
            :popper-class="$setPopperClass('default')"
            layout="total, sizes, prev, pager, next, jumper"
            class="custom-pagination-default"
            :total="table3Total"
            v-model:page-size="table3PageSize"
            :page-sizes="[10, 20, 50, 100]"
            v-model:current-page="table3PageNumber"
          >
          </el-pagination>
        </div>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./adminPortal";
import mixinConfig from "./adminPortalConfig";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "adminPortal",
  components: {
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {
        radio_1: "",
        textarea_1: "",
      },
      dialog3Flag: false,
      table3List: [
        {
          assetCode: "ZC-2024-001",
          currentStatus: "待处理",
          assetType: "IT设备",
          assetName: "联想ThinkPad笔记本",
          id: "awmMPz",
          warningReason: "保修期将于30天内到期",
        },
        {
          assetCode: "ZC-2024-002",
          currentStatus: "闲置",
          assetType: "办公设备",
          assetName: "惠普彩色打印机",
          id: "nPfUqy",
          warningReason: "已闲置超过180天",
        },
        {
          assetCode: "ZC-2024-003",
          currentStatus: "待处理",
          assetType: "IT设备",
          assetName: "戴尔显示器",
          id: "LDmKTg",
          warningReason: "保修期将于30天内到期",
        },
        {
          assetCode: "ZC-2024-004",
          currentStatus: "闲置",
          assetType: "办公设备",
          assetName: "佳能扫描仪",
          id: "qkFGhC",
          warningReason: "已闲置超过200天",
        },
        {
          assetCode: "ZC-2024-005",
          currentStatus: "待处理",
          assetType: "IT设备",
          assetName: "华为路由器",
          id: "PlwJxj",
          warningReason: "保修期将于30天内到期",
        },
      ],
      table3TableRow: {},
      table3PageNumber: 1,
      table3PageSize: 10,
      table3Total: 5,
      table3Selected: [],
      table3SortField: "",
      table3SortType: "",
      table3CustomData: {
        currentStatus: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "闲置",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "闲置",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "待处理",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "待处理",
            },
          ],
        },
      },
      dialog2Flag: false,
      descriptions2DescriptionsData: {
        ZhangShiXiangFu3: "168",
        PanYingShuLiang1: "5",
        PanKuiShuLiang2: "2",
      },
      descriptions1DescriptionsData: {
        RenWuMingCheng1: "办公设备盘点任务",
        RenWuZhuangTai2: "进行中",
        FaQiShiJian3: "2025-01-05 09:00",
        WanChengJinDu4: "75%",
        CanYuRenYuan6: "李四、王五、赵六",
        ZeRenRen5: "张三",
      },
      dialog1Flag: false,
      table2List: [
        {
          warningType: "即将过保",
          warningContent: "保修期将于2025-02-15到期",
          assetName: "联想ThinkPad笔记本",
          id: "YDjUhr",
          warningTime: "2025-01-10 08:00",
        },
        {
          warningType: "长期闲置",
          warningContent: "已闲置超过180天",
          assetName: "惠普彩色打印机",
          id: "agySJH",
          warningTime: "2025-01-10 09:30",
        },
        {
          warningType: "盘点逾期",
          warningContent: "盘点任务已逾期3天未完成",
          assetName: "办公设备盘点任务",
          id: "nbRkfJ",
          warningTime: "2025-01-10 10:15",
        },
        {
          warningType: "即将过保",
          warningContent: "保修期将于2025-02-20到期",
          assetName: "戴尔显示器",
          id: "dKsoXH",
          warningTime: "2025-01-10 11:00",
        },
        {
          warningType: "长期闲置",
          warningContent: "已闲置超过200天",
          assetName: "佳能扫描仪",
          id: "UwYfZd",
          warningTime: "2025-01-10 14:20",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 5,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
        warningType: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "即将过保",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "即将过保",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "长期闲置",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "长期闲置",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "盘点逾期",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "盘点逾期",
            },
          ],
        },
      },
      tabs1ActiveName: "Uqkrpp",
      table1List: [
        {
          submitter: "张三",
          submitTime: "2025-01-10 09:30",
          taskContent: "电脑设备领用审批",
          urgency: "紧急",
          id: "FSosNm",
        },
        {
          submitter: "李四",
          submitTime: "2025-01-10 10:15",
          taskContent: "办公桌椅报修审批",
          urgency: "一般",
          id: "HpKXkg",
        },
        {
          submitter: "王五",
          submitTime: "2025-01-10 11:00",
          taskContent: "打印机退库审批",
          urgency: "不急",
          id: "bvNGoc",
        },
        {
          submitter: "赵六",
          submitTime: "2025-01-10 14:20",
          taskContent: "投影仪领用审批",
          urgency: "紧急",
          id: "WOHupT",
        },
        {
          submitter: "钱七",
          submitTime: "2025-01-10 15:45",
          taskContent: "空调维修审批",
          urgency: "一般",
          id: "TxutFE",
        },
        {
          submitter: "孙八",
          submitTime: "2025-01-10 16:30",
          taskContent: "会议桌调拨审批",
          urgency: "不急",
          id: "jVtnXp",
        },
        {
          submitter: "周九",
          submitTime: "2025-01-11 08:00",
          taskContent: "笔记本电脑领用审批",
          urgency: "紧急",
          id: "YUOyEB",
        },
        {
          submitter: "吴十",
          submitTime: "2025-01-11 09:10",
          taskContent: "办公椅报修审批",
          urgency: "一般",
          id: "LuWEvb",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 8,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        urgency: {
          configData: {
            insertType: "before",
            tagName: "标签",
            tagSize: "mini",
            showDefaultValue: true,
            tagType: "primary",
          },
          filterData: [
            {
              insertType: "before",
              icon: "",
              tagName: "紧急",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "紧急",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "一般",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "一般",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "不急",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "不急",
            },
          ],
        },
      },
    };
  },
  created() {},
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_1.resetFields();
        this.$refs.form_2.resetFields();
      }
    },
  },
  mounted() {},
  methods: {
    table1Select(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1SelectAll(eventParam) {
      this.table1Selected.length = 0;
      eventParam.forEach((item) => {
        this.table1Selected.push(item);
      });
    },

    table1Mounted() {},

    table2Select(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2SelectAll(eventParam) {
      this.table2Selected.length = 0;
      eventParam.forEach((item) => {
        this.table2Selected.push(item);
      });
    },

    table2Mounted() {},

    table3Select(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3SelectAll(eventParam) {
      this.table3Selected.length = 0;
      eventParam.forEach((item) => {
        this.table3Selected.push(item);
      });
    },

    table3Mounted() {},
  },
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
        .avatar_1 {
          margin-right: 10px;
          margin: 0px 10px 0px 0px;
          box-sizing: border-box;
        }
        .text_2 {
          margin-right: 20px;
          margin: 0px 20px 0px 0px;
          color: #606266;
          display: flex;
          font-size: 14px;
          box-sizing: border-box;
        }
        .button_1 {
          box-sizing: border-box;
          margin-left: 0px;
        }
        .button_2 {
          box-sizing: border-box;
          margin-left: 10px;
        }
        .button_3 {
          box-sizing: border-box;
          margin-left: 10px;
        }
      }
    }
    .flex_3 {
      margin: 0px 0px 20px 0px;
      flex-wrap: wrap;
      display: flex;
      gap: 15px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 0 0 calc(16.66% - 12.5px);
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        box-sizing: border-box;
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
          .text_3 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_4 {
            font-size: 24px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 0 0 calc(16.66% - 12.5px);
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        box-sizing: border-box;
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
            font-size: 24px;
            box-sizing: border-box;
            color: #67c23a;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_6 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 0 0 calc(16.66% - 12.5px);
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        box-sizing: border-box;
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
          .text_7 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_8 {
            font-size: 24px;
            box-sizing: border-box;
            color: #909399;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_7 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 0 0 calc(16.66% - 12.5px);
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        box-sizing: border-box;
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
          .text_9 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_10 {
            font-size: 24px;
            box-sizing: border-box;
            color: #e6a23c;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_8 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 0 0 calc(16.66% - 12.5px);
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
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
          .text_11 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_12 {
            font-size: 24px;
            box-sizing: border-box;
            color: #409eff;
            font-weight: bold;
            display: flex;
          }
        }
      }
      .flex_9 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 0 0 calc(16.66% - 12.5px);
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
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
          .text_13 {
            margin: 0px 0px 8px 0px;
            color: #909399;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 8px;
          }
          .text_14 {
            font-size: 24px;
            box-sizing: border-box;
            color: #f56c6c;
            font-weight: bold;
            display: flex;
          }
        }
      }
    }
    .flex_10 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 15px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .card_1 {
        box-sizing: border-box;
        flex: 0 0 calc(33.33% - 10px);
        height: 380px;
        .normal_8 {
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
        box-sizing: border-box;
        flex: 0 0 calc(33.33% - 10px);
        height: 380px;
        .normal_9 {
          box-sizing: border-box;
          height: 100%;
          .custom_2 {
            width: 100%;
            box-sizing: border-box;
            height: 100%;
          }
        }
      }
      .card_3 {
        box-sizing: border-box;
        flex: 0 0 calc(33.33% - 10px);
        height: 380px;
        .normal_10 {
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
    .flex_11 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 15px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .card_4 {
        box-sizing: border-box;
        flex: 0 0 calc(50% - 7.5px);
        height: 500px;
        .normal_11 {
          box-sizing: border-box;
          height: 100%;
          .tabs_1 {
            box-sizing: border-box;
            height: 100%;
            .table_1 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
        }
      }
      .card_5 {
        box-sizing: border-box;
        flex: 0 0 calc(50% - 7.5px);
        height: 500px;
        .normal_12 {
          overflow-x: auto;
          box-sizing: border-box;
          overflow-y: auto;
          overflow: auto;
          height: 100%;
          .normal_13 {
            border: 1px solid #e4e7ed;
            padding: 15px;
            margin: 0px 0px 15px 0px;
            border-radius: 8px;
            background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_12 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_15 {
                font-size: 16px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_1 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .flex_13 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_16 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_17 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
            .flex_14 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_18 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_19 {
                font-size: 14px;
                box-sizing: border-box;
                color: #409eff;
                display: flex;
              }
            }
            .flex_15 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .text_20 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_21 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
          }
          .normal_14 {
            border: 1px solid #e4e7ed;
            padding: 15px;
            margin: 0px 0px 15px 0px;
            border-radius: 8px;
            background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_16 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_22 {
                font-size: 16px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_2 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .flex_17 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_23 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_24 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
            .flex_18 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_25 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_26 {
                font-size: 14px;
                box-sizing: border-box;
                color: #67c23a;
                display: flex;
              }
            }
            .flex_19 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .text_27 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_28 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
          }
          .normal_15 {
            border: 1px solid #e4e7ed;
            padding: 15px;
            margin: 0px 0px 15px 0px;
            border-radius: 8px;
            background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_20 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_29 {
                font-size: 16px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_3 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .flex_21 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_30 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_31 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
            .flex_22 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_32 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_33 {
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
            }
            .flex_23 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .text_34 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_35 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
          }
          .normal_16 {
            border: 1px solid #e4e7ed;
            padding: 15px;
            margin: 0px 0px 15px 0px;
            border-radius: 8px;
            background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_24 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_36 {
                font-size: 16px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
              .tag_4 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .flex_25 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_37 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_38 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
            .flex_26 {
              margin: 0px 0px 8px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 8px;
              justify-content: flex-start;
              .text_39 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_40 {
                font-size: 14px;
                box-sizing: border-box;
                color: #e6a23c;
                display: flex;
              }
            }
            .flex_27 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .text_41 {
                width: 80px;
                font-size: 14px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_42 {
                font-size: 14px;
                box-sizing: border-box;
                color: #606266;
                display: flex;
              }
            }
          }
        }
      }
    }
    .card_6 {
      width: 100%;
      box-sizing: border-box;
      height: 320px;
      .normal_17 {
        box-sizing: border-box;
        height: 100%;
        .table_2 {
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
        }
      }
    }
  }
}
.dialog_1 {
  width: 500px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .radio_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
  .form_2 {
    box-sizing: border-box;
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 800px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .divider_1 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
  .descriptions_2 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
.dialog_3 {
  width: 900px;
  box-sizing: border-box;
  .table_3 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
</style>
