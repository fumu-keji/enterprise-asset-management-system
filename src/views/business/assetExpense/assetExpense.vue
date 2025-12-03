<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_24" ref="flex_24" class="flex_24">
        <text-component
          id="text_33"
          ref="text_33"
          class="text_33"
          text="资产支出"
        />
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="管理资产的各类支出场景，包括资产报废、出售、对外捐赠、盘亏核销等，规范资产减少流程"
        />
      </flex-component>
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <normal-component id="normal_3" ref="normal_3" class="normal_3">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="本月支出资产数"
            />
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="156"
              />
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="件"
              />
            </normal-component>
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
          <normal-component id="normal_5" ref="normal_5" class="normal_5">
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              text="本月支出总额"
            />
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="2,456,800"
              />
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="元"
              />
            </normal-component>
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
          <normal-component id="normal_7" ref="normal_7" class="normal_7">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="待审批数量"
            />
            <normal-component id="normal_8" ref="normal_8" class="normal_8">
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="23"
              />
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="条"
              />
            </normal-component>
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
          <normal-component id="normal_9" ref="normal_9" class="normal_9">
            <text-component
              id="text_11"
              ref="text_11"
              class="text_11"
              text="本年支出总额"
            />
            <normal-component id="normal_10" ref="normal_10" class="normal_10">
              <text-component
                id="text_12"
                ref="text_12"
                class="text_12"
                text="18,920,500"
              />
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="元"
              />
            </normal-component>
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
          <span class="search-label" style="width: 75px"> 支出类型 </span>
          <select-component
            ref="select_1"
            id="select_1"
            class="select_1"
            style="width: 250px"
            placeholder="请选择支出类型"
            :compReadonly="false"
            v-model="modelOption.select_1"
            :optionItem="select1OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 资产名称 </span>
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="请输入资产名称"
            style="width: 250px"
            v-model="modelOption.input_1"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 审批状态 </span>
          <select-component
            ref="select_2"
            id="select_2"
            class="select_2"
            style="width: 250px"
            placeholder="请选择审批状态"
            :compReadonly="false"
            v-model="modelOption.select_2"
            :optionItem="select2OptionItemsList"
          />
        </div>
        <div class="search-item search-item-default">
          <span class="search-label" style="width: 75px"> 申请时间 </span>
          <date-range-picker-component
            ref="date_range_picker_1"
            id="date_range_picker_1"
            class="date_range_picker_1"
            style="width: 250px"
            :editable="true"
            v-model:value="modelOption.date_range_picker_1"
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
          max-height="460"
        >
          <!-- 表格列 -->
          <el-table-column
            prop="recordNo"
            label="支出编号"
            width=""
            minWidth="150"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="type"
            label="支出类型"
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
                :configObject="table1CustomData.type.configData"
                :filterArray="table1CustomData.type.filterData"
                :columnValue="scope.row.type"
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
            prop="disposalAmount"
            label="处置金额(元)"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="profitLoss"
            label="损益(元)"
            width=""
            minWidth="120"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="operator"
            label="经办人"
            width=""
            minWidth="100"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="applyTime"
            label="申请时间"
            width=""
            minWidth="160"
            align="center"
            :fixed="false"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            prop="approvalStatus"
            label="审批状态"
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
                :configObject="table1CustomData.approvalStatus.configData"
                :filterArray="table1CustomData.approvalStatus.filterData"
                :columnValue="scope.row.approvalStatus"
              />
            </template>
          </el-table-column>
          <!-- 操作列 -->
          <el-table-column
            label="操作"
            type="operateButton"
            width="308"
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
                  buttonText="详情"
                />
                <button-component
                  icon=""
                  type="success"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="审批进度"
                />
                <button-component
                  icon=""
                  type="warning"
                  :style="{ 'margin-left': '10px' }"
                  plain
                  compSize="default"
                  buttonText="修改"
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
        width="700px"
        title="资产报废"
        confirmButtonText="提交审批"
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
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="报废资产"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择报废资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择报废资产"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="报废原因"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入报废原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入报废原因"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_1"
              id="date_picker_1"
              class="date_picker_1"
              label-width="140px"
              label="报废日期"
              prop="date_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择报废日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择报废日期"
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
              label="报废说明"
              prop="textarea_2"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入报废说明"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="鉴定文件"
              prop="file_upload_1"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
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
        width="700px"
        title="资产出售"
        confirmButtonText="提交审批"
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
              label="出售资产"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择出售资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择出售资产"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="出售价格"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入出售价格',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入出售价格"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="购买方名称"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入购买方名称',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入购买方名称"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_4"
              id="input_4"
              class="input_4"
              label-width="140px"
              label="购买方联系人"
              prop="input_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入购买方联系人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入购买方联系人"
                  v-model="modelOption.input_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_5"
              id="input_5"
              class="input_5"
              label-width="140px"
              label="合同编号"
              prop="input_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入合同编号',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入合同编号"
                  v-model="modelOption.input_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_2"
              id="date_picker_2"
              class="date_picker_2"
              label-width="140px"
              label="出售日期"
              prop="date_picker_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择出售日期',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <date-picker-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择出售日期"
                  :editable="true"
                  v-model="modelOption.date_picker_2"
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
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_2"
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
        title="对外捐赠"
        confirmButtonText="提交审批"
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
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="捐赠资产"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择捐赠资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择捐赠资产"
                  :compReadonly="false"
                  v-model="modelOption.select_5"
                  :optionItem="select5OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_6"
              id="input_6"
              class="input_6"
              label-width="140px"
              label="受赠单位"
              prop="input_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入受赠单位',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入受赠单位"
                  v-model="modelOption.input_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="捐赠原因"
              prop="textarea_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入捐赠原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入捐赠原因"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_7"
              id="input_7"
              class="input_7"
              label-width="140px"
              label="捐赠协议编号"
              prop="input_7"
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
                  v-model="modelOption.input_7"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_3"
              id="date_picker_3"
              class="date_picker_3"
              label-width="140px"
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
              ref="file_upload_3"
              id="file_upload_3"
              class="file_upload_3"
              label-width="140px"
              label="附件"
              prop="file_upload_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <file-list-upload-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  :limitTypeArray="[]"
                  v-model:staticFiles="modelOption.file_upload_3"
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
        title="盘亏核销"
        confirmButtonText="提交审批"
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
              ref="select_6"
              id="select_6"
              class="select_6"
              label-width="140px"
              label="盘亏资产"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择盘亏资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择盘亏资产"
                  :compReadonly="false"
                  v-model="modelOption.select_6"
                  :optionItem="select6OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_4"
              id="textarea_4"
              class="textarea_4"
              label-width="140px"
              label="盘亏原因分析"
              prop="textarea_4"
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
                  v-model="modelOption.textarea_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_5"
              id="textarea_5"
              class="textarea_5"
              label-width="140px"
              label="责任认定"
              prop="textarea_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入责任认定',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入责任认定"
                  v-model="modelOption.textarea_5"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_8"
              id="input_8"
              class="input_8"
              label-width="140px"
              label="责任人"
              prop="input_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入责任人',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入责任人"
                  v-model="modelOption.input_8"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_6"
              id="textarea_6"
              class="textarea_6"
              label-width="140px"
              label="处理意见"
              prop="textarea_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入处理意见',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入处理意见"
                  v-model="modelOption.textarea_6"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_picker_4"
              id="date_picker_4"
              class="date_picker_4"
              label-width="140px"
              label="核销日期"
              prop="date_picker_4"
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
                  v-model="modelOption.date_picker_4"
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
        title="审批进度"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog5Flag"
      >
        <normal-component id="normal_11" ref="normal_11" class="normal_11">
          <normal-component id="normal_12" ref="normal_12" class="normal_12">
            <flex-component id="flex_6" ref="flex_6" class="flex_6">
              <flex-component id="flex_7" ref="flex_7" class="flex_7">
                <text-component
                  id="text_14"
                  ref="text_14"
                  class="text_14"
                  text="1"
                />
              </flex-component>
              <normal-component
                id="normal_13"
                ref="normal_13"
                class="normal_13"
              >
                <flex-component id="flex_8" ref="flex_8" class="flex_8">
                  <text-component
                    id="text_15"
                    ref="text_15"
                    class="text_15"
                    text="申请提交"
                  />
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="success"
                    tagText="已完成"
                  />
                </flex-component>
                <flex-component id="flex_9" ref="flex_9" class="flex_9">
                  <text-component
                    id="text_16"
                    ref="text_16"
                    class="text_16"
                    text="审批人："
                  />
                  <text-component
                    id="text_17"
                    ref="text_17"
                    class="text_17"
                    text="张三"
                  />
                </flex-component>
                <flex-component id="flex_10" ref="flex_10" class="flex_10">
                  <text-component
                    id="text_18"
                    ref="text_18"
                    class="text_18"
                    text="审批时间："
                  />
                  <text-component
                    id="text_19"
                    ref="text_19"
                    class="text_19"
                    text="2024-01-15 10:30"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
            <flex-component id="flex_11" ref="flex_11" class="flex_11">
              <flex-component id="flex_12" ref="flex_12" class="flex_12">
                <text-component
                  id="text_20"
                  ref="text_20"
                  class="text_20"
                  text="2"
                />
              </flex-component>
              <normal-component
                id="normal_14"
                ref="normal_14"
                class="normal_14"
              >
                <flex-component id="flex_13" ref="flex_13" class="flex_13">
                  <text-component
                    id="text_21"
                    ref="text_21"
                    class="text_21"
                    text="资产管理部门审批"
                  />
                  <tag-component
                    id="tag_2"
                    ref="tag_2"
                    class="tag_2"
                    type="warning"
                    tagText="审批中"
                  />
                </flex-component>
                <flex-component id="flex_14" ref="flex_14" class="flex_14">
                  <text-component
                    id="text_22"
                    ref="text_22"
                    class="text_22"
                    text="审批人："
                  />
                  <text-component
                    id="text_23"
                    ref="text_23"
                    class="text_23"
                    text="李四"
                  />
                </flex-component>
                <flex-component id="flex_15" ref="flex_15" class="flex_15">
                  <text-component
                    id="text_24"
                    ref="text_24"
                    class="text_24"
                    text="待处理"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
            <flex-component id="flex_16" ref="flex_16" class="flex_16">
              <flex-component id="flex_17" ref="flex_17" class="flex_17">
                <text-component
                  id="text_25"
                  ref="text_25"
                  class="text_25"
                  text="3"
                />
              </flex-component>
              <normal-component
                id="normal_15"
                ref="normal_15"
                class="normal_15"
              >
                <flex-component id="flex_18" ref="flex_18" class="flex_18">
                  <text-component
                    id="text_26"
                    ref="text_26"
                    class="text_26"
                    text="财务负责人审批"
                  />
                  <tag-component
                    id="tag_3"
                    ref="tag_3"
                    class="tag_3"
                    type="info"
                    tagText="未开始"
                  />
                </flex-component>
                <flex-component id="flex_19" ref="flex_19" class="flex_19">
                  <text-component
                    id="text_27"
                    ref="text_27"
                    class="text_27"
                    text="审批人："
                  />
                  <text-component
                    id="text_28"
                    ref="text_28"
                    class="text_28"
                    text="王五"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
            <flex-component id="flex_20" ref="flex_20" class="flex_20">
              <flex-component id="flex_21" ref="flex_21" class="flex_21">
                <text-component
                  id="text_29"
                  ref="text_29"
                  class="text_29"
                  text="4"
                />
              </flex-component>
              <normal-component
                id="normal_16"
                ref="normal_16"
                class="normal_16"
              >
                <flex-component id="flex_22" ref="flex_22" class="flex_22">
                  <text-component
                    id="text_30"
                    ref="text_30"
                    class="text_30"
                    text="单位领导审批"
                  />
                  <tag-component
                    id="tag_4"
                    ref="tag_4"
                    class="tag_4"
                    type="info"
                    tagText="未开始"
                  />
                </flex-component>
                <flex-component id="flex_23" ref="flex_23" class="flex_23">
                  <text-component
                    id="text_31"
                    ref="text_31"
                    class="text_31"
                    text="审批人："
                  />
                  <text-component
                    id="text_32"
                    ref="text_32"
                    class="text_32"
                    text="赵六"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
          </normal-component>
        </normal-component>
      </dialog-component>
      <dialog-component
        id="dialog_6"
        class="dialog_6"
        width="800px"
        title="支出详情"
        :confirmButtonVisible="false"
        cancelButtonText="关闭"
        v-model:dialogVisible="dialog6Flag"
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
          title="详细信息"
          :column="1"
          :descriptionsItem="descriptions2DescriptionsItem"
          :descriptionsData="descriptions2DescriptionsData"
        />
      </dialog-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./assetExpense";
import mixinConfig from "./assetExpenseConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "assetExpense",
  components: {},
  data() {
    return {
      modelOption: {
        date_picker_3: "",
        date_picker_2: "",
        date_picker_1: "",
        input_5: "",
        input_6: "",
        input_7: "",
        input_8: "",
        date_picker_4: "",
        textarea_3: "",
        textarea_4: "",
        textarea_1: "",
        textarea_2: "",
        textarea_5: "",
        textarea_6: "",
        select_2: "",
        select_1: "",
        date_range_picker_1: "",
        file_upload_1: "[]",
        file_upload_2: "[]",
        select_4: "",
        select_3: "",
        select_6: "",
        select_5: "",
        input_1: "",
        input_2: "",
        input_3: "",
        input_4: "",
        file_upload_3: "[]",
      },
      dialog6Flag: false,
      descriptions2DescriptionsData: {
        BaoFeiShuoMing2:
          "该设备已使用超过5年，主板多次故障，显示屏出现严重花屏，经技术部门评估已无维修价值",
        BaoFeiRiQi3: "2024-01-20",
        BaoFeiYuanYin1: "设备老化严重，无法正常使用，维修成本过高",
      },
      descriptions1DescriptionsData: {
        ZhiChuLeiXing2: "资产报废",
        YuanZhi5: "5,000.00元",
        JingZhi6: "2,000.00元",
        JingBanRen9: "张三",
        ShenPiZhuangTai11: "审批中",
        ChuZhiJinE7: "0.00元",
        ZiChanBianHao4: "Dell-2023-001",
        ZiChanMingCheng3: "戴尔电脑",
        SunYi8: "-2,000.00元",
        ShenQingShiJian10: "2024-01-15 10:30",
        ZhiChuBianHao1: "EXP202401150001",
      },
      dialog5Flag: false,
      dialog4Flag: false,
      dialog3Flag: false,
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          approvalStatus: "approving",
          netValue: "2,000.00",
          originalValue: "5,000.00",
          profitLoss: "-2,000.00",
          type: "scrap",
          disposalAmount: "0.00",
          recordNo: "EXP202401150001",
          operator: "张三",
          assetName: "戴尔电脑",
          id: "ZceEDN",
          applyTime: "2024-01-15 10:30",
        },
        {
          approvalStatus: "approved",
          netValue: "1,500.00",
          originalValue: "3,500.00",
          profitLoss: "+300.00",
          type: "sell",
          disposalAmount: "1,800.00",
          recordNo: "EXP202401140002",
          operator: "李四",
          assetName: "惠普打印机",
          id: "SyFYAd",
          applyTime: "2024-01-14 14:20",
        },
        {
          approvalStatus: "approved",
          netValue: "15,000.00",
          originalValue: "28,000.00",
          profitLoss: "-15,000.00",
          type: "donate",
          disposalAmount: "0.00",
          recordNo: "EXP202401130003",
          operator: "王五",
          assetName: "联想服务器",
          id: "qlDaEH",
          applyTime: "2024-01-13 09:15",
        },
        {
          approvalStatus: "approving",
          netValue: "4,200.00",
          originalValue: "8,500.00",
          profitLoss: "-4,200.00",
          type: "loss",
          disposalAmount: "0.00",
          recordNo: "EXP202401120004",
          operator: "赵六",
          assetName: "华为交换机",
          id: "IUvsTl",
          applyTime: "2024-01-12 16:45",
        },
        {
          approvalStatus: "rejected",
          netValue: "3,600.00",
          originalValue: "12,000.00",
          profitLoss: "-3,600.00",
          type: "scrap",
          disposalAmount: "0.00",
          recordNo: "EXP202401110005",
          operator: "孙七",
          assetName: "佳能复印机",
          id: "QwqfUj",
          applyTime: "2024-01-11 11:20",
        },
        {
          approvalStatus: "approved",
          netValue: "8,000.00",
          originalValue: "15,000.00",
          profitLoss: "+1,500.00",
          type: "sell",
          disposalAmount: "9,500.00",
          recordNo: "EXP202401100006",
          operator: "周八",
          assetName: "苹果笔记本",
          id: "uqILDa",
          applyTime: "2024-01-10 15:30",
        },
        {
          approvalStatus: "draft",
          netValue: "2,800.00",
          originalValue: "6,800.00",
          profitLoss: "-2,800.00",
          type: "donate",
          disposalAmount: "0.00",
          recordNo: "EXP202401090007",
          operator: "吴九",
          assetName: "投影仪设备",
          id: "gHDtfE",
          applyTime: "2024-01-09 10:10",
        },
        {
          approvalStatus: "cancelled",
          netValue: "400.00",
          originalValue: "1,200.00",
          profitLoss: "-400.00",
          type: "loss",
          disposalAmount: "0.00",
          recordNo: "EXP202401080008",
          operator: "郑十",
          assetName: "办公桌椅",
          id: "neqiOf",
          applyTime: "2024-01-08 13:40",
        },
        {
          approvalStatus: "approved",
          netValue: "3,200.00",
          originalValue: "9,500.00",
          profitLoss: "-3,200.00",
          type: "scrap",
          disposalAmount: "0.00",
          recordNo: "EXP202401070009",
          operator: "冯十一",
          assetName: "空调设备",
          id: "UEDLRf",
          applyTime: "2024-01-07 08:50",
        },
        {
          approvalStatus: "approved",
          netValue: "1,800.00",
          originalValue: "4,200.00",
          profitLoss: "+300.00",
          type: "sell",
          disposalAmount: "2,100.00",
          recordNo: "EXP202401060010",
          operator: "陈十二",
          assetName: "监控摄像头",
          id: "ZWdHwr",
          applyTime: "2024-01-06 14:15",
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
        approvalStatus: {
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
              value: "draft",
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
              value: "approving",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已通过",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "approved",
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
              value: "rejected",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已撤销",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "",
              text: "",
              value: "cancelled",
            },
          ],
        },
        type: {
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
              tagName: "资产报废",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "scrap",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "资产出售",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "sell",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "对外捐赠",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "donate",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "盘亏核销",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "danger",
              text: "",
              value: "loss",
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
  .normal_1 {
    padding: 20px;
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_24 {
      align-content: flex-start;
      overflow-x: auto;
      overflow-y: hidden;
      align-items: flex-start;
      flex-wrap: wrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      justify-content: flex-start;
      .text_33 {
        margin: 0px 0px 20px 0px;
        color: #303133;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        font-size: 18px;
        font-weight: bold;
      }
      .text_1 {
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
      gap: 15px;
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
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
          .normal_4 {
            margin: 10px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 10px;
            .text_3 {
              font-size: 28px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_4 {
              margin: 0px 0px 0px 5px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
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
        .normal_5 {
          flex: 1;
          box-sizing: border-box;
          .text_5 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
          .normal_6 {
            margin: 10px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 10px;
            .text_6 {
              font-size: 28px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_7 {
              margin: 0px 0px 0px 5px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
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
        .normal_7 {
          flex: 1;
          box-sizing: border-box;
          .text_8 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
          .normal_8 {
            margin: 10px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 10px;
            .text_9 {
              font-size: 28px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_10 {
              margin: 0px 0px 0px 5px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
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
        .normal_9 {
          flex: 1;
          box-sizing: border-box;
          .text_11 {
            font-size: 14px;
            box-sizing: border-box;
            color: #606266;
            display: flex;
          }
          .normal_10 {
            margin: 10px 0px 0px 0px;
            box-sizing: border-box;
            margin-top: 10px;
            .text_12 {
              font-size: 28px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .text_13 {
              margin: 0px 0px 0px 5px;
              color: #909399;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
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
      .input_1 {
        box-sizing: border-box;
      }
      .select_2 {
        box-sizing: border-box;
      }
      :deep(.date_range_picker_1) {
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
  width: 700px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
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
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_2 {
  width: 700px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .input_3 {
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
    .date_picker_2 {
      width: 50%;
      box-sizing: border-box;
    }
    .file_upload_2 {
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
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_6 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_7 {
      width: 50%;
      box-sizing: border-box;
    }
    .date_picker_3 {
      width: 50%;
      box-sizing: border-box;
    }
    .file_upload_3 {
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
    .select_6 {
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
    .input_8 {
      width: 50%;
      box-sizing: border-box;
    }
    .textarea_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_picker_4 {
      width: 50%;
      box-sizing: border-box;
    }
  }
}
.dialog_5 {
  width: 700px;
  box-sizing: border-box;
  .normal_11 {
    width: 100%;
    padding: 20px;
    box-sizing: border-box;
    .normal_12 {
      width: 100%;
      margin: 0px 0px 30px 0px;
      box-sizing: border-box;
      margin-bottom: 30px;
      .flex_6 {
        padding: 15px;
        background-color: #f5f7fa;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_7 {
          background-color: #409eff;
          align-items: center;
          border-radius: 50%;
          flex-wrap: nowrap;
          display: flex;
          width: 60px;
          box-sizing: border-box;
          justify-content: center;
          height: 60px;
          .text_14 {
            font-size: 20px;
            box-sizing: border-box;
            color: #fff;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_13 {
          margin: 0px 0px 0px 20px;
          box-sizing: border-box;
          flex: 1;
          margin-left: 20px;
          .flex_8 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_15 {
              font-size: 16px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .tag_1 {
              margin: 0px 0px 0px 10px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 10px;
            }
          }
          .flex_9 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_16 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_17 {
              margin: 0px 0px 0px 5px;
              color: #303133;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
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
              color: #606266;
              display: flex;
            }
            .text_19 {
              margin: 0px 0px 0px 5px;
              color: #303133;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
          }
        }
      }
      .flex_11 {
        padding: 15px;
        background-color: #f5f7fa;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_12 {
          background-color: #409eff;
          align-items: center;
          border-radius: 50%;
          flex-wrap: nowrap;
          display: flex;
          width: 60px;
          box-sizing: border-box;
          justify-content: center;
          height: 60px;
          .text_20 {
            font-size: 20px;
            box-sizing: border-box;
            color: #fff;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_14 {
          margin: 0px 0px 0px 20px;
          box-sizing: border-box;
          flex: 1;
          margin-left: 20px;
          .flex_13 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_21 {
              font-size: 16px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .tag_2 {
              margin: 0px 0px 0px 10px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 10px;
            }
          }
          .flex_14 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_22 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_23 {
              margin: 0px 0px 0px 5px;
              color: #303133;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
          }
          .flex_15 {
            box-sizing: border-box;
            align-items: center;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .text_24 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
          }
        }
      }
      .flex_16 {
        padding: 15px;
        background-color: #f5f7fa;
        margin: 0px 0px 20px 0px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        margin-bottom: 20px;
        justify-content: flex-start;
        .flex_17 {
          background-color: #d3d4d6;
          align-items: center;
          border-radius: 50%;
          flex-wrap: nowrap;
          display: flex;
          width: 60px;
          box-sizing: border-box;
          justify-content: center;
          height: 60px;
          .text_25 {
            font-size: 20px;
            box-sizing: border-box;
            color: #fff;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_15 {
          margin: 0px 0px 0px 20px;
          box-sizing: border-box;
          flex: 1;
          margin-left: 20px;
          .flex_18 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_26 {
              font-size: 16px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .tag_3 {
              margin: 0px 0px 0px 10px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 10px;
            }
          }
          .flex_19 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_27 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_28 {
              margin: 0px 0px 0px 5px;
              color: #303133;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
          }
        }
      }
      .flex_20 {
        padding: 15px;
        background-color: #f5f7fa;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        display: flex;
        box-sizing: border-box;
        justify-content: flex-start;
        .flex_21 {
          background-color: #d3d4d6;
          align-items: center;
          border-radius: 50%;
          flex-wrap: nowrap;
          display: flex;
          width: 60px;
          box-sizing: border-box;
          justify-content: center;
          height: 60px;
          .text_29 {
            font-size: 20px;
            box-sizing: border-box;
            color: #fff;
            font-weight: bold;
            display: flex;
          }
        }
        .normal_16 {
          margin: 0px 0px 0px 20px;
          box-sizing: border-box;
          flex: 1;
          margin-left: 20px;
          .flex_22 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_30 {
              font-size: 16px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: flex;
            }
            .tag_4 {
              margin: 0px 0px 0px 10px;
              box-sizing: border-box;
              display: inline-flex;
              margin-left: 10px;
            }
          }
          .flex_23 {
            margin: 0px 0px 5px 0px;
            align-items: center;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 5px;
            justify-content: flex-start;
            .text_31 {
              font-size: 14px;
              box-sizing: border-box;
              color: #606266;
              display: flex;
            }
            .text_32 {
              margin: 0px 0px 0px 5px;
              color: #303133;
              display: flex;
              font-size: 14px;
              box-sizing: border-box;
              margin-left: 5px;
            }
          }
        }
      }
    }
  }
}
.dialog_6 {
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
</style>
