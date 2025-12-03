<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_28" ref="flex_28" class="flex_28">
        <text-component
          id="text_54"
          ref="text_54"
          class="text_54"
          text="资产使用管理"
        />
        <text-component
          id="text_55"
          ref="text_55"
          class="text_55"
          text="管理资产使用过程中的各类场景，包括领用、归还、调拨、维修、变动等，实现资产全生命周期管理"
        />
      </flex-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <normal-component id="normal_3" ref="normal_3" class="normal_3">
          <flex-component id="flex_2" ref="flex_2" class="flex_2">
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="资产总数"
              />
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
                <text-component
                  id="text_3"
                  ref="text_3"
                  class="text_3"
                  text="1258"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="statisticsIcon1"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <flex-component id="flex_3" ref="flex_3" class="flex_3">
            <normal-component id="normal_7" ref="normal_7" class="normal_7">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="使用中"
              />
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
                <text-component
                  id="text_5"
                  ref="text_5"
                  class="text_5"
                  text="856"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="statisticsIcon2"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_9" ref="normal_9" class="normal_9">
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <normal-component id="normal_10" ref="normal_10" class="normal_10">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="闲置"
              />
              <normal-component
                id="normal_11"
                ref="normal_11"
                class="normal_11"
              >
                <text-component
                  id="text_7"
                  ref="text_7"
                  class="text_7"
                  text="325"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="statisticsIcon1"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_12" ref="normal_12" class="normal_12">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <normal-component id="normal_13" ref="normal_13" class="normal_13">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="维修中"
              />
              <normal-component
                id="normal_14"
                ref="normal_14"
                class="normal_14"
              >
                <text-component
                  id="text_9"
                  ref="text_9"
                  class="text_9"
                  text="77"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="statisticsIcon2"
            />
          </flex-component>
        </normal-component>
        <normal-component id="normal_15" ref="normal_15" class="normal_15">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <normal-component id="normal_16" ref="normal_16" class="normal_16">
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="总价值（万元）"
              />
              <normal-component
                id="normal_17"
                ref="normal_17"
                class="normal_17"
              >
                <text-component
                  id="text_11"
                  ref="text_11"
                  class="text_11"
                  text="5620"
                />
              </normal-component>
            </normal-component>
            <image-component
              id="image_5"
              ref="image_5"
              class="image_5"
              fit=""
              src="statisticsIcon1"
            />
          </flex-component>
        </normal-component>
      </flex-component>
      <div id="search_1" class="search_1 search-render-box">
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 资产状态 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 200px"
            placeholder="请选择资产状态"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 资产类别 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 200px"
            placeholder="请选择资产类别"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 使用部门 </span>
          <select-component
            ref="select_3"
            id="select_3"
            class="select_3"
            style="width: 200px"
            placeholder="请选择使用部门"
            :compReadonly="false"
            v-model="modelOption.select_3"
            :optionItem="select3OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 关键词 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入资产名称或编号"
            style="width: 250px"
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
      <card-component
        id="card_2"
        class="card_2"
        shadow="always"
        title="批量操作"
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
            max-height="380"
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
              minWidth="140"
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
              prop="category"
              label="类别"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="specification"
              label="规格型号"
              width=""
              minWidth="150"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="status"
              label="状态"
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
            <el-table-column
              prop="userName"
              label="使用人"
              width=""
              minWidth="100"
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
              prop="originalValue"
              label="原值（元）"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="netValue"
              label="净值（元）"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <!-- 操作列 -->
            <el-table-column
              fixed="right"
              label="操作"
              type="operateButton"
              width="566"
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
                    buttonText="领用"
                  />
                  <button-component
                    icon=""
                    type="success"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="归还"
                  />
                  <button-component
                    icon=""
                    type="warning"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="调拨"
                  />
                  <button-component
                    icon=""
                    type="danger"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="维修"
                  />
                  <button-component
                    icon=""
                    type="info"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="变动"
                  />
                  <button-component
                    icon=""
                    type="primary"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="查看卡片"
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
            type="primary"
            icon="Edit"
            compSize="default"
            buttonText="批量领用"
          />
          <button-component
            type="success"
            icon="Finished"
            compSize="default"
            buttonText="批量归还"
          />
          <button-component
            type="warning"
            icon="Sort"
            compSize="default"
            buttonText="批量调度"
          />
          <button-component
            type="danger"
            icon="Download"
            compSize="default"
            buttonText="导出数据"
          />
        </template>
      </card-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="600px"
        title="领用审批"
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
              label="申请人"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入申请人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入申请人"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="申请资产"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择申请资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择申请资产"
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
              label="领用原因"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入领用原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入领用原因"
                  rows="4"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_1"
              id="date_time_picker_1"
              class="date_time_picker_1"
              label-width="140px"
              label="申请时间"
              prop="date_time_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择申请时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择申请时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_2"
        class="dialog_2"
        width="600px"
        title="归还登记"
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
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="归还资产"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择归还资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择归还资产"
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
              label="归还日期"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择归还日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择归还日期"
                  :editable="true"
                  v-model="modelOption.date_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_1"
              id="radio_1"
              class="radio_1"
              label-width="140px"
              label="资产状态"
              prop="radio_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择资产状态',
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
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="归还说明"
              prop="textarea_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入归还说明"
                  rows="4"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="700px"
        title="资产调拨"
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
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="调拨资产"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择调拨资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择调拨资产"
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
              label="调出部门"
              prop="select_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择调出部门',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择调出部门"
                  :compReadonly="false"
                  v-model="modelOption.select_7"
                  :optionItem="select7OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_8"
              id="select_8"
              class="select_8"
              label-width="140px"
              label="调入部门"
              prop="select_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择调入部门',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择调入部门"
                  :compReadonly="false"
                  v-model="modelOption.select_8"
                  :optionItem="select8OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="调拨原因"
              prop="textarea_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入调拨原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入调拨原因"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_2"
              id="date_picker_2"
              class="date_picker_2"
              label-width="140px"
              label="调拨日期"
              prop="date_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择调拨日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择调拨日期"
                  :editable="true"
                  v-model="modelOption.date_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="交接人"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入交接人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入交接人"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="附件"
              prop="file_upload_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-button-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  buttonType="primary"
                  :plain="true"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="700px"
        title="维修登记"
        v-model:dialogVisible="dialog4Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_4"
          class="form_4 form-render-box"
          ref="form_4"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="select_9"
              id="select_9"
              class="select_9"
              label-width="160px"
              label="维修资产"
              prop="select_9"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择维修资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择维修资产"
                  :compReadonly="false"
                  v-model="modelOption.select_9"
                  :optionItem="select9OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_4"
              id="textarea_4"
              class="textarea_4"
              label-width="160px"
              label="故障描述"
              prop="textarea_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入故障描述',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入故障描述"
                  v-model="modelOption.textarea_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_5"
              id="textarea_5"
              class="textarea_5"
              label-width="160px"
              label="维修内容"
              prop="textarea_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入维修内容',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入维修内容"
                  v-model="modelOption.textarea_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_10"
              id="select_10"
              class="select_10"
              label-width="160px"
              label="维修方式"
              prop="select_10"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择维修方式',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择维修方式"
                  :compReadonly="false"
                  v-model="modelOption.select_10"
                  :optionItem="select10OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="160px"
              label="维修厂商"
              prop="input_4"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入维修厂商"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="160px"
              label="维修费用（元）"
              prop="input_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入维修费用"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_2"
              id="date_time_picker_2"
              class="date_time_picker_2"
              label-width="160px"
              label="维修开始时间"
              prop="date_time_picker_2"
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
                  v-model="modelOption.date_time_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_3"
              id="date_time_picker_3"
              class="date_time_picker_3"
              label-width="160px"
              label="预计完成时间"
              prop="date_time_picker_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择预计完成时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_3"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_5"
        class="dialog_5"
        width="600px"
        title="维修完成"
        v-model:dialogVisible="dialog5Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_5"
          class="form_5 form-render-box"
          ref="form_5"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="164px"
              label="实际维修费用（元）"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入实际维修费用',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入实际维修费用"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_time_picker_4"
              id="date_time_picker_4"
              class="date_time_picker_4"
              label-width="164px"
              label="实际完成时间"
              prop="date_time_picker_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择实际完成时间',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-time-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择实际完成时间"
                  :editable="true"
                  v-model="modelOption.date_time_picker_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_2"
              id="radio_2"
              class="radio_2"
              label-width="164px"
              label="维修结果"
              prop="radio_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择维修结果',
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
              ref="textarea_6"
              id="textarea_6"
              class="textarea_6"
              label-width="164px"
              label="维修说明"
              prop="textarea_6"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入维修说明"
                  rows="4"
                  v-model="modelOption.textarea_6"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_6"
        class="dialog_6"
        width="800px"
        title="变动登记"
        v-model:dialogVisible="dialog6Flag"
      >
        <!-- 表单组件 -->
        <web-form-component
          id="form_6"
          class="form_6 form-render-box"
          ref="form_6"
          :modelOption="modelOption"
        >
          <template v-slot="{ formDisabled, formReadonly }">
            <web-form-item-component
              ref="select_11"
              id="select_11"
              class="select_11"
              label-width="140px"
              label="变动资产"
              prop="select_11"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择变动资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择变动资产"
                  :compReadonly="false"
                  v-model="modelOption.select_11"
                  :optionItem="select11OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_12"
              id="select_12"
              class="select_12"
              label-width="140px"
              label="变动类型"
              prop="select_12"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择变动类型',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择变动类型"
                  :compReadonly="false"
                  v-model="modelOption.select_12"
                  :optionItem="select12OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_3"
              id="date_picker_3"
              class="date_picker_3"
              label-width="140px"
              label="变动日期"
              prop="date_picker_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择变动日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择变动日期"
                  :editable="true"
                  v-model="modelOption.date_picker_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_7"
              id="textarea_7"
              class="textarea_7"
              label-width="140px"
              label="变动原因"
              prop="textarea_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入变动原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入变动原因"
                  v-model="modelOption.textarea_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_8"
              id="textarea_8"
              class="textarea_8"
              label-width="140px"
              label="变动前信息"
              prop="textarea_8"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入变动前信息"
                  rows="2"
                  v-model="modelOption.textarea_8"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_9"
              id="textarea_9"
              class="textarea_9"
              label-width="140px"
              label="变动后信息"
              prop="textarea_9"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入变动后信息"
                  rows="2"
                  v-model="modelOption.textarea_9"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_2"
              id="file_upload_2"
              class="file_upload_2"
              label-width="140px"
              label="附件"
              prop="file_upload_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-button-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  buttonType="primary"
                  :plain="true"
                  :limitNumber="5"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_2"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_7"
        class="dialog_7"
        width="900px"
        title="资产卡片"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog7Flag"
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
          <el-tab-pane name="Vqecic" label="基础信息">
            <template v-if="tabs1ActiveName === 'Vqecic'">
              <descriptions-component
                id="descriptions_1"
                class="descriptions_1"
                title="资产基础信息"
                :column="2"
                :descriptionsItem="descriptions1DescriptionsItem"
                :descriptionsData="descriptions1DescriptionsData"
              />
            </template>
          </el-tab-pane>
          <el-tab-pane name="Tmcusg" label="价值信息">
            <template v-if="tabs1ActiveName === 'Tmcusg'">
              <descriptions-component
                id="descriptions_2"
                class="descriptions_2"
                title="资产价值信息"
                :column="2"
                :descriptionsItem="descriptions2DescriptionsItem"
                :descriptionsData="descriptions2DescriptionsData"
              />
            </template>
          </el-tab-pane>
          <el-tab-pane name="Ydfgjh" label="使用信息">
            <template v-if="tabs1ActiveName === 'Ydfgjh'">
              <descriptions-component
                id="descriptions_3"
                class="descriptions_3"
                title="资产使用信息"
                :column="2"
                :descriptionsItem="descriptions3DescriptionsItem"
                :descriptionsData="descriptions3DescriptionsData"
              />
            </template>
          </el-tab-pane>
          <el-tab-pane name="Dqhmmu" label="维修记录">
            <template v-if="tabs1ActiveName === 'Dqhmmu'">
              <normal-component
                id="normal_19"
                ref="normal_19"
                class="normal_19"
              >
                <normal-component
                  id="normal_20"
                  ref="normal_20"
                  class="normal_20"
                >
                  <flex-component id="flex_7" ref="flex_7" class="flex_7">
                    <text-component
                      id="text_12"
                      ref="text_12"
                      class="text_12"
                      text="维修时间："
                    />
                    <text-component
                      id="text_13"
                      ref="text_13"
                      class="text_13"
                      text="2024-08-15 至 2024-08-18"
                    />
                  </flex-component>
                  <flex-component id="flex_8" ref="flex_8" class="flex_8">
                    <text-component
                      id="text_14"
                      ref="text_14"
                      class="text_14"
                      text="故障描述："
                    />
                    <text-component
                      id="text_15"
                      ref="text_15"
                      class="text_15"
                      text="电池续航时间明显缩短，充电速度变慢"
                    />
                  </flex-component>
                  <flex-component id="flex_9" ref="flex_9" class="flex_9">
                    <text-component
                      id="text_16"
                      ref="text_16"
                      class="text_16"
                      text="维修内容："
                    />
                    <text-component
                      id="text_17"
                      ref="text_17"
                      class="text_17"
                      text="更换电池"
                    />
                  </flex-component>
                  <flex-component id="flex_10" ref="flex_10" class="flex_10">
                    <text-component
                      id="text_18"
                      ref="text_18"
                      class="text_18"
                      text="维修费用："
                    />
                    <text-component
                      id="text_19"
                      ref="text_19"
                      class="text_19"
                      text="800元"
                    />
                  </flex-component>
                </normal-component>
                <normal-component
                  id="normal_21"
                  ref="normal_21"
                  class="normal_21"
                >
                  <flex-component id="flex_11" ref="flex_11" class="flex_11">
                    <text-component
                      id="text_20"
                      ref="text_20"
                      class="text_20"
                      text="维修时间："
                    />
                    <text-component
                      id="text_21"
                      ref="text_21"
                      class="text_21"
                      text="2024-05-10 至 2024-05-11"
                    />
                  </flex-component>
                  <flex-component id="flex_12" ref="flex_12" class="flex_12">
                    <text-component
                      id="text_22"
                      ref="text_22"
                      class="text_22"
                      text="故障描述："
                    />
                    <text-component
                      id="text_23"
                      ref="text_23"
                      class="text_23"
                      text="散热风扇异响"
                    />
                  </flex-component>
                  <flex-component id="flex_13" ref="flex_13" class="flex_13">
                    <text-component
                      id="text_24"
                      ref="text_24"
                      class="text_24"
                      text="维修内容："
                    />
                    <text-component
                      id="text_25"
                      ref="text_25"
                      class="text_25"
                      text="清理散热风扇，更换导热硅脂"
                    />
                  </flex-component>
                  <flex-component id="flex_14" ref="flex_14" class="flex_14">
                    <text-component
                      id="text_26"
                      ref="text_26"
                      class="text_26"
                      text="维修费用："
                    />
                    <text-component
                      id="text_27"
                      ref="text_27"
                      class="text_27"
                      text="200元"
                    />
                  </flex-component>
                </normal-component>
              </normal-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Omfnny" label="变动记录">
            <template v-if="tabs1ActiveName === 'Omfnny'">
              <normal-component
                id="normal_22"
                ref="normal_22"
                class="normal_22"
              >
                <normal-component
                  id="normal_23"
                  ref="normal_23"
                  class="normal_23"
                >
                  <flex-component id="flex_15" ref="flex_15" class="flex_15">
                    <text-component
                      id="text_28"
                      ref="text_28"
                      class="text_28"
                      text="变动时间："
                    />
                    <text-component
                      id="text_29"
                      ref="text_29"
                      class="text_29"
                      text="2024-07-20"
                    />
                  </flex-component>
                  <flex-component id="flex_16" ref="flex_16" class="flex_16">
                    <text-component
                      id="text_30"
                      ref="text_30"
                      class="text_30"
                      text="变动类型："
                    />
                    <text-component
                      id="text_31"
                      ref="text_31"
                      class="text_31"
                      text="部门变动"
                    />
                  </flex-component>
                  <flex-component id="flex_17" ref="flex_17" class="flex_17">
                    <text-component
                      id="text_32"
                      ref="text_32"
                      class="text_32"
                      text="变动原因："
                    />
                    <text-component
                      id="text_33"
                      ref="text_33"
                      class="text_33"
                      text="人员调动"
                    />
                  </flex-component>
                  <flex-component id="flex_18" ref="flex_18" class="flex_18">
                    <text-component
                      id="text_34"
                      ref="text_34"
                      class="text_34"
                      text="变动前："
                    />
                    <text-component
                      id="text_35"
                      ref="text_35"
                      class="text_35"
                      text="市场部"
                    />
                  </flex-component>
                  <flex-component id="flex_19" ref="flex_19" class="flex_19">
                    <text-component
                      id="text_36"
                      ref="text_36"
                      class="text_36"
                      text="变动后："
                    />
                    <text-component
                      id="text_37"
                      ref="text_37"
                      class="text_37"
                      text="技术部"
                    />
                  </flex-component>
                </normal-component>
                <normal-component
                  id="normal_24"
                  ref="normal_24"
                  class="normal_24"
                >
                  <flex-component id="flex_20" ref="flex_20" class="flex_20">
                    <text-component
                      id="text_38"
                      ref="text_38"
                      class="text_38"
                      text="变动时间："
                    />
                    <text-component
                      id="text_39"
                      ref="text_39"
                      class="text_39"
                      text="2024-03-20"
                    />
                  </flex-component>
                  <flex-component id="flex_21" ref="flex_21" class="flex_21">
                    <text-component
                      id="text_40"
                      ref="text_40"
                      class="text_40"
                      text="变动类型："
                    />
                    <text-component
                      id="text_41"
                      ref="text_41"
                      class="text_41"
                      text="状态变动"
                    />
                  </flex-component>
                  <flex-component id="flex_22" ref="flex_22" class="flex_22">
                    <text-component
                      id="text_42"
                      ref="text_42"
                      class="text_42"
                      text="变动原因："
                    />
                    <text-component
                      id="text_43"
                      ref="text_43"
                      class="text_43"
                      text="资产领用"
                    />
                  </flex-component>
                  <flex-component id="flex_23" ref="flex_23" class="flex_23">
                    <text-component
                      id="text_44"
                      ref="text_44"
                      class="text_44"
                      text="变动前："
                    />
                    <text-component
                      id="text_45"
                      ref="text_45"
                      class="text_45"
                      text="闲置"
                    />
                  </flex-component>
                  <flex-component id="flex_24" ref="flex_24" class="flex_24">
                    <text-component
                      id="text_46"
                      ref="text_46"
                      class="text_46"
                      text="变动后："
                    />
                    <text-component
                      id="text_47"
                      ref="text_47"
                      class="text_47"
                      text="使用中"
                    />
                  </flex-component>
                </normal-component>
              </normal-component>
            </template>
          </el-tab-pane>
          <el-tab-pane name="Lvxgsq" label="附件">
            <template v-if="tabs1ActiveName === 'Lvxgsq'">
              <normal-component
                id="normal_25"
                ref="normal_25"
                class="normal_25"
              >
                <flex-component id="flex_25" ref="flex_25" class="flex_25">
                  <image-component
                    id="image_6"
                    ref="image_6"
                    class="image_6"
                    fit=""
                    src="8305631744229411.png"
                  />
                  <normal-component
                    id="normal_26"
                    ref="normal_26"
                    class="normal_26"
                  >
                    <text-component
                      id="text_48"
                      ref="text_48"
                      class="text_48"
                      text="购置发票.pdf"
                    />
                    <text-component
                      id="text_49"
                      ref="text_49"
                      class="text_49"
                      text="2024-03-15 上传"
                    />
                  </normal-component>
                </flex-component>
                <flex-component id="flex_26" ref="flex_26" class="flex_26">
                  <image-component
                    id="image_7"
                    ref="image_7"
                    class="image_7"
                    fit=""
                    src="8305631744229411.png"
                  />
                  <normal-component
                    id="normal_27"
                    ref="normal_27"
                    class="normal_27"
                  >
                    <text-component
                      id="text_50"
                      ref="text_50"
                      class="text_50"
                      text="产品保修卡.jpg"
                    />
                    <text-component
                      id="text_51"
                      ref="text_51"
                      class="text_51"
                      text="2024-03-15 上传"
                    />
                  </normal-component>
                </flex-component>
                <flex-component id="flex_27" ref="flex_27" class="flex_27">
                  <image-component
                    id="image_8"
                    ref="image_8"
                    class="image_8"
                    fit=""
                    src="8305631744229411.png"
                  />
                  <normal-component
                    id="normal_28"
                    ref="normal_28"
                    class="normal_28"
                  >
                    <text-component
                      id="text_52"
                      ref="text_52"
                      class="text_52"
                      text="验收单.pdf"
                    />
                    <text-component
                      id="text_53"
                      ref="text_53"
                      class="text_53"
                      text="2024-03-16 上传"
                    />
                  </normal-component>
                </flex-component>
              </normal-component>
            </template>
          </el-tab-pane>
        </el-tabs>
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./assetManagement";
import mixinConfig from "./assetManagementConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "assetManagement",
  components: {},
  data() {
    return {
      modelOption: {
        date_picker_3: "",
        date_picker_2: "",
        date_picker_1: "",
        input_5: "",
        input_6: "",
        textarea_3: "",
        textarea_4: "",
        textarea_1: "",
        textarea_2: "",
        textarea_7: "",
        textarea_8: "",
        radio_2: "",
        textarea_5: "",
        radio_1: "",
        textarea_6: "",
        textarea_9: "",
        date_time_picker_1: "",
        date_time_picker_2: "",
        date_time_picker_3: "",
        date_time_picker_4: "",
        select_2: "",
        select_1: "",
        select_8: "",
        select_7: "",
        file_upload_1: "[]",
        file_upload_2: "[]",
        select_9: "",
        select_4: "",
        select_3: "",
        select_6: "",
        select_5: "",
        input_1: "",
        input_2: "",
        select_10: "",
        input_3: "",
        select_11: "",
        input_4: "",
        select_12: "",
      },
      dialog7Flag: false,
      tabs1ActiveName: "Vqecic",
      descriptions3DescriptionsData: {
        LianXiDianHua6: "13800138000",
        ShiYongRen2: "张三",
        ShiYongBuMen3: "技术部",
        ShiYongShuoMing7: "日常办公开发使用，注意防水防摔",
        LingYongShiJian4: "2024-03-20",
        ZeRenRen5: "李四",
        DangQianZhuangTai1: "使用中",
      },
      descriptions2DescriptionsData: {
        CanZhiLu7: "5%",
        "YuanZhi（Yuan）1": "12800.00",
        ZheJiuFangShi3: "平均年限法",
        ShiYongNianXian4: "5年",
        "YuJiCanZhi（Yuan）8": "640.00",
        YiShiYongShiJian5: "1年",
        "JingZhi（Yuan）2": "10240.00",
        "LeiJiZheJiu（Yuan）6": "2560.00",
      },
      descriptions1DescriptionsData: {
        ZiChanLeiBie3: "电子设备",
        ZiChanMingCheng2: "笔记本电脑 Dell XPS 15",
        GouZhiRiQi5: "2024-03-15",
        GongYingShang6: "戴尔（中国）有限公司",
        GuiGeXingHao4: "Dell XPS 15 9520",
        XuLieHao7: "SN20240315001",
        CunFangDiDian8: "技术部办公室A座301",
        ZiChanBianHao1: "AS202501001",
      },
      dialog6Flag: false,
      dialog5Flag: false,
      dialog4Flag: false,
      dialog3Flag: false,
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          assetCode: "AS202501001",
          netValue: "10240.00",
          specification: "Dell XPS 15 9520",
          originalValue: "12800.00",
          userName: "张三",
          assetName: "笔记本电脑 Dell XPS 15",
          location: "技术部办公室A座301",
          id: "RfkVoe",
          category: "电子设备",
          department: "技术部",
          status: "使用中",
        },
        {
          assetCode: "AS202501002",
          netValue: "5440.00",
          specification: "联想启天M540",
          originalValue: "6800.00",
          userName: "李四",
          assetName: "台式机 联想启天M540",
          location: "市场部办公室B座205",
          id: "KLDBbg",
          category: "电子设备",
          department: "市场部",
          status: "使用中",
        },
        {
          assetCode: "AS202501003",
          netValue: "1540.00",
          specification: "HP LaserJet Pro M227fdw",
          originalValue: "2200.00",
          userName: "",
          assetName: "打印机 惠普 M227fdw",
          location: "行政部仓库",
          id: "XENPGC",
          category: "办公设备",
          department: "",
          status: "闲置",
        },
        {
          assetCode: "AS202501004",
          netValue: "2800.00",
          specification: "人体工学办公椅+升降桌",
          originalValue: "3500.00",
          userName: "王五",
          assetName: "办公桌椅套装",
          location: "财务部办公室C座102",
          id: "qPYFsL",
          category: "办公设备",
          department: "财务部",
          status: "使用中",
        },
        {
          assetCode: "AS202501005",
          netValue: "5950.00",
          specification: "Epson EB-C760X",
          originalValue: "8500.00",
          userName: "",
          assetName: "投影仪 爱普生EB-C760X",
          location: "维修中心",
          id: "qfJSEA",
          category: "电子设备",
          department: "行政部",
          status: "维修中",
        },
        {
          assetCode: "AS202501006",
          netValue: "36000.00",
          specification: "Dell PowerEdge R740",
          originalValue: "45000.00",
          userName: "赵六",
          assetName: "服务器 Dell PowerEdge R740",
          location: "机房A区",
          id: "bhvept",
          category: "电子设备",
          department: "技术部",
          status: "使用中",
        },
        {
          assetCode: "AS202501007",
          netValue: "9600.00",
          specification: "Canon iR2625i",
          originalValue: "12000.00",
          userName: "",
          assetName: "复印机 佳能iR2625i",
          location: "行政部办公区",
          id: "SWCnxQ",
          category: "办公设备",
          department: "行政部",
          status: "使用中",
        },
        {
          assetCode: "AS202501008",
          netValue: "7040.00",
          specification: "实木会议桌 3米×1.2米",
          originalValue: "8800.00",
          userName: "",
          assetName: "会议桌",
          location: "大会议室",
          id: "gVqWZD",
          category: "办公设备",
          department: "行政部",
          status: "使用中",
        },
        {
          assetCode: "AS202501009",
          netValue: "2940.00",
          specification: "Fujitsu fi-7160",
          originalValue: "4200.00",
          userName: "",
          assetName: "扫描仪 富士通fi-7160",
          location: "行政部仓库",
          id: "zKUHRL",
          category: "办公设备",
          department: "",
          status: "闲置",
        },
        {
          assetCode: "AS202501010",
          netValue: "22400.00",
          specification: "格力GMV-H180WL/A",
          originalValue: "28000.00",
          userName: "",
          assetName: "空调 格力中央空调",
          location: "办公大楼",
          id: "JOqsWt",
          category: "其他",
          department: "行政部",
          status: "使用中",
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
    dialog6Flag(val) {
      if (!val) {
        this.$refs.form_6.resetFields();
      }
    },
    dialog5Flag(val) {
      if (!val) {
        this.$refs.form_5.resetFields();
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
    dialog4Flag(val) {
      if (!val) {
        this.$refs.form_4.resetFields();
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
    .flex_28 {
      align-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
      align-items: flex-start;
      flex-wrap: wrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .text_54 {
        margin: 0px 0px 20px 0px;
        color: #303133;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 18px;
        font-weight: bold;
      }
      .text_55 {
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
      gap: 2%;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 20px;
      justify-content: flex-start;
      .normal_3 {
        width: 18%;
        padding: 20px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        .flex_2 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_4 {
            box-sizing: border-box;
            .text_2 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .normal_5 {
              margin: 10px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 10px;
              .text_3 {
                font-size: 28px;
                box-sizing: border-box;
                color: #409eff;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_1 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
      }
      .normal_6 {
        width: 18%;
        padding: 20px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        .flex_3 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_7 {
            box-sizing: border-box;
            .text_4 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .normal_8 {
              margin: 10px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 10px;
              .text_5 {
                font-size: 28px;
                box-sizing: border-box;
                color: #67c23a;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_2 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
      }
      .normal_9 {
        width: 18%;
        padding: 20px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        .flex_4 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_10 {
            box-sizing: border-box;
            .text_6 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .normal_11 {
              margin: 10px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 10px;
              .text_7 {
                font-size: 28px;
                box-sizing: border-box;
                color: #909399;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_3 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
      }
      .normal_12 {
        width: 18%;
        padding: 20px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #fffaf0, #fff3e0);
        .flex_5 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_13 {
            box-sizing: border-box;
            .text_8 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .normal_14 {
              margin: 10px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 10px;
              .text_9 {
                font-size: 28px;
                box-sizing: border-box;
                color: #e6a23c;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_4 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
      }
      .normal_15 {
        width: 18%;
        padding: 20px;
        box-sizing: border-box;
        border-radius: 8px;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        .flex_6 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: space-between;
          display: flex;
          .normal_16 {
            box-sizing: border-box;
            .text_10 {
              font-size: 14px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
            .normal_17 {
              margin: 10px 0px 0px 0px;
              box-sizing: border-box;
              margin-top: 10px;
              .text_11 {
                font-size: 28px;
                box-sizing: border-box;
                color: #303133;
                font-weight: bold;
                display: flex;
              }
            }
          }
          .image_5 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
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
      .select_3 {
        box-sizing: border-box;
      }
      .input_1 {
        box-sizing: border-box;
      }
    }
    .card_2 {
      box-sizing: border-box;
      height: calc(100% - 310px);
      .table_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
    }
  }
}
.dialog_1 {
  width: 600px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_time_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 600px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 700px;
  box-sizing: border-box;
  .form_3 {
    box-sizing: border-box;
    .select_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_7 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_8 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_4 {
  width: 700px;
  box-sizing: border-box;
  .form_4 {
    box-sizing: border-box;
    .select_9 {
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
    .select_10 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_5 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_time_picker_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_time_picker_3 {
      width: 50%;
      box-sizing: border-box;
    }
  }
}
.dialog_5 {
  width: 600px;
  box-sizing: border-box;
  .form_5 {
    box-sizing: border-box;
    .input_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_time_picker_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_6 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_6 {
  width: 800px;
  box-sizing: border-box;
  .form_6 {
    box-sizing: border-box;
    .select_11 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_12 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_7 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_8 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_9 {
      width: 100%;
      box-sizing: border-box;
    }
    .file_upload_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_7 {
  width: 900px;
  box-sizing: border-box;
  .tabs_1 {
    box-sizing: border-box;
    .descriptions_1 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .descriptions_2 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .descriptions_3 {
      padding: 0px 0px 0px 0px;
      box-sizing: border-box;
    }
    .normal_19 {
      padding: 20px 0;
      box-sizing: border-box;
      .normal_20 {
        border: 1px solid #e4e7ed;
        padding: 15px;
        margin: 0px 0px 15px 0px;
        border-radius: 4px;
        background: #fafafa;
        box-sizing: border-box;
        margin-bottom: 15px;
        .flex_7 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_12 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_13 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_8 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_14 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_15 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_9 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_16 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_17 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_10 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_18 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_19 {
            margin: 0px 0px 0px 10px;
            color: #f56c6c;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
      .normal_21 {
        border: 1px solid #e4e7ed;
        padding: 15px;
        box-sizing: border-box;
        border-radius: 4px;
        background: #fafafa;
        .flex_11 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_20 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_21 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_12 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_22 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_23 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_13 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_24 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_25 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_14 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_26 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_27 {
            margin: 0px 0px 0px 10px;
            color: #f56c6c;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
    }
    .normal_22 {
      padding: 20px 0;
      box-sizing: border-box;
      .normal_23 {
        border: 1px solid #e4e7ed;
        padding: 15px;
        margin: 0px 0px 15px 0px;
        border-radius: 4px;
        background: #fafafa;
        box-sizing: border-box;
        margin-bottom: 15px;
        .flex_15 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_28 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_29 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_16 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_30 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_31 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_17 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_32 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_33 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_18 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_34 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_35 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_19 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_36 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_37 {
            margin: 0px 0px 0px 10px;
            color: #67c23a;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
      .normal_24 {
        border: 1px solid #e4e7ed;
        padding: 15px;
        box-sizing: border-box;
        border-radius: 4px;
        background: #fafafa;
        .flex_20 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_38 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_39 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_21 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_40 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_41 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_22 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_42 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_43 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_23 {
          margin: 0px 0px 10px 0px;
          align-items: center;
          flex-wrap: nowrap;
          display: flex;
          box-sizing: border-box;
          margin-bottom: 10px;
          justify-content: flex-start;
          .text_44 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_45 {
            margin: 0px 0px 0px 10px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
        .flex_24 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .text_46 {
            font-size: 14px;
            box-sizing: border-box;
            color: #303133;
            font-weight: bold;
            display: flex;
          }
          .text_47 {
            margin: 0px 0px 0px 10px;
            color: #67c23a;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
    }
    .normal_25 {
      padding: 20px 0;
      box-sizing: border-box;
      .flex_25 {
        margin: 0px 0px 15px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 15px;
        justify-content: flex-start;
        .image_6 {
          margin-right: 15px;
          width: 60px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 60px;
        }
        .normal_26 {
          box-sizing: border-box;
          .text_48 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 5px;
          }
          .text_49 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
      }
      .flex_26 {
        margin: 0px 0px 15px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 15px;
        justify-content: flex-start;
        .image_7 {
          margin-right: 15px;
          width: 60px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 60px;
        }
        .normal_27 {
          box-sizing: border-box;
          .text_50 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 5px;
          }
          .text_51 {
            font-size: 12px;
            box-sizing: border-box;
            color: #909399;
            display: block;
          }
        }
      }
      .flex_27 {
        box-sizing: border-box;
        align-items: center;
        flex-wrap: nowrap;
        justify-content: flex-start;
        display: flex;
        .image_8 {
          margin-right: 15px;
          width: 60px;
          margin: 0px 15px 0px 0px;
          box-sizing: border-box;
          height: 60px;
        }
        .normal_28 {
          box-sizing: border-box;
          .text_52 {
            margin: 0px 0px 5px 0px;
            color: #303133;
            display: block;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 5px;
          }
          .text_53 {
            font-size: 12px;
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
