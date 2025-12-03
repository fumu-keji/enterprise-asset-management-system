<template>
  <div id="page_1" class="page_1">
    <flex-component id="flex_1" ref="flex_1" class="flex_1">
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <text-component
            id="text_1"
            ref="text_1"
            class="text_1"
            text=" 资产收入管理 "
          />
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <input-component
              ref="input_1"
              id="input_1"
              class="input_1"
              placeholder="请输入收入编号/资产名称搜索"
              v-model="modelOption.input_1"
            />
            <button-component
              id="button_1"
              ref="button_1"
              class="button_1"
              buttonText="新增收入"
            />
          </flex-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="8293837581582374.png"
            />
            <flex-component id="flex_7" ref="flex_7" class="flex_7">
              <text-component
                id="text_2"
                ref="text_2"
                class="text_2"
                text="本月收入资产数"
              />
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="156"
              />
            </flex-component>
          </flex-component>
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
            <flex-component id="flex_9" ref="flex_9" class="flex_9">
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="本月收入总额"
              />
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="¥2,845,600"
              />
            </flex-component>
          </flex-component>
          <flex-component id="flex_10" ref="flex_10" class="flex_10">
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837581582374.png"
            />
            <flex-component id="flex_11" ref="flex_11" class="flex_11">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="待确认数量"
              />
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="23"
              />
            </flex-component>
          </flex-component>
          <flex-component id="flex_12" ref="flex_12" class="flex_12">
            <image-component
              id="image_4"
              ref="image_4"
              class="image_4"
              fit=""
              src="8293837839532070.png"
            />
            <flex-component id="flex_13" ref="flex_13" class="flex_13">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="资产卡片生成数"
              />
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="133"
              />
            </flex-component>
          </flex-component>
        </flex-component>
        <normal-component id="normal_1" ref="normal_1" class="normal_1">
          <div id="search_1" class="search_1 search-render-box">
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 收入类型 </span>
              <select-component
                ref="select_1"
                id="select_1"
                class="select_1"
                style="width: 200px"
                placeholder="请选择收入类型"
                :compReadonly="false"
                v-model="modelOption.select_1"
                :optionItem="select1OptionItemsList"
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
              <span class="search-label" style="width: 75px"> 经办人 </span>
              <input-component
                ref="input_2"
                id="input_2"
                class="input_2"
                placeholder="请输入经办人"
                style="width: 200px"
                v-model="modelOption.input_2"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 75px"> 状态 </span>
              <select-component
                ref="select_2"
                id="select_2"
                class="select_2"
                style="width: 200px"
                placeholder="请选择状态"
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
              max-height="510"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="incomeNo"
                label="收入编号"
                width=""
                minWidth="180"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="incomeType"
                label="收入类型"
                width=""
                minWidth="140"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
                <template #default="scope">
                  <component
                    :is="$tableUtils.setTableColumnCompName('tagText')"
                    :style="$tableUtils.setConfigureComponentStyle('center')"
                    :configObject="table1CustomData.incomeType.configData"
                    :filterArray="table1CustomData.incomeType.filterData"
                    :columnValue="scope.row.incomeType"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="assetName"
                label="资产名称"
                width=""
                minWidth="200"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="quantity"
                label="数量"
                width=""
                minWidth="100"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="amount"
                label="金额(元)"
                width=""
                minWidth="140"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="handler"
                label="经办人"
                width=""
                minWidth="120"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="createTime"
                label="录入时间"
                width=""
                minWidth="180"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="status"
                label="状态"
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
                width="272"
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
                      buttonText="查看"
                    />
                    <button-component
                      icon=""
                      type="success"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="编辑"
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
        </normal-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="800px"
        title="采购入库"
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
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="采购订单"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入采购订单',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入采购订单号"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="资产名称"
              prop="input_4"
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
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="资产类别"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择资产类别',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择资产类别"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="数量"
              prop="input_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入数量',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入数量"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="单价"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入单价',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入单价"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="供应商"
              prop="input_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入供应商',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入供应商名称"
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_1"
              id="date_picker_1"
              class="date_picker_1"
              label-width="140px"
              label="入库日期"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择入库日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择入库日期"
                  :editable="true"
                  v-model="modelOption.date_picker_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_8"
              id="input_8"
              class="input_8"
              label-width="140px"
              label="预算关联"
              prop="input_8"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入预算编号"
                  v-model="modelOption.input_8"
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
        id="dialog_2"
        class="dialog_2"
        width="800px"
        title="在建工程转固"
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
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="在建工程项目"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择在建工程项目',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择项目"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_2"
              id="date_picker_2"
              class="date_picker_2"
              label-width="140px"
              label="转固日期"
              prop="date_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择转固日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择转固日期"
                  :editable="true"
                  v-model="modelOption.date_picker_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_9"
              id="input_9"
              class="input_9"
              label-width="140px"
              label="转固金额"
              prop="input_9"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入转固金额',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入转固金额"
                  v-model="modelOption.input_9"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="资产类别"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择资产类别',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择资产类别"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="使用部门"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择使用部门',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择使用部门"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="转固说明"
              prop="textarea_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入转固说明"
                  rows="4"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_3"
        class="dialog_3"
        width="800px"
        title="研发费用资本化"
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
              ref="select_7"
              id="select_7"
              class="select_7"
              label-width="160px"
              label="研发项目"
              prop="select_7"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择研发项目',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择研发项目"
                  :compReadonly="false"
                  v-model="modelOption.select_7"
                  :optionItem="select7OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_10"
              id="input_10"
              class="input_10"
              label-width="160px"
              label="资本化金额"
              prop="input_10"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入资本化金额',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入资本化金额"
                  v-model="modelOption.input_10"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="160px"
              label="资本化费用明细"
              prop="textarea_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入费用明细"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="160px"
              label="资本化条件说明"
              prop="textarea_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入资本化条件说明',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入资本化条件说明"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_11"
              id="input_11"
              class="input_11"
              label-width="160px"
              label="无形资产名称"
              prop="input_11"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入无形资产名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入无形资产名称"
                  v-model="modelOption.input_11"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_12"
              id="input_12"
              class="input_12"
              label-width="160px"
              label="预计使用年限"
              prop="input_12"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入预计使用年限',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入预计使用年限（年）"
                  v-model="modelOption.input_12"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="800px"
        title="接受捐赠登记"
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
              ref="input_13"
              id="input_13"
              class="input_13"
              label-width="160px"
              label="捐赠单位"
              prop="input_13"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入捐赠单位',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入捐赠单位名称"
                  v-model="modelOption.input_13"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_14"
              id="input_14"
              class="input_14"
              label-width="160px"
              label="资产名称"
              prop="input_14"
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
                  v-model="modelOption.input_14"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_8"
              id="select_8"
              class="select_8"
              label-width="160px"
              label="资产类别"
              prop="select_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择资产类别',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择资产类别"
                  :compReadonly="false"
                  v-model="modelOption.select_8"
                  :optionItem="select8OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_15"
              id="input_15"
              class="input_15"
              label-width="160px"
              label="数量"
              prop="input_15"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入数量',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入数量"
                  v-model="modelOption.input_15"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_16"
              id="input_16"
              class="input_16"
              label-width="160px"
              label="公允价值"
              prop="input_16"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入公允价值',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入公允价值"
                  v-model="modelOption.input_16"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_17"
              id="input_17"
              class="input_17"
              label-width="160px"
              label="捐赠协议编号"
              prop="input_17"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入捐赠协议编号',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入捐赠协议编号"
                  v-model="modelOption.input_17"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_3"
              id="date_picker_3"
              class="date_picker_3"
              label-width="160px"
              label="捐赠日期"
              prop="date_picker_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择捐赠日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择捐赠日期"
                  :editable="true"
                  v-model="modelOption.date_picker_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_2"
              id="file_upload_2"
              class="file_upload_2"
              label-width="160px"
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
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_2"
                />
              </template>
            </web-form-item-component>
          </template>
        </web-form-component>
      </dialog-component>
      <dialog-component
        id="dialog_5"
        class="dialog_5"
        width="900px"
        title="资产卡片预览"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog5Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="基本信息"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
        <descriptions-component
          id="descriptions_2"
          class="descriptions_2"
          title="财务信息"
          :descriptionsItem="descriptions2DescriptionsItem"
          :descriptionsData="descriptions2DescriptionsData"
        />
      </dialog-component>
      <dialog-component
        id="dialog_6"
        class="dialog_6"
        width="900px"
        title="收入详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog6Flag"
      >
        <descriptions-component
          id="descriptions_3"
          class="descriptions_3"
          title="收入信息"
          :descriptionsItem="descriptions3DescriptionsItem"
          :descriptionsData="descriptions3DescriptionsData"
        />
        <descriptions-component
          id="descriptions_4"
          class="descriptions_4"
          title="资产卡片信息"
          :descriptionsItem="descriptions4DescriptionsItem"
          :descriptionsData="descriptions4DescriptionsData"
        />
      </dialog-component>
    </flex-component>
  </div>
</template>
<script>
import mixin from "./assetIncome";
import mixinConfig from "./assetIncomeConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "assetIncome",
  components: {},
  data() {
    return {
      modelOption: {
        date_picker_3: "",
        input_9: "",
        date_picker_2: "",
        date_picker_1: "",
        input_5: "",
        input_6: "",
        input_7: "",
        input_8: "",
        textarea_3: "",
        textarea_1: "",
        textarea_2: "",
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
        select_8: "",
        select_7: "",
        file_upload_1: "[]",
        file_upload_2: "[]",
        input_16: "",
        select_4: "",
        input_17: "",
        select_3: "",
        input_14: "",
        select_6: "",
        input_15: "",
        select_5: "",
        input_12: "",
        input_1: "",
        input_13: "",
        input_2: "",
        input_10: "",
        input_3: "",
        input_11: "",
        input_4: "",
      },
      dialog6Flag: false,
      descriptions4DescriptionsData: {
        ShengChengShiJian2: "2025-01-15 15:20:10",
        ShiYongBuMen3: "生产部",
        ZiChanBianHao1: "AS20250118001",
      },
      descriptions3DescriptionsData: {
        ShouRuBianHao1: "IN20250118001",
        DangQianZhuangTai12: "已确认",
        LuRuShiJian11: "2025-01-15 14:30:25",
        CaiGouDingDanHao7: "PO20250110001",
        GongYingShang8: "精密机械制造有限公司",
        JingBanRen10: "张三",
        ZongJinE6: "850,000.00元",
        ShouRuLeiXing2: "采购入库",
        ZiChanMingCheng3: "高精度数控机床",
        DanJia5: "850,000.00元",
        ShuLiang4: "1台",
        RuKuRiQi9: "2025-01-15",
      },
      dialog5Flag: false,
      descriptions2DescriptionsData: {
        ZheJiuFangFa1: "年限平均法",
        YuJiShiYongNianXian2: "10年",
        LeiJiZheJiu5: "0.00元",
        YueZheJiuE4: "6,708.33元",
        ZiChanJingZhi6: "850,000.00元",
        YuJiJingCanZhiLu3: "5%",
      },
      descriptions1DescriptionsData: {
        ZiChanLeiBie3: "机器设备",
        QuDeRiQi6: "2025-01-15",
        ZiChanMingCheng2: "高精度数控机床",
        QuDeFangShi5: "采购入库",
        CunFangDiDian8: "一号生产车间",
        ShiYongBuMen7: "生产部",
        ShiYongZhuangTai9: "在用",
        ZiChanYuanZhi4: "850,000.00元",
        ZiChanBianHao1: "AS20250118001",
      },
      dialog4Flag: false,
      dialog3Flag: false,
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          handler: "张三",
          amount: "850,000.00",
          quantity: "1台",
          incomeType: "采购入库",
          incomeNo: "IN20250118001",
          createTime: "2025-01-15 14:30:25",
          assetName: "高精度数控机床",
          id: "QMPbTi",
          status: "已确认",
        },
        {
          handler: "李四",
          amount: "2,350,000.00",
          quantity: "1项",
          incomeType: "在建工程转固",
          incomeNo: "IN20250118002",
          createTime: "2025-01-16 09:15:40",
          assetName: "办公楼改造工程",
          id: "RIWgkG",
          status: "已确认",
        },
        {
          handler: "王五",
          amount: "580,000.00",
          quantity: "1套",
          incomeType: "研发费用资本化",
          incomeNo: "IN20250118003",
          createTime: "2025-01-16 11:20:15",
          assetName: "智能控制系统软件",
          id: "tKHoJj",
          status: "审批中",
        },
        {
          handler: "赵六",
          amount: "125,000.00",
          quantity: "5台",
          incomeType: "接受捐赠",
          incomeNo: "IN20250118004",
          createTime: "2025-01-17 10:45:30",
          assetName: "教学实验设备",
          id: "CaXskh",
          status: "待提交",
        },
        {
          handler: "张三",
          amount: "360,000.00",
          quantity: "3台",
          incomeType: "采购入库",
          incomeNo: "IN20250118005",
          createTime: "2025-01-17 14:20:50",
          assetName: "服务器设备",
          id: "pwanqh",
          status: "已确认",
        },
        {
          handler: "李四",
          amount: "85,000.00",
          quantity: "50套",
          incomeType: "采购入库",
          incomeNo: "IN20250118006",
          createTime: "2025-01-17 16:35:20",
          assetName: "办公家具",
          id: "CyMToY",
          status: "已驳回",
        },
        {
          handler: "王五",
          amount: "4,250,000.00",
          quantity: "1项",
          incomeType: "在建工程转固",
          incomeNo: "IN20250118007",
          createTime: "2025-01-18 09:10:30",
          assetName: "生产车间扩建工程",
          id: "WtmOSo",
          status: "审批中",
        },
        {
          handler: "赵六",
          amount: "780,000.00",
          quantity: "1项",
          incomeType: "研发费用资本化",
          incomeNo: "IN20250118008",
          createTime: "2025-01-18 11:25:45",
          assetName: "新材料技术专利",
          id: "cMPKBJ",
          status: "待提交",
        },
        {
          handler: "张三",
          amount: "520,000.00",
          quantity: "2辆",
          incomeType: "采购入库",
          incomeNo: "IN20250118009",
          createTime: "2025-01-18 14:40:10",
          assetName: "运输车辆",
          id: "owrkQJ",
          status: "已确认",
        },
        {
          handler: "李四",
          amount: "35,000.00",
          quantity: "500册",
          incomeType: "接受捐赠",
          incomeNo: "IN20250118010",
          createTime: "2025-01-18 16:50:25",
          assetName: "图书资料",
          id: "xOHeAV",
          status: "已确认",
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
        incomeType: {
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
              tagName: "采购入库",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "采购入库",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "在建工程转固",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "在建工程转固",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "研发费用资本化",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "研发费用资本化",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "接受捐赠",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "接受捐赠",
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
              tagName: "待提交",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "待提交",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "审批中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "审批中",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已确认",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已确认",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已驳回",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "已驳回",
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
  .flex_1 {
    padding: 20px 20px 20px 20px;
    flex-wrap: nowrap;
    display: flex;
    width: 100%;
    box-sizing: border-box;
    justify-content: flex-start;
    height: 100%;
    .flex_2 {
      flex-wrap: nowrap;
      flex-direction: column;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      height: 100%;
      .flex_3 {
        margin: 0px 0px 15px 0px;
        align-items: center;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 15px;
        justify-content: space-between;
        .text_1 {
          font-size: 18px;
          box-sizing: border-box;
          color: #303133;
          font-weight: bold;
          display: flex;
        }
        .flex_4 {
          box-sizing: border-box;
          align-items: center;
          flex-wrap: nowrap;
          justify-content: flex-start;
          display: flex;
          .input_1 {
            width: 300px;
            box-sizing: border-box;
          }
          .button_1 {
            box-sizing: border-box;
            margin-left: 10px;
          }
        }
      }
      .flex_5 {
        margin: 0px 0px 15px 0px;
        flex-wrap: nowrap;
        display: flex;
        gap: 2%;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 15px;
        justify-content: flex-start;
        .flex_6 {
          padding: 25px 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          width: 23.5%;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_1 {
            margin-right: 15px;
            width: 50px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 50px;
          }
          .flex_7 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            flex-direction: column;
            justify-content: flex-start;
            display: flex;
            .text_2 {
              margin: 0px 0px 8px 0px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_3 {
              font-size: 26px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
        }
        .flex_8 {
          padding: 25px 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          width: 23.5%;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_2 {
            margin-right: 15px;
            width: 50px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 50px;
          }
          .flex_9 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            flex-direction: column;
            justify-content: flex-start;
            display: flex;
            .text_4 {
              margin: 0px 0px 8px 0px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_5 {
              font-size: 26px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
        }
        .flex_10 {
          padding: 25px 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          display: flex;
          width: 23.5%;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_3 {
            margin-right: 15px;
            width: 50px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 50px;
          }
          .flex_11 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            flex-direction: column;
            justify-content: flex-start;
            display: flex;
            .text_6 {
              margin: 0px 0px 8px 0px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_7 {
              font-size: 26px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
        }
        .flex_12 {
          padding: 25px 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          display: flex;
          width: 23.5%;
          box-sizing: border-box;
          justify-content: flex-start;
          .image_4 {
            margin-right: 15px;
            width: 50px;
            margin: 0px 15px 0px 0px;
            box-sizing: border-box;
            height: 50px;
          }
          .flex_13 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            flex-direction: column;
            justify-content: flex-start;
            display: flex;
            .text_8 {
              margin: 0px 0px 8px 0px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_9 {
              font-size: 26px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
          }
        }
      }
      .normal_1 {
        padding: 0px 0px 0px 0px;
        overflow-x: auto;
        overflow-y: auto;
        overflow: auto;
        flex: 1;
        width: 100%;
        box-sizing: border-box;
        .search_1 {
          width: 100%;
          padding: 15px 15px 0px 0px;
          box-sizing: border-box;
          .select_1 {
            box-sizing: border-box;
          }
          :deep(.date_range_picker_1) {
            box-sizing: border-box;
          }
          .input_2 {
            box-sizing: border-box;
          }
          .select_2 {
            box-sizing: border-box;
          }
        }
        .table_1 {
          width: 100%;
          padding: 0px 0px 0px 0px;
          box-sizing: border-box;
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
    .input_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_4 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_5 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_6 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_7 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_1 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_8 {
      width: 50%;
      box-sizing: border-box;
    }
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 800px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .select_4 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_9 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_5 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 800px;
  box-sizing: border-box;
  .form_3 {
    box-sizing: border-box;
    .select_7 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_10 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_11 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_12 {
      width: 50%;
      box-sizing: border-box;
    }
  }
}
.dialog_4 {
  width: 800px;
  box-sizing: border-box;
  .form_4 {
    box-sizing: border-box;
    .input_13 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_14 {
      width: 50%;
      box-sizing: border-box;
    }
    .select_8 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_15 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_16 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_17 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .file_upload_2 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_5 {
  width: 900px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .descriptions_2 {
    padding: 0px 0px 0px 0px;
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
  }
}
.dialog_6 {
  width: 900px;
  box-sizing: border-box;
  .descriptions_3 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
  .descriptions_4 {
    padding: 0px 0px 0px 0px;
    margin: 20px 0px 0px 0px;
    box-sizing: border-box;
    margin-top: 20px;
  }
}
</style>
