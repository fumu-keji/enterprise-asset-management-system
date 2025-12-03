<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_6" ref="flex_6" class="flex_6">
        <text-component
          id="text_11"
          ref="text_11"
          class="text_11"
          text="资产盘点管理"
        />
        <text-component
          id="text_12"
          ref="text_12"
          class="text_12"
          text="支持集团全面盘点、单位盘点、定时盘点、移动盘点等多种模式，解决资产实物与账面核对需求"
        />
      </flex-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="进行中的盘点任务"
            />
            <text-component id="text_3" ref="text_3" class="text_3" text="12" />
          </normal-component>
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
        </flex-component>
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="本月完成盘点数"
            />
            <text-component id="text_5" ref="text_5" class="text_5" text="28" />
          </normal-component>
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
        </flex-component>
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="待处理差异数"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="5" />
          </normal-component>
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <normal-component id="normal_6" ref="normal_6" class="normal_6">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="盘点完成率"
            />
            <text-component
              id="text_9"
              ref="text_9"
              class="text_9"
              text="85%"
            />
          </normal-component>
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8293837839532070.png"
          />
        </flex-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 盘点类型 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 200px"
            placeholder="请选择盘点类型"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 盘点状态 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 200px"
            placeholder="请选择盘点状态"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 时间范围 </span>
          <date-range-picker-component
            ref="date_range_picker_1"
            id="date_range_picker_1"
            class="date_range_picker_1"
            style="width: 300px"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 关键词 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入任务名称或责任人"
            style="width: 200px"
            v-model="modelOption.input_1"
          />
        </div>
        <div class="search-button-box default">
          <button-component
            compSize="default"
            type="primary"
            icon="Search"
            buttonText="查询"
          />
          <button-component
            :plain="true"
            compSize="default"
            type="default"
            icon="Refresh"
            buttonText="重置"
          />
        </div>
      </div>
      <!-- 高级表格 -->
      <div id="table_1" class="table_1 table-render-box">
        <el-table
          class="custom-table-default"
          highlight-current-row
          :data="table1List"
          :tooltip-options="{
            'popper-class': 'custom-table-tool-tips-default table-tool-tips',
          }"
          :style="{ '--lineHeight': '23px' }"
          @select="table1Select"
          @select-all="table1SelectAll"
          :stripe="true"
          :border="true"
          max-height="470"
        >
          <!-- 表格列 -->
          <el-table-column
            prop="taskNo"
            label="任务编号"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="taskName"
            label="盘点名称"
            width=""
            minWidth="200"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="inventoryType"
            label="盘点类型"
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
                :configObject="table1CustomData.inventoryType.configData"
                :filterArray="table1CustomData.inventoryType.filterData"
                :columnValue="scope.row.inventoryType"
              />
            </template>
          </el-table-column>
          <el-table-column
            prop="inventoryScope"
            label="盘点范围"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="startTime"
            label="开始时间"
            width=""
            minWidth="160"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="endTime"
            label="结束时间"
            width=""
            minWidth="160"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="responsiblePerson"
            label="责任人"
            width=""
            minWidth="100"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="progress"
            label="完成进度"
            width=""
            minWidth="100"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="status"
            label="盘点状态"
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
                :configObject="table1CustomData.status.configData"
                :filterArray="table1CustomData.status.filterData"
                :columnValue="scope.row.status"
              />
            </template>
          </el-table-column>
          <!-- 操作列 -->
          <el-table-column
            label="操作"
            type="operateButton"
            width="380"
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
                  buttonText="盘点执行"
                />
                <button-component
                  icon=""
                  type="warning"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="差异处理"
                />
                <button-component
                  icon=""
                  type="success"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="查看详情"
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
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="800px"
        title="新建盘点任务"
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
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="盘点名称"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入盘点名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入盘点名称"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="盘点类型"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择盘点类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择盘点类型"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="cascader_1"
              id="cascader_1"
              class="cascader_1"
              label-width="140px"
              label="盘点范围"
              prop="cascader_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择盘点范围',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <cascader-component
                  style="width: 100%"
                  placeholder="请选择盘点范围"
                  :showAllLevels="true"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :compReadonly="false"
                  v-model:value="modelOption.cascader_1"
                  :optionItem="cascader1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_1"
              id="date_time_picker_1"
              class="date_time_picker_1"
              label-width="140px"
              label="开始时间"
              prop="date_time_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择开始时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择开始时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_2"
              id="date_time_picker_2"
              class="date_time_picker_2"
              label-width="140px"
              label="结束时间"
              prop="date_time_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择结束时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择结束时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="责任人"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择责任人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择责任人"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="盘点说明"
              prop="textarea_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入盘点说明"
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
        width="1000px"
        title="盘点执行"
        cancelButtonText="关闭"
        confirmButtonText="批量确认"
        v-model:dialogVisible="dialog2Flag"
      >
        <!-- 高级表格 -->
        <div id="table_2" class="table_2 table-render-box">
          <el-table
            class="custom-table-default"
            highlight-current-row
            :data="table2List"
            :tooltip-options="{
              'popper-class': 'custom-table-tool-tips-default table-tool-tips',
            }"
            :style="{ '--lineHeight': '23px' }"
            @select="table2Select"
            @select-all="table2SelectAll"
            :stripe="true"
            :border="true"
            max-height="400"
          >
            <el-table-column
              type="selection"
              width="55"
              align="left"
              :fixed="false"
            >
            </el-table-column>
            <!-- 表格列 -->
            <el-table-column
              prop="assetCode"
              label="资产编号"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="assetName"
              label="资产名称"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="assetCategory"
              label="资产类别"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="location"
              label="存放地点"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="inventoryStatus"
              label="盘点状态"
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
                  :configObject="table2CustomData.inventoryStatus.configData"
                  :filterArray="table2CustomData.inventoryStatus.filterData"
                  :columnValue="scope.row.inventoryStatus"
                />
              </template>
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column
              label="操作"
              type="operateButton"
              width="258"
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
                    buttonText="扫码确认"
                  />
                  <button-component
                    icon=""
                    type="warning"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="标记异常"
                  />
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="1200px"
        title="盘点差异处理"
        cancelButtonText="关闭"
        confirmButtonText="批量处置"
        v-model:dialogVisible="dialog3Flag"
      >
        <!-- 选项卡 -->
        <el-tabs
          id="tabs_1"
          class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
          :style="{ '--tabsItemColor': '#303133' }"
          v-model="tabs1ActiveName"
          tab-position="top"
          type=""
        >
          <el-tab-pane name="Yzeyot" label="盘盈资产">
            <template v-if="tabs1ActiveName === 'Yzeyot'">
              <!-- 高级表格 -->
              <div id="table_3" class="table_3 table-render-box">
                <el-table
                  class="custom-table-default"
                  highlight-current-row
                  :data="table3List"
                  :tooltip-options="{
                    'popper-class':
                      'custom-table-tool-tips-default table-tool-tips',
                  }"
                  :style="{ '--lineHeight': '23px' }"
                  @select="table3Select"
                  @select-all="table3SelectAll"
                  :stripe="true"
                  :border="true"
                  max-height="350"
                >
                  <el-table-column
                    type="selection"
                    width="55"
                    align="left"
                    :fixed="false"
                  >
                  </el-table-column>
                  <!-- 表格列 -->
                  <el-table-column
                    prop="assetName"
                    label="资产名称"
                    width=""
                    minWidth="150"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="assetCategory"
                    label="资产类别"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="quantity"
                    label="盘盈数量"
                    width=""
                    minWidth="100"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="location"
                    label="发现地点"
                    width=""
                    minWidth="150"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="estimatedValue"
                    label="预估价值"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <!-- 操作列 -->
                  <el-table-column
                    label="操作"
                    type="operateButton"
                    width="258"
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
                          buttonText="入库处置"
                        />
                        <button-component
                          icon=""
                          type="primary"
                          :style="{ 'margin-left': '10px' }"
                          plain
                          compSize="default"
                          buttonText="查看详情"
                        />
                      </div>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Fifkdk" label="盘亏资产">
            <template v-if="tabs1ActiveName === 'Fifkdk'">
              <!-- 高级表格 -->
              <div id="table_4" class="table_4 table-render-box">
                <el-table
                  class="custom-table-default"
                  highlight-current-row
                  :data="table4List"
                  :tooltip-options="{
                    'popper-class':
                      'custom-table-tool-tips-default table-tool-tips',
                  }"
                  :style="{ '--lineHeight': '23px' }"
                  @select="table4Select"
                  @select-all="table4SelectAll"
                  :stripe="true"
                  :border="true"
                  max-height="350"
                >
                  <el-table-column
                    type="selection"
                    width="55"
                    align="left"
                    :fixed="false"
                  >
                  </el-table-column>
                  <!-- 表格列 -->
                  <el-table-column
                    prop="assetCode"
                    label="资产编号"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="assetName"
                    label="资产名称"
                    width=""
                    minWidth="150"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="assetCategory"
                    label="资产类别"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="originalValue"
                    label="账面价值"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="lastLocation"
                    label="原存放地点"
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
                    width="258"
                    align="left"
                  >
                    <template #default="scope">
                      <div class="operate-box operate-box-left">
                        <button-component
                          icon=""
                          type="danger"
                          :style="{ 'margin-left': '0px' }"
                          plain
                          compSize="default"
                          buttonText="核销处置"
                        />
                        <button-component
                          icon=""
                          type="primary"
                          :style="{ 'margin-left': '10px' }"
                          plain
                          compSize="default"
                          buttonText="查看详情"
                        />
                      </div>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </template>
          </el-tab-pane>
        </el-tabs>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="700px"
        title="盘盈资产处置"
        confirmButtonText="确认入库"
        v-model:dialogVisible="dialog4Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_2"
          class="form_2 form-render-box"
          ref="form_2"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="盘盈资产"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入资产名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入资产名称"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="资产来源"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择资产来源',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择资产来源"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_1"
              id="date_picker_1"
              class="date_picker_1"
              label-width="140px"
              label="入账日期"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择入账日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择入账日期"
                  :editable="true"
                  v-model="modelOption.date_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="补充信息"
              prop="textarea_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入补充信息"
                  rows="4"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_5"
        class="dialog_5"
        width="700px"
        title="盘亏资产处置"
        confirmButtonText="提交审批"
        v-model:dialogVisible="dialog5Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_3"
          class="form_3 form-render-box"
          ref="form_3"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="盘亏资产"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入资产编号',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入资产编号"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="盘亏原因"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择盘亏原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择盘亏原因"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_2"
              id="date_picker_2"
              class="date_picker_2"
              label-width="140px"
              label="核销日期"
              prop="date_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择核销日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择核销日期"
                  :editable="true"
                  v-model="modelOption.date_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="盘亏原因分析"
              prop="textarea_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入盘亏原因分析',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入盘亏原因分析"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_4"
              id="textarea_4"
              class="textarea_4"
              label-width="140px"
              label="责任认定"
              prop="textarea_4"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入责任认定"
                  v-model="modelOption.textarea_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_5"
              id="textarea_5"
              class="textarea_5"
              label-width="140px"
              label="处理建议"
              prop="textarea_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理建议"
                  v-model="modelOption.textarea_5"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_6"
        class="dialog_6"
        width="900px"
        title="盘点报告"
        cancelButtonText="关闭"
        confirmButtonText="导出报告"
        v-model:dialogVisible="dialog6Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="盘点任务信息"
          :column="2"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <divider-component
          id="divider_1"
          class="divider_1"
          contentPosition="center"
          dividerValue="盘点结果统计"
          :style="{
            'background-color': '#969799',
          }"
        />
        <descriptions-component
          id="descriptions_2"
          class="descriptions_2"
          title=""
          :descriptionsItem="descriptions2DescriptionsItem"
          :descriptionsData="descriptions2DescriptionsData"
        />
        <divider-component
          id="divider_2"
          class="divider_2"
          contentPosition="center"
          dividerValue="盘点总结"
          :style="{
            'background-color': '#969799',
          }"
        />
        <normal-component id="normal_7" ref="normal_7" class="normal_7">
          <text-component
            id="text_10"
            ref="text_10"
            class="text_10"
            text=" 本次盘点共涉及资产1250项，实际盘点1248项，盘点完成率100%，盘点准确率99.84%。发现盘盈资产5项，主要为历史调拨未登记资产；盘亏资产7项，主要原因为自然损耗和人为损坏。建议加强资产日常管理，完善资产调拨登记流程，定期开展资产维护保养工作。 "
          />
        </normal-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./assetInventory";
import mixinConfig from "./assetInventoryConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "assetInventory",
  components: {},
  data() {
    return {
      modelOption: {
        date_picker_2: "",
        date_time_picker_1: "",
        date_picker_1: "",
        date_time_picker_2: "",
        select_2: "",
        cascader_1: "",
        select_1: "",
        textarea_3: "",
        textarea_4: "",
        textarea_1: "",
        textarea_2: "",
        date_range_picker_1: "",
        textarea_5: "",
        select_4: "",
        select_3: "",
        select_6: "",
        select_5: "",
        input_1: "",
        input_2: "",
        input_3: "",
        input_4: "",
      },
      dialog6Flag: false,
      descriptions2DescriptionsData: {
        YingPanZiChanShu1: "1250",
        PanKuiJinE7: "235000元",
        PanYingJinE6: "125000元",
        PanDianZhunQueLu3: "99.84%",
        PanKuiShuLiang5: "7",
        PanYingShuLiang4: "5",
        ShiPanZiChanShu2: "1248",
      },
      descriptions1DescriptionsData: {
        RenWuMingCheng2: "2025年第一季度资产盘点",
        RenWuBianHao1: "PD20250101001",
        PanDianLeiXing3: "集团全面盘点",
        KaiShiShiJian5: "2025-01-01 09:00:00",
        PanDianFanWei4: "全集团",
        WanChengLu8: "100%",
        JieShuShiJian6: "2025-01-15 18:00:00",
        ZeRenRen7: "张三",
      },
      dialog5Flag: false,
      dialog4Flag: false,
      dialog3Flag: false,
      tabs1ActiveName: "Yzeyot",
      table4List: [
        {
          assetCode: "ZC20230015",
          assetCategory: "电子设备",
          lastLocation: "办公楼2层201室",
          originalValue: "5800元",
          assetName: "苹果平板电脑",
          id: "SuJLCj",
        },
        {
          assetCode: "ZC20230028",
          assetCategory: "办公设备",
          lastLocation: "办公楼4层财务部",
          originalValue: "3200元",
          assetName: "激光打印机",
          id: "aExIid",
        },
        {
          assetCode: "ZC20230042",
          assetCategory: "电器设备",
          lastLocation: "会议室B",
          originalValue: "4500元",
          assetName: "空调",
          id: "dWDULS",
        },
      ],
      table4TableRow: {},
      table4PageNumber: 1,
      table4PageSize: 0,
      table4Total: 3,
      table4Selected: [],
      table4SortField: "",
      table4SortType: "",
      table3List: [
        {
          quantity: "1",
          assetCategory: "电子设备",
          estimatedValue: "6500元",
          assetName: "华为笔记本电脑",
          location: "办公楼5层501室",
          id: "byIZoE",
        },
        {
          quantity: "1",
          assetCategory: "摄影设备",
          estimatedValue: "4200元",
          assetName: "佳能相机",
          location: "宣传部",
          id: "GUnCya",
        },
        {
          quantity: "2",
          assetCategory: "办公家具",
          estimatedValue: "1800元",
          assetName: "文件柜",
          location: "仓库",
          id: "fgxnib",
        },
      ],
      table3TableRow: {},
      table3PageNumber: 1,
      table3PageSize: 0,
      table3Total: 3,
      table3Selected: [],
      table3SortField: "",
      table3SortType: "",
      dialog2Flag: false,
      table2List: [
        {
          assetCode: "ZC20240001",
          assetCategory: "电子设备",
          inventoryStatus: "已盘点",
          assetName: "联想台式电脑",
          location: "办公楼3层305室",
          id: "mKpoSl",
        },
        {
          assetCode: "ZC20240002",
          assetCategory: "办公设备",
          inventoryStatus: "已盘点",
          assetName: "惠普打印机",
          location: "办公楼3层306室",
          id: "NVUkaW",
        },
        {
          assetCode: "ZC20240003",
          assetCategory: "网络设备",
          inventoryStatus: "未盘点",
          assetName: "戴尔服务器",
          location: "机房",
          id: "rutYhI",
        },
        {
          assetCode: "ZC20240004",
          assetCategory: "办公家具",
          inventoryStatus: "异常",
          assetName: "办公桌椅",
          location: "办公楼3层307室",
          id: "plmAMY",
        },
        {
          assetCode: "ZC20240005",
          assetCategory: "多媒体设备",
          inventoryStatus: "已盘点",
          assetName: "投影仪",
          location: "会议室A",
          id: "EBMHjg",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 0,
      table2Total: 5,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
        inventoryStatus: {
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
              tagName: "已盘点",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已盘点",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "未盘点",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "未盘点",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "异常",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "异常",
            },
          ],
        },
      },
      dialog1Flag: false,
      table1List: [
        {
          inventoryType: "集团全面盘点",
          inventoryScope: "全集团",
          responsiblePerson: "张三",
          taskNo: "PD20250101001",
          progress: "85%",
          taskName: "2025年第一季度资产盘点",
          startTime: "2025-01-01 09:00:00",
          endTime: "2025-01-15 18:00:00",
          id: "OWvHNc",
          status: "进行中",
        },
        {
          inventoryType: "单位盘点",
          inventoryScope: "信息中心",
          responsiblePerson: "李四",
          taskNo: "PD20250102002",
          progress: "100%",
          taskName: "信息中心办公设备盘点",
          startTime: "2025-01-05 09:00:00",
          endTime: "2025-01-10 18:00:00",
          id: "EzlypL",
          status: "已完成",
        },
        {
          inventoryType: "定时盘点",
          inventoryScope: "全集团固定资产",
          responsiblePerson: "王五",
          taskNo: "PD20250103003",
          progress: "0%",
          taskName: "固定资产月度盘点",
          startTime: "2025-01-01 09:00:00",
          endTime: "2025-01-31 18:00:00",
          id: "duOGKr",
          status: "未开始",
        },
        {
          inventoryType: "抽查盘点",
          inventoryScope: "各单位",
          responsiblePerson: "赵六",
          taskNo: "PD20241201004",
          progress: "60%",
          taskName: "2024年末资产抽查",
          startTime: "2024-12-20 09:00:00",
          endTime: "2024-12-31 18:00:00",
          id: "LCjyre",
          status: "已逾期",
        },
        {
          inventoryType: "单位盘点",
          inventoryScope: "生产部",
          responsiblePerson: "孙七",
          taskNo: "PD20250104005",
          progress: "45%",
          taskName: "生产设备专项盘点",
          startTime: "2025-01-08 09:00:00",
          endTime: "2025-01-12 18:00:00",
          id: "roMmGj",
          status: "进行中",
        },
        {
          inventoryType: "定时盘点",
          inventoryScope: "全集团办公家具",
          responsiblePerson: "周八",
          taskNo: "PD20250105006",
          progress: "0%",
          taskName: "办公家具盘点",
          startTime: "2025-01-15 09:00:00",
          endTime: "2025-01-20 18:00:00",
          id: "OvSePD",
          status: "未开始",
        },
        {
          inventoryType: "集团全面盘点",
          inventoryScope: "全集团电子设备",
          responsiblePerson: "吴九",
          taskNo: "PD20241202007",
          progress: "100%",
          taskName: "电子设备年度盘点",
          startTime: "2024-12-01 09:00:00",
          endTime: "2024-12-25 18:00:00",
          id: "dIqyhl",
          status: "已完成",
        },
        {
          inventoryType: "抽查盘点",
          inventoryScope: "全集团车辆",
          responsiblePerson: "郑十",
          taskNo: "PD20250106008",
          progress: "30%",
          taskName: "车辆资产盘点",
          startTime: "2025-01-10 09:00:00",
          endTime: "2025-01-18 18:00:00",
          id: "ziuHKr",
          status: "进行中",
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
        inventoryType: {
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
              tagName: "集团全面盘点",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "集团全面盘点",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "单位盘点",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "单位盘点",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "定时盘点",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "定时盘点",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "抽查盘点",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "抽查盘点",
            },
          ],
        },
        status: {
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
              tagName: "未开始",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "未开始",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "进行中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "进行中",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已完成",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已完成",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已逾期",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "已逾期",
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
      }
    },
    dialog5Flag(val) {
      if (!val) {
        this.$refs.form_3.resetFields();
      }
    },
    dialog4Flag(val) {
      if (!val) {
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

    table4Select(eventParam) {
      this.table4Selected.length = 0;
      eventParam.forEach((item) => {
        this.table4Selected.push(item);
      });
    },

    table4SelectAll(eventParam) {
      this.table4Selected.length = 0;
      eventParam.forEach((item) => {
        this.table4Selected.push(item);
      });
    },

    table4Mounted() {},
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
    .flex_6 {
      align-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
      align-items: flex-start;
      flex-wrap: wrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .text_11 {
        margin: 0px 0px 20px 0px;
        color: #303133;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 18px;
        font-weight: bold;
      }
      .text_12 {
        margin: 0px 0px 20px 0px;
        color: #606266;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 14px;
      }
    }
    .flex_1 {
      margin: 0px 0px 20px 0px;
      flex-wrap: nowrap;
      display: flex;
      gap: 20px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .flex_2 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        box-sizing: border-box;
        justify-content: space-between;
        .normal_3 {
          flex: 1;
          box-sizing: border-box;
          .text_2 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_3 {
            font-size: 28px;
            box-sizing: border-box;
            color: #409eff;
            font-weight: bold;
            display: flex;
          }
        }
        .image_1 {
          width: 60px;
          box-sizing: border-box;
          height: 60px;
        }
      }
      .flex_3 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        box-sizing: border-box;
        justify-content: space-between;
        .normal_4 {
          flex: 1;
          box-sizing: border-box;
          .text_4 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_5 {
            font-size: 28px;
            box-sizing: border-box;
            color: #67c23a;
            font-weight: bold;
            display: flex;
          }
        }
        .image_2 {
          width: 60px;
          box-sizing: border-box;
          height: 60px;
        }
      }
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        box-sizing: border-box;
        justify-content: space-between;
        .normal_5 {
          flex: 1;
          box-sizing: border-box;
          .text_6 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_7 {
            font-size: 28px;
            box-sizing: border-box;
            color: #e6a23c;
            font-weight: bold;
            display: flex;
          }
        }
        .image_3 {
          width: 60px;
          box-sizing: border-box;
          height: 60px;
        }
      }
      .flex_5 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        flex: 1;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        box-sizing: border-box;
        justify-content: space-between;
        .normal_6 {
          flex: 1;
          box-sizing: border-box;
          .text_8 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_9 {
            font-size: 28px;
            box-sizing: border-box;
            color: #909399;
            font-weight: bold;
            display: flex;
          }
        }
        .image_4 {
          width: 60px;
          box-sizing: border-box;
          height: 60px;
        }
      }
    }
    .search_1 {
      padding: 15px 15px 0px 0px;
      background-color: #fff;
      margin: 0px 0px 20px 0px;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      .select_1 {
        box-sizing: border-box;
      }
      .select_2 {
        box-sizing: border-box;
      }
      :deep(.date_range_picker_1) {
        box-sizing: border-box;
      }
      .input_1 {
        box-sizing: border-box;
      }
    }
    .table_1 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
}
.dialog_1 {
  width: 800px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .cascader_1 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_time_picker_1 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_time_picker_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 1000px;
  box-sizing: border-box;
  .table_2 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
.dialog_3 {
  width: 1200px;
  box-sizing: border-box;
  .tabs_1 {
    box-sizing: border-box;
    .table_3 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .table_4 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
  }
}
.dialog_4 {
  width: 700px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .input_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_5 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_1 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_5 {
  width: 700px;
  box-sizing: border-box;
  .form_3 {
    box-sizing: border-box;
    .input_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_5 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_6 {
  width: 900px;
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
  .divider_2 {
    width: 100%;
    margin: 24px 0px 24px 0px;
    box-sizing: border-box;
    height: 1px;
  }
  .normal_7 {
    padding: 15px;
    background-color: #f5f7fa;
    box-sizing: border-box;
    border-radius: 4px;
    .text_10 {
      font-size: 14px;
      line-height: 1.8;
      box-sizing: border-box;
      color: #606266;
      display: block;
    }
  }
}
</style>
