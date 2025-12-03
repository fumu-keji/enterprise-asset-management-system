<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_9" ref="flex_9" class="flex_9">
        <text-component
          id="text_8"
          ref="text_8"
          class="text_8"
          text="报表中心"
        />
        <text-component
          id="text_9"
          ref="text_9"
          class="text_9"
          text="自动生成多维度统计报表，支持资产分布、状态、分类统计，以及台账报表、盘点异常报表、财务表、流向表等"
        />
      </flex-component>
      <card-component
        id="card_2"
        class="card_2"
        shadow="always"
        title="报表分类"
        headerColor="#000"
        :headerShow="true"
      >
        <normal-component id="normal_3" ref="normal_3" class="normal_3">
          <radio-component
            ref="radio_1"
            id="radio_1"
            class="radio_1"
            v-model="modelOption.radio_1"
            :optionItem="radio1OptionItemsList"
          />
        </normal-component>
      </card-component>
      <card-component
        id="card_3"
        class="card_3"
        shadow="always"
        title="查询条件"
        headerColor="#000"
        :headerShow="true"
      >
        <div id="search_1" class="search_1 search-render-box">
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 90px"> 时间范围 </span>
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
            <span class="search-label" style="width: 90px"> 所属单位 </span>
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              style="width: 250px"
              placeholder="请选择单位"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </div>
          <div class="search-item search-item-default">
            <span class="search-label" style="width: 90px"> 快速筛选 </span>
            <select-component
              ref="select_2"
              id="select_2"
              class="select_2"
              style="width: 250px"
              placeholder="选择快速筛选条件"
              :compReadonly="false"
              v-model="modelOption.select_2"
              :optionItem="select2OptionItemsList"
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
      </card-component>
      <card-component
        id="card_4"
        class="card_4"
        shadow="always"
        title="报表模板"
        headerColor="#000"
        :headerShow="true"
      >
        <div id="card_list_1" class="card_list_1 card-list-reader-box">
          <template v-if="cardList1List.length">
            <div
              class="card-list-item always cursors"
              v-for="(item, index) in cardList1List"
              :style="$cardStyle(20, 3, '', 10)"
              :key="index"
            >
              <normal-component id="normal_4" ref="normal_4" class="normal_4">
                <flex-component id="flex_1" ref="flex_1" class="flex_1">
                  <image-component
                    id="image_1"
                    ref="image_1"
                    class="image_1"
                    fit=""
                    src="8293837581582374.png"
                  />
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    tagText="统计分析"
                  />
                </flex-component>
                <flex-component id="flex_2" ref="flex_2" class="flex_2">
                  <text-component
                    id="text_2"
                    ref="text_2"
                    class="text_2"
                    text="资产分布统计报表"
                  />
                </flex-component>
                <flex-component id="flex_3" ref="flex_3" class="flex_3">
                  <text-component
                    id="text_3"
                    ref="text_3"
                    class="text_3"
                    text="展示资产在各单位、各部门的分布情况，包括数量分布和金额分布"
                  />
                </flex-component>
                <flex-component id="flex_4" ref="flex_4" class="flex_4">
                  <flex-component id="flex_5" ref="flex_5" class="flex_5">
                    <text-component
                      id="text_4"
                      ref="text_4"
                      class="text_4"
                      text="生成次数："
                    />
                    <text-component
                      id="text_5"
                      ref="text_5"
                      class="text_5"
                      text="156次"
                    />
                  </flex-component>
                  <flex-component id="flex_6" ref="flex_6" class="flex_6">
                    <text-component
                      id="text_6"
                      ref="text_6"
                      class="text_6"
                      text="最近生成："
                    />
                    <text-component
                      id="text_7"
                      ref="text_7"
                      class="text_7"
                      text="2024-01-15"
                    />
                  </flex-component>
                </flex-component>
                <flex-component id="flex_7" ref="flex_7" class="flex_7">
                  <button-component
                    id="button_1"
                    ref="button_1"
                    class="button_1"
                    compSize="small"
                    buttonText="配置并生成"
                    :plain="true"
                  />
                  <button-component
                    id="button_2"
                    ref="button_2"
                    class="button_2"
                    compSize="small"
                    buttonText="查看详情"
                    :plain="true"
                  />
                </flex-component>
              </normal-component>
            </div>
            <el-pagination
              class="custom-pagination-small"
              background
              layout="total, sizes, prev, pager, next, jumper"
              :popper-class="$setPopperClass()"
              :total="cardList1Total"
              v-model:page-size="cardList1PageSize"
              :page-sizes="[9, 18, 27, 36, 45]"
              v-model:current-page="cardList1PageNumber"
            >
            </el-pagination>
          </template>
          <el-empty v-else :size="200" />
        </div>
        <template #operateButtonBox>
          <button-component
            type="primary"
            icon=""
            compSize="default"
            buttonText="新建模板"
          />
        </template>
      </card-component>
      <card-component
        id="card_5"
        class="card_5"
        shadow="always"
        title="我的报表"
        headerColor="#000"
        :headerShow="true"
      >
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
              prop="reportName"
              label="报表名称"
              width=""
              minWidth="200"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="reportType"
              label="报表类型"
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
                  :configObject="table1CustomData.reportType.configData"
                  :filterArray="table1CustomData.reportType.filterData"
                  :columnValue="scope.row.reportType"
                />
              </template>
            </el-table-column>
            <el-table-column
              prop="generateTime"
              label="生成时间"
              width=""
              minWidth="160"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="timeRange"
              label="时间范围"
              width=""
              minWidth="200"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="unit"
              label="统计单位"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="dataCount"
              label="数据量"
              width=""
              minWidth="100"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column
              label="操作"
              type="operateButton"
              width="394"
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
                    buttonText="预览"
                  />
                  <button-component
                    icon=""
                    type="success"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="下载"
                  />
                  <button-component
                    icon=""
                    type="warning"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="重新生成"
                  />
                  <button-component
                    icon=""
                    type="danger"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="删除"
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
        <template #operateButtonBox>
          <button-component
            type="danger"
            icon=""
            compSize="default"
            buttonText="批量删除"
          />
        </template>
      </card-component>
      <card-component
        id="card_6"
        class="card_6"
        shadow="always"
        title="报表预览"
        headerColor="#000"
        :headerShow="true"
      >
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <!-- 选项卡 -->
              <el-tabs
                id="tabs_1"
                class="tabs_1 tabs-render-box default-tabs custom-tabs-default"
                :style="{ '--tabsItemColor': '#303133' }"
                v-model="tabs1ActiveName"
                tab-position="top"
                type=""
              >
                <el-tab-pane name="Igpksp" label="表格视图"> </el-tab-pane>
                <el-tab-pane name="Nlbslu" label="图表视图"> </el-tab-pane>
              </el-tabs>
            </normal-component>
            <normal-component id="normal_7" ref="normal_7" class="normal_7">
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
                  max-height="350"
                >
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
                    prop="unit"
                    label="所属单位"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="department"
                    label="使用部门"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="originalValue"
                    label="原值(元)"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="netValue"
                    label="净值(元)"
                    width=""
                    minWidth="120"
                    align="center"
                    :fixed="false"
                    :show-overflow-tooltip="true"
                  >
                  </el-table-column>
                  <el-table-column
                    prop="status"
                    label="资产状态"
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
                        :configObject="table2CustomData.status.configData"
                        :filterArray="table2CustomData.status.filterData"
                        :columnValue="scope.row.status"
                      />
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </normal-component>
            <normal-component id="normal_8" ref="normal_8" class="normal_8">
              <custom-1 class="custom_1" />
            </normal-component>
          </normal-component>
        </flex-component>
        <template #operateButtonBox>
          <button-component
            type="primary"
            icon=""
            compSize="default"
            buttonText="导出Excel"
          />
          <button-component
            type="success"
            icon=""
            compSize="default"
            buttonText="导出PDF"
          />
          <button-component
            type="warning"
            icon=""
            compSize="default"
            buttonText="打印"
          />
        </template>
      </card-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="800px"
        title="报表配置"
        confirmButtonText="生成报表"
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
              ref="input_1"
              id="input_1"
              class="input_1"
              label-width="140px"
              label="报表名称"
              prop="input_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入报表名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入报表名称"
                  v-model="modelOption.input_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="报表类型"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择报表类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择报表类型"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="统计维度"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择统计维度',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择统计维度"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_range_picker_2"
              id="date_range_picker_2"
              class="date_range_picker_2"
              label-width="140px"
              label="时间范围"
              prop="date_range_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择时间范围',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-range-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :editable="true"
                  v-model:value="modelOption.date_range_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="排序方式"
              prop="select_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择排序方式"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="switch_1"
              id="switch_1"
              class="switch_1"
              label-width="140px"
              label="包含图表"
              prop="switch_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <switch-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  style="width: 100%"
                  :inlinePrompt="false"
                  :compReadonly="false"
                  v-model="modelOption.switch_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="900px"
        title="自定义报表配置"
        confirmButtonText="保存并生成"
        v-model:dialogVisible="dialog2Flag"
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
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="报表名称"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入报表名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入自定义报表名称"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="checkbox_1"
              id="checkbox_1"
              class="checkbox_1"
              label-width="140px"
              label="选择字段"
              prop="checkbox_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择报表字段',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <checkbox-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :compReadonly="false"
                  v-model:value="modelOption.checkbox_1"
                  :optionItem="checkbox1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_2"
              id="radio_2"
              class="radio_2"
              label-width="140px"
              label="统计维度"
              prop="radio_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择统计维度',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_2"
                  :optionItem="radio2OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="筛选条件"
              prop="select_6"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择筛选条件"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_7"
              id="select_7"
              class="select_7"
              label-width="140px"
              label="排序方式"
              prop="select_7"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择排序方式"
                  :compReadonly="false"
                  v-model="modelOption.select_7"
                  :optionItem="select7OptionItemsList"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="600px"
        title="导出报表"
        confirmButtonText="确认导出"
        v-model:dialogVisible="dialog3Flag"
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
              ref="radio_3"
              id="radio_3"
              class="radio_3"
              label-width="140px"
              label="导出格式"
              prop="radio_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择导出格式',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_3"
                  :optionItem="radio3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_4"
              id="radio_4"
              class="radio_4"
              label-width="140px"
              label="导出范围"
              prop="radio_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择导出范围',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <radio-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  v-model="modelOption.radio_4"
                  :optionItem="radio4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="switch_2"
              id="switch_2"
              class="switch_2"
              label-width="140px"
              label="包含图表"
              prop="switch_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <switch-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  style="width: 100%"
                  :inlinePrompt="false"
                  :compReadonly="false"
                  v-model="modelOption.switch_2"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./assetReport";
import mixinConfig from "./assetReportConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "assetReport",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        date_range_picker_2: "",
        select_2: "",
        select_1: "",
        switch_1: false,
        switch_2: false,
        radio_4: "",
        date_range_picker_1: "",
        radio_3: "",
        radio_2: "",
        select_7: "",
        radio_1: "",
        select_4: "",
        select_3: "",
        checkbox_1: "",
        select_6: "",
        select_5: "",
        input_1: "",
        input_2: "",
      },
      dialog3Flag: false,
      dialog2Flag: false,
      dialog1Flag: false,
      table2List: [
        {
          assetCode: "IT-2024-0001",
          assetCategory: "电子设备",
          netValue: "6800.00",
          originalValue: "8500.00",
          unit: "研发中心",
          assetName: "联想ThinkPad笔记本",
          id: "HFwoSb",
          department: "软件开发部",
          status: "使用中",
        },
        {
          assetCode: "IT-2024-0002",
          assetCategory: "办公设备",
          netValue: "2560.00",
          originalValue: "3200.00",
          unit: "总部",
          assetName: "惠普激光打印机",
          id: "NJYpFM",
          department: "行政部",
          status: "使用中",
        },
        {
          assetCode: "IT-2024-0003",
          assetCategory: "服务器设备",
          netValue: "36000.00",
          originalValue: "45000.00",
          unit: "研发中心",
          assetName: "戴尔服务器",
          id: "zwsivq",
          department: "运维部",
          status: "使用中",
        },
        {
          assetCode: "IT-2024-0004",
          assetCategory: "网络设备",
          netValue: "9600.00",
          originalValue: "12000.00",
          unit: "总部",
          assetName: "华为交换机",
          id: "IMkJcr",
          department: "信息部",
          status: "使用中",
        },
        {
          assetCode: "IT-2024-0005",
          assetCategory: "电子设备",
          netValue: "0.00",
          originalValue: "5600.00",
          unit: "市场部",
          assetName: "佳能数码相机",
          id: "VXIcKN",
          department: "品牌推广部",
          status: "报废",
        },
        {
          assetCode: "IT-2024-0006",
          assetCategory: "办公设备",
          netValue: "5200.00",
          originalValue: "7800.00",
          unit: "研发中心",
          assetName: "爱普生投影仪",
          id: "OHhPqL",
          department: "会议室",
          status: "维修中",
        },
        {
          assetCode: "IT-2024-0007",
          assetCategory: "电子设备",
          netValue: "12000.00",
          originalValue: "15000.00",
          unit: "市场部",
          assetName: "苹果iMac一体机",
          id: "SgPrGt",
          department: "设计部",
          status: "使用中",
        },
        {
          assetCode: "IT-2024-0008",
          assetCategory: "办公设备",
          netValue: "960.00",
          originalValue: "1200.00",
          unit: "生产部",
          assetName: "小米空气净化器",
          id: "fWVSQv",
          department: "车间",
          status: "闲置",
        },
        {
          assetCode: "IT-2024-0009",
          assetCategory: "安防设备",
          netValue: "2240.00",
          originalValue: "2800.00",
          unit: "总部",
          assetName: "海康威视监控摄像头",
          id: "zQaoAK",
          department: "安保部",
          status: "使用中",
        },
        {
          assetCode: "IT-2024-0010",
          assetCategory: "电子设备",
          netValue: "1680.00",
          originalValue: "2100.00",
          unit: "研发中心",
          assetName: "明基显示器",
          id: "FOdNeX",
          department: "测试部",
          status: "使用中",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 0,
      table2Total: 10,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      table2CustomData: {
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
              tagName: "使用中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "使用中",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "闲置",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "闲置",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "维修中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "维修中",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "报废",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "报废",
            },
          ],
        },
      },
      tabs1ActiveName: "Igpksp",
      table1List: [
        {
          reportName: "2024年第一季度资产分布统计",
          generateTime: "2024-01-15 14:30:22",
          dataCount: "1,256条",
          reportType: "统计分析",
          unit: "全部单位",
          id: "PmMduv",
          timeRange: "2024-01-01 至 2024-03-31",
        },
        {
          reportName: "研发中心资产台账明细",
          generateTime: "2024-01-14 10:15:38",
          dataCount: "342条",
          reportType: "台账明细",
          unit: "研发中心",
          id: "yLmANC",
          timeRange: "2024-01-01 至 2024-01-14",
        },
        {
          reportName: "2023年度固定资产折旧明细",
          generateTime: "2024-01-13 16:45:12",
          dataCount: "2,145条",
          reportType: "财务核算",
          unit: "总部",
          id: "SeyBGr",
          timeRange: "2023-01-01 至 2023-12-31",
        },
        {
          reportName: "2024年1月盘点异常资产汇总",
          generateTime: "2024-01-12 09:20:55",
          dataCount: "28条",
          reportType: "异常追踪",
          unit: "全部单位",
          id: "MNespI",
          timeRange: "2024-01-01 至 2024-01-12",
        },
        {
          reportName: "办公设备资产状态分析",
          generateTime: "2024-01-11 11:35:47",
          dataCount: "876条",
          reportType: "统计分析",
          unit: "全部单位",
          id: "bjCmfI",
          timeRange: "2024-01-01 至 2024-01-11",
        },
        {
          reportName: "生产部资产流向追踪报表",
          generateTime: "2024-01-10 15:12:33",
          dataCount: "523条",
          reportType: "统计分析",
          unit: "生产部",
          id: "JcQqLY",
          timeRange: "2023-12-01 至 2024-01-10",
        },
        {
          reportName: "2023年资产增减变动表",
          generateTime: "2024-01-09 13:28:19",
          dataCount: "1,987条",
          reportType: "财务核算",
          unit: "全部单位",
          id: "mItXog",
          timeRange: "2023-01-01 至 2023-12-31",
        },
        {
          reportName: "市场部闲置资产统计",
          generateTime: "2024-01-08 10:55:42",
          dataCount: "67条",
          reportType: "统计分析",
          unit: "市场部",
          id: "oAxNeB",
          timeRange: "2024-01-01 至 2024-01-08",
        },
        {
          reportName: "2024年资产价值汇总表",
          generateTime: "2024-01-07 14:18:26",
          dataCount: "3,421条",
          reportType: "财务核算",
          unit: "全部单位",
          id: "guMvTU",
          timeRange: "2024-01-01 至 2024-01-07",
        },
        {
          reportName: "电子设备类资产分类统计",
          generateTime: "2024-01-06 16:42:51",
          dataCount: "1,156条",
          reportType: "统计分析",
          unit: "全部单位",
          id: "tFQVrZ",
          timeRange: "2023-01-01 至 2024-01-06",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 10,
      table1Selected: [],
      table1SortField: "",
      table1SortType: "",
      table1CustomData: {
        reportType: {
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
              tagName: "统计分析",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "统计分析",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "台账明细",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "台账明细",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "财务核算",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "财务核算",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "异常追踪",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "异常追踪",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "自定义",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "自定义",
            },
          ],
        },
      },
      cardList1List: [
        {
          image_1: "8293837581582374.png",
          text_3: "展示资产在各单位、各部门的分布情况，包括数量分布和金额分布",
          text_2: "资产分布统计报表",
          text_5: "156次",
          tag_1: "统计分析",
          text_7: "2024-01-15",
        },
        {
          image_1: "8293837839532070.png",
          text_3: "统计各状态资产数量，分析资产利用率，为资产优化配置提供依据",
          text_2: "资产状态统计报表",
          text_5: "142次",
          tag_1: "统计分析",
          text_7: "2024-01-14",
        },
        {
          image_1: "8293837581582374.png",
          text_3: "按资产类别统计数量、原值、净值、折旧等信息，分析资产结构",
          text_2: "资产分类统计报表",
          text_5: "128次",
          tag_1: "统计分析",
          text_7: "2024-01-13",
        },
        {
          image_1: "8293837839532070.png",
          text_3: "导出完整资产台账，包括所有资产的详细信息，符合财务核算要求",
          text_2: "资产台账报表",
          text_5: "98次",
          tag_1: "台账明细",
          text_7: "2024-01-12",
        },
        {
          image_1: "8293837581582374.png",
          text_3:
            "汇总展示盘点发现的盘盈、盘亏、异常资产情况，分析盘点差异原因",
          text_2: "盘点异常报表",
          text_5: "76次",
          tag_1: "异常追踪",
          text_7: "2024-01-11",
        },
        {
          image_1: "8293837839532070.png",
          text_3: "生成固定资产折旧明细表，支持按会计期间导出",
          text_2: "固定资产折旧明细表",
          text_5: "112次",
          tag_1: "财务核算",
          text_7: "2024-01-10",
        },
        {
          image_1: "8293837581582374.png",
          text_3: "记录资产的增加、减少及变动情况，符合财务管理规范",
          text_2: "资产增减变动表",
          text_5: "89次",
          tag_1: "财务核算",
          text_7: "2024-01-09",
        },
        {
          image_1: "8293837839532070.png",
          text_3: "追踪资产的流转路径，包括领用、归还、调拨、支出等全流程",
          text_2: "资产流向分析报表",
          text_5: "67次",
          tag_1: "统计分析",
          text_7: "2024-01-08",
        },
        {
          image_1: "8293837581582374.png",
          text_3: "统计资产的原值、累计折旧、净值等财务指标",
          text_2: "资产价值统计表",
          text_5: "94次",
          tag_1: "财务核算",
          text_7: "2024-01-07",
        },
      ],
      cardList1PageNumber: 1,
      cardList1PageSize: 9,
      cardList1Total: 9,
    };
  },
  created() {},
  watch: {
    dialog1Flag(val) {
      if (!val) {
        this.$refs.form_1.resetFields();
      }
    },
    dialog2Flag(val) {
      if (!val) {
        this.$refs.form_2.resetFields();
      }
    },
    dialog3Flag(val) {
      if (!val) {
        this.$refs.form_3.resetFields();
      }
    },
  },
  mounted() {},
  methods: {
    cardList1Mounted() {},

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
    .flex_9 {
      align-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
      align-items: flex-start;
      flex-wrap: wrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .text_8 {
        margin: 0px 0px 20px 0px;
        color: #303133;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 18px;
        font-weight: bold;
      }
      .text_9 {
        margin: 0px 0px 20px 0px;
        color: #606266;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 14px;
      }
    }
    .card_2 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .normal_3 {
        padding: 15px 0;
        box-sizing: border-box;
        .radio_1 {
          box-sizing: border-box;
        }
      }
    }
    .card_3 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .search_1 {
        width: 100%;
        padding: 15px 15px 0px 0px;
        background-color: #fff;
        box-sizing: border-box;
        :deep(.date_range_picker_1) {
          box-sizing: border-box;
        }
        .select_1 {
          box-sizing: border-box;
        }
        .select_2 {
          box-sizing: border-box;
        }
      }
    }
    .card_4 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .card_list_1 {
        width: 100%;
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
        position: relative;
        .normal_4 {
          width: 100%;
          padding: 20px;
          box-sizing: border-box;
          border-radius: 10px;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          .flex_1 {
            margin: 0px 0px 15px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 15px;
            justify-content: space-between;
            .image_1 {
              width: 40px;
              box-sizing: border-box;
              height: 40px;
            }
            .tag_1 {
              box-sizing: border-box;
              display: inline-flex;
            }
          }
          .flex_2 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .text_2 {
              font-size: 16px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
          .flex_3 {
            margin: 0px 0px 10px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 10px;
            justify-content: flex-start;
            .text_3 {
              font-size: 13px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
          .flex_4 {
            padding: 15px 0px 0px 0px;
            margin: 15px 0px 0px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            padding-top: 15px;
            border-top: 1px solid #e4e7ed;
            justify-content: space-between;
            margin-top: 15px;
            .flex_5 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .text_4 {
                font-size: 12px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_5 {
                font-size: 12px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
            .flex_6 {
              box-sizing: border-box;
              align-items: center;
              flex-wrap: nowrap;
              justify-content: flex-start;
              display: flex;
              .text_6 {
                font-size: 12px;
                box-sizing: border-box;
                color: #909399;
                display: flex;
              }
              .text_7 {
                font-size: 12px;
                box-sizing: border-box;
                color: #303133;
                display: flex;
              }
            }
          }
          .flex_7 {
            margin: 15px 0px 0px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            justify-content: flex-end;
            margin-top: 15px;
            .button_1 {
              box-sizing: border-box;
              margin-left: 0px;
            }
            .button_2 {
              box-sizing: border-box;
              margin-left: 10px;
            }
          }
        }
      }
    }
    .card_5 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      .table_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
    }
    .card_6 {
      margin: 0px 0px 20px 0px;
      box-sizing: border-box;
      margin-bottom: 20px;
      height: 600px;
      .flex_8 {
        flex-wrap: nowrap;
        flex-direction: column;
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        height: 100%;
        .normal_5 {
          overflow-x: auto;
          box-sizing: border-box;
          overflow-y: auto;
          overflow: auto;
          flex: 1;
          .normal_6 {
            margin: 0px 0px 20px 0px;
            box-sizing: border-box;
            margin-bottom: 20px;
            .tabs_1 {
              box-sizing: border-box;
            }
          }
          .normal_7 {
            width: 100%;
            box-sizing: border-box;
            .table_2 {
              padding: 0px 0px 0px 0px;
              box-sizing: border-box;
            }
          }
          .normal_8 {
            margin: 30px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 30px;
            .custom_1 {
              width: 100%;
              overflow-x: hidden;
              box-sizing: border-box;
              overflow-y: hidden;
              height: 350px;
            }
          }
        }
      }
    }
  }
}
.dialog_1 {
  width: 800px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_range_picker_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_5 {
      width: 50%;
      box-sizing: border-box;
    }
    .switch_1 {
      width: 50%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 900px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .checkbox_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_7 {
      width: 50%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 600px;
  box-sizing: border-box;
  .form_3 {
    box-sizing: border-box;
    .radio_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .switch_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
