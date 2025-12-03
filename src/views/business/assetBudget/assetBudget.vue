<template>
  <div id="page_1" class="page_1">
    <flex-component id="flex_1" ref="flex_1" class="flex_1">
      <flex-component id="flex_2" ref="flex_2" class="flex_2">
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <text-component
            id="text_1"
            ref="text_1"
            class="text_1"
            text="资产购置预算管理"
          />
          <flex-component id="flex_4" ref="flex_4" class="flex_4">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="预算年度："
            />
            <select-component
              ref="select_1"
              id="select_1"
              class="select_1"
              placeholder="选择年度"
              :compReadonly="false"
              v-model="modelOption.select_1"
              :optionItem="select1OptionItemsList"
            />
          </flex-component>
        </flex-component>
        <flex-component id="flex_5" ref="flex_5" class="flex_5">
          <flex-component id="flex_6" ref="flex_6" class="flex_6">
            <normal-component id="normal_1" ref="normal_1" class="normal_1">
              <text-component
                id="text_3"
                ref="text_3"
                class="text_3"
                text="预算总额"
              />
              <text-component
                id="text_4"
                ref="text_4"
                class="text_4"
                text="5,280,000"
              />
              <text-component
                id="text_5"
                ref="text_5"
                class="text_5"
                text="万元"
              />
            </normal-component>
            <image-component
              id="image_1"
              ref="image_1"
              class="image_1"
              fit=""
              src="8293837581582374.png"
            />
          </flex-component>
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <normal-component id="normal_2" ref="normal_2" class="normal_2">
              <text-component
                id="text_6"
                ref="text_6"
                class="text_6"
                text="已执行金额"
              />
              <text-component
                id="text_7"
                ref="text_7"
                class="text_7"
                text="3,856,000"
              />
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                text="万元"
              />
            </normal-component>
            <image-component
              id="image_2"
              ref="image_2"
              class="image_2"
              fit=""
              src="8293837839532070.png"
            />
          </flex-component>
          <flex-component id="flex_8" ref="flex_8" class="flex_8">
            <normal-component id="normal_3" ref="normal_3" class="normal_3">
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                text="执行进度"
              />
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                text="73%"
              />
              <text-component
                id="text_11"
                ref="text_11"
                class="text_11"
                text="已完成"
              />
            </normal-component>
            <image-component
              id="image_3"
              ref="image_3"
              class="image_3"
              fit=""
              src="8293837581582374.png"
            />
          </flex-component>
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <normal-component id="normal_4" ref="normal_4" class="normal_4">
              <text-component
                id="text_12"
                ref="text_12"
                class="text_12"
                text="剩余预算"
              />
              <text-component
                id="text_13"
                ref="text_13"
                class="text_13"
                text="1,424,000"
              />
              <text-component
                id="text_14"
                ref="text_14"
                class="text_14"
                text="万元"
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
        <normal-component id="normal_5" ref="normal_5" class="normal_5">
          <div id="search_1" class="search_1 search-render-box">
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 60px"> 单位 </span>
              <select-component
                ref="select_2"
                id="select_2"
                class="select_2"
                style="width: 200px"
                placeholder="请选择单位"
                :compReadonly="false"
                v-model="modelOption.select_2"
                :optionItem="select2OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 80px"> 预算类别 </span>
              <select-component
                ref="select_3"
                id="select_3"
                class="select_3"
                style="width: 200px"
                placeholder="请选择类别"
                :compReadonly="false"
                v-model="modelOption.select_3"
                :optionItem="select3OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 80px"> 预算状态 </span>
              <select-component
                ref="select_4"
                id="select_4"
                class="select_4"
                style="width: 200px"
                placeholder="请选择状态"
                :compReadonly="false"
                v-model="modelOption.select_4"
                :optionItem="select4OptionItemsList"
              />
            </div>
            <div class="search-item search-item-default">
              <span class="search-label" style="width: 60px"> 搜索 </span>
              <input-component
                ref="input_1"
                id="input_1"
                class="input_1"
                placeholder="预算编号/单位名称"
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
              max-height="480"
            >
              <!-- 表格列 -->
              <el-table-column
                prop="budgetNo"
                label="预算编号"
                width=""
                minWidth="140"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="unit"
                label="单位"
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
                prop="budgetAmount"
                label="预算金额(万元)"
                width=""
                minWidth="140"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="usedAmount"
                label="已使用金额(万元)"
                width=""
                minWidth="150"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="remainAmount"
                label="剩余金额(万元)"
                width=""
                minWidth="140"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="date"
                label="执行进度"
                width=""
                minWidth="180"
                align="center"
                :fixed="false"
                :show-overflow-tooltip="true"
              >
              </el-table-column>
              <el-table-column
                prop="status"
                label="预算状态"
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
                width="466"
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
                      buttonText="查看详情"
                    />
                    <button-component
                      icon=""
                      type="warning"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="修改"
                    />
                    <button-component
                      icon=""
                      type="success"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="提交审批"
                    />
                    <button-component
                      icon=""
                      type="info"
                      :style="{ 'margin-left': '10px' }"
                      plain
                      compSize="default"
                      buttonText="预算对比"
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
        width="700px"
        title="新建预算"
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
              ref="select_5"
              id="select_5"
              class="select_5"
              label-width="140px"
              label="预算年度"
              prop="select_5"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择预算年度',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择预算年度"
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
              label="预算单位"
              prop="select_6"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择预算单位',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择预算单位"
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
              label="资产类别"
              prop="select_7"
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
                  v-model="modelOption.select_7"
                  :optionItem="select7OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="input_2"
              id="input_2"
              class="input_2"
              label-width="140px"
              label="预算金额"
              prop="input_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入预算金额',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入预算金额(万元)"
                  v-model="modelOption.input_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_1"
              id="textarea_1"
              class="textarea_1"
              label-width="140px"
              label="购置计划"
              prop="textarea_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入购置计划',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入购置计划"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="购置理由"
              prop="textarea_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入购置理由',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入购置理由"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="预算说明"
              prop="textarea_3"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入预算说明"
                  v-model="modelOption.textarea_3"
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
        title="预算调整"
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
              ref="select_8"
              id="select_8"
              class="select_8"
              label-width="140px"
              label="原预算编号"
              prop="select_8"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择原预算',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择原预算编号"
                  :compReadonly="false"
                  v-model="modelOption.select_8"
                  :optionItem="select8OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_1"
              id="radio_1"
              class="radio_1"
              label-width="140px"
              label="调整类型"
              prop="radio_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择调整类型',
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
              ref="input_3"
              id="input_3"
              class="input_3"
              label-width="140px"
              label="调整金额"
              prop="input_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入调整金额',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <input-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入调整金额(万元)"
                  v-model="modelOption.input_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_4"
              id="textarea_4"
              class="textarea_4"
              label-width="140px"
              label="调整原因"
              prop="textarea_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入调整原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入调整原因"
                  rows="4"
                  v-model="modelOption.textarea_4"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_5"
              id="textarea_5"
              class="textarea_5"
              label-width="140px"
              label="调整后分配"
              prop="textarea_5"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请输入调整后预算分配说明"
                  v-model="modelOption.textarea_5"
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
        id="dialog_3"
        class="dialog_3"
        width="800px"
        title="预算详情"
        :cancelButtonVisible="false"
        confirmButtonText="关闭"
        v-model:dialogVisible="dialog3Flag"
      >
        <descriptions-component
          id="descriptions_1"
          class="descriptions_1"
          title="基本信息"
          :column="2"
          :descriptionsItem="descriptions1DescriptionsItem"
          :descriptionsData="descriptions1DescriptionsData"
        />
      </dialog-component>
      <dialog-component
        id="dialog_4"
        class="dialog_4"
        width="900px"
        title="预算对比分析"
        cancelButtonText="导出报表"
        confirmButtonText="关闭"
        v-model:dialogVisible="dialog4Flag"
      >
        <normal-component id="normal_6" ref="normal_6" class="normal_6">
          <text-component
            id="text_15"
            ref="text_15"
            class="text_15"
            text="预算执行对比"
          />
          <custom-1 class="custom_1" />
        </normal-component>
        <descriptions-component
          id="descriptions_2"
          class="descriptions_2"
          title="预算偏差分析"
          :column="2"
          :descriptionsItem="descriptions2DescriptionsItem"
          :descriptionsData="descriptions2DescriptionsData"
        />
      </dialog-component>
      <dialog-component
        id="dialog_5"
        class="dialog_5"
        width="1000px"
        title="历史预算查询"
        :cancelButtonVisible="false"
        confirmButtonText="关闭"
        v-model:dialogVisible="dialog5Flag"
      >
        <flex-component id="flex_10" ref="flex_10" class="flex_10">
          <select-component
            ref="select_9"
            id="select_9"
            class="select_9"
            placeholder="选择年度"
            :compReadonly="false"
            v-model="modelOption.select_9"
            :optionItem="select9OptionItemsList"
          />
          <select-component
            ref="select_10"
            id="select_10"
            class="select_10"
            placeholder="选择单位"
            :compReadonly="false"
            v-model="modelOption.select_10"
            :optionItem="select10OptionItemsList"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            buttonText="查询"
          />
        </flex-component>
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
            <!-- 表格列 -->
            <el-table-column
              prop="budgetNo"
              label="预算编号"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="year"
              label="年度"
              width=""
              minWidth="80"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="unit"
              label="单位"
              width=""
              minWidth="100"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="category"
              label="类别"
              width=""
              minWidth="100"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="budgetAmount"
              label="预算金额(万元)"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="usedAmount"
              label="执行金额(万元)"
              width=""
              minWidth="120"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="executeRate"
              label="执行率"
              width=""
              minWidth="90"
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
                    buttonText="查看"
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
            :page-sizes="[10, 20, 50]"
            v-model:current-page="table2PageNumber"
          >
          </el-pagination>
        </div>
      </dialog-component>
    </flex-component>
  </div>
</template>
<script>
import mixin from "./assetBudget";
import mixinConfig from "./assetBudgetConfig";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "assetBudget",
  components: {
    Custom1,
  },
  data() {
    return {
      modelOption: {
        select_2: "",
        select_1: "",
        textarea_3: "",
        textarea_4: "",
        textarea_1: "",
        textarea_2: "",
        select_8: "",
        select_7: "",
        radio_1: "",
        textarea_5: "",
        file_upload_1: "[]",
        select_9: "",
        select_4: "",
        select_3: "",
        select_6: "",
        select_5: "",
        input_1: "",
        input_2: "",
        select_10: "",
        input_3: "",
      },
      dialog5Flag: false,
      table2List: [
        {
          year: "2024",
          usedAmount: "738.00",
          executeRate: "98%",
          budgetNo: "YS2024001",
          unit: "技术部",
          budgetAmount: "750.00",
          id: "dOXLjW",
          category: "设备购置",
        },
        {
          year: "2024",
          usedAmount: "95.00",
          executeRate: "95%",
          budgetNo: "YS2024002",
          unit: "总部",
          budgetAmount: "100.00",
          id: "YhTEQq",
          category: "办公用品",
        },
        {
          year: "2024",
          usedAmount: "465.00",
          executeRate: "97%",
          budgetNo: "YS2024003",
          unit: "生产部",
          budgetAmount: "480.00",
          id: "bYmpon",
          category: "信息化设备",
        },
        {
          year: "2024",
          usedAmount: "72.00",
          executeRate: "96%",
          budgetNo: "YS2024004",
          unit: "财务部",
          budgetAmount: "75.00",
          id: "iyvbod",
          category: "办公用品",
        },
        {
          year: "2024",
          usedAmount: "180.00",
          executeRate: "100%",
          budgetNo: "YS2024005",
          unit: "技术部",
          budgetAmount: "180.00",
          id: "XWklYF",
          category: "车辆购置",
        },
        {
          year: "2024",
          usedAmount: "305.00",
          executeRate: "95%",
          budgetNo: "YS2024006",
          unit: "总部",
          budgetAmount: "320.00",
          id: "IOBJZR",
          category: "信息化设备",
        },
        {
          year: "2024",
          usedAmount: "1095.00",
          executeRate: "99%",
          budgetNo: "YS2024007",
          unit: "生产部",
          budgetAmount: "1100.00",
          id: "DevnCG",
          category: "设备购置",
        },
        {
          year: "2024",
          usedAmount: "50.00",
          executeRate: "91%",
          budgetNo: "YS2024008",
          unit: "技术部",
          budgetAmount: "55.00",
          id: "jeVPRA",
          category: "办公用品",
        },
      ],
      table2TableRow: {},
      table2PageNumber: 1,
      table2PageSize: 10,
      table2Total: 8,
      table2Selected: [],
      table2SortField: "",
      table2SortType: "",
      dialog4Flag: false,
      descriptions2DescriptionsData: {
        YuSuanShengYu3: "220.00万元",
        YuSuanZongE1: "800.00万元",
        ShiJiZhiXing2: "580.00万元",
        ZhiXingLu4: "73%",
        JieYueXiangMu6: "2项",
        ChaoZhiXiangMu5: "0项",
        PianChaShuoMing7:
          "整体执行良好，部分项目因供应商优惠实现成本节约，建议将节约资金调剂用于其他急需项目",
      },
      dialog3Flag: false,
      descriptions1DescriptionsData: {
        ZhiXingJinDu8: "73%",
        ZiChanLeiBie4: "设备购置",
        GouZhiJiHua10:
          "购置生产设备5台，包括数控机床、激光切割机等高精度设备，用于生产车间技术升级改造",
        ChuangJianShiJian14: "2025-01-15 10:30:00",
        YuSuanShuoMing12: "按季度分批采购，优先采购急需设备，确保生产连续性",
        GouZhiLiYou11:
          "现有设备老化严重，生产效率低下，且维护成本高，更新设备可提升生产效率30%以上",
        ShengYuJinE7: "220.00万元",
        YuSuanNianDu2: "2025年",
        YuSuanZhuangTai9: "执行中",
        YuSuanBianHao1: "YS2025001",
        YuSuanDanWei3: "技术部",
        YuSuanJinE5: "800.00万元",
        YiShiYongJinE6: "580.00万元",
        ChuangJianRen13: "张三",
      },
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          executeProgress: 73,
          assetCategory: "设备购置",
          usedAmount: "580.00",
          budgetNo: "YS2025001",
          unit: "技术部",
          budgetAmount: "800.00",
          remainAmount: "220.00",
          id: "XkyKRO",
          status: "执行中",
        },
        {
          executeProgress: 79,
          assetCategory: "办公用品",
          usedAmount: "95.00",
          budgetNo: "YS2025002",
          unit: "总部",
          budgetAmount: "120.00",
          remainAmount: "25.00",
          id: "EYweng",
          status: "执行中",
        },
        {
          executeProgress: 70,
          assetCategory: "信息化设备",
          usedAmount: "350.00",
          budgetNo: "YS2025003",
          unit: "生产部",
          budgetAmount: "500.00",
          remainAmount: "150.00",
          id: "cqjKaG",
          status: "已批准",
        },
        {
          executeProgress: 81,
          assetCategory: "办公用品",
          usedAmount: "65.00",
          budgetNo: "YS2025004",
          unit: "财务部",
          budgetAmount: "80.00",
          remainAmount: "15.00",
          id: "WKgkyT",
          status: "执行中",
        },
        {
          executeProgress: 0,
          assetCategory: "车辆购置",
          usedAmount: "0.00",
          budgetNo: "YS2025005",
          unit: "技术部",
          budgetAmount: "200.00",
          remainAmount: "200.00",
          id: "gvbDGf",
          status: "审批中",
        },
        {
          executeProgress: 80,
          assetCategory: "信息化设备",
          usedAmount: "280.00",
          budgetNo: "YS2025006",
          unit: "总部",
          budgetAmount: "350.00",
          remainAmount: "70.00",
          id: "ZixtjM",
          status: "执行中",
        },
        {
          executeProgress: 98,
          assetCategory: "设备购置",
          usedAmount: "1180.00",
          budgetNo: "YS2025007",
          unit: "生产部",
          budgetAmount: "1200.00",
          remainAmount: "20.00",
          id: "ofhabg",
          status: "执行中",
        },
        {
          executeProgress: 80,
          assetCategory: "办公用品",
          usedAmount: "48.00",
          budgetNo: "YS2025008",
          unit: "技术部",
          budgetAmount: "60.00",
          remainAmount: "12.00",
          id: "rfRvEW",
          status: "执行中",
        },
        {
          executeProgress: 0,
          assetCategory: "信息化设备",
          usedAmount: "0.00",
          budgetNo: "YS2025009",
          unit: "财务部",
          budgetAmount: "180.00",
          remainAmount: "180.00",
          id: "wuVkoN",
          status: "编制中",
        },
        {
          executeProgress: 100,
          assetCategory: "车辆购置",
          usedAmount: "400.00",
          budgetNo: "YS2025010",
          unit: "总部",
          budgetAmount: "400.00",
          remainAmount: "0.00",
          id: "SFjVkt",
          status: "已完成",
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
              tagName: "编制中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "编制中",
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
              tagName: "已批准",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "success",
              text: "",
              value: "已批准",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "执行中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "primary",
              text: "",
              value: "执行中",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "已完成",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "",
              text: "",
              value: "已完成",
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
          .text_2 {
            margin-right: 10px;
            margin: 0px 10px 0px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
          }
          .select_1 {
            width: 150px;
            box-sizing: border-box;
          }
        }
      }
      .flex_5 {
        margin: 0px 0px 15px 0px;
        border-radius: 10px;
        flex-wrap: nowrap;
        display: flex;
        gap: 1.5%;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 15px;
        justify-content: flex-start;
        .flex_6 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
          display: flex;
          width: 23.625%;
          box-sizing: border-box;
          justify-content: space-between;
          .normal_1 {
            flex: 1;
            box-sizing: border-box;
            .text_3 {
              margin: 0px 0px 10px 0px;
              color: #909399;
              display: block;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 10px;
            }
            .text_4 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: block;
            }
            .text_5 {
              margin: 5px 0px 0px 0px;
              color: #909399;
              display: block;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 5px;
            }
          }
          .image_1 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
        .flex_7 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f4fef2, #e7feee);
          display: flex;
          width: 23.625%;
          box-sizing: border-box;
          justify-content: space-between;
          .normal_2 {
            flex: 1;
            box-sizing: border-box;
            .text_6 {
              margin: 0px 0px 10px 0px;
              color: #909399;
              display: block;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 10px;
            }
            .text_7 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: block;
            }
            .text_8 {
              margin: 5px 0px 0px 0px;
              color: #909399;
              display: block;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 5px;
            }
          }
          .image_2 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
        .flex_8 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f6f6ff, #ededff);
          display: flex;
          width: 23.625%;
          box-sizing: border-box;
          justify-content: space-between;
          .normal_3 {
            flex: 1;
            box-sizing: border-box;
            .text_9 {
              margin: 0px 0px 10px 0px;
              color: #909399;
              display: block;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 10px;
            }
            .text_10 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: block;
            }
            .text_11 {
              margin: 5px 0px 0px 0px;
              color: #909399;
              display: block;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 5px;
            }
          }
          .image_3 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
        .flex_9 {
          padding: 20px;
          align-items: center;
          border-radius: 10px;
          flex-wrap: nowrap;
          background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
          display: flex;
          width: 23.625%;
          box-sizing: border-box;
          justify-content: space-between;
          .normal_4 {
            flex: 1;
            box-sizing: border-box;
            .text_12 {
              margin: 0px 0px 10px 0px;
              color: #909399;
              display: block;
              font-size: 14px;
              box-sizing: border-box;
              margin-bottom: 10px;
            }
            .text_13 {
              font-size: 24px;
              box-sizing: border-box;
              color: #303133;
              font-weight: bold;
              display: block;
            }
            .text_14 {
              margin: 5px 0px 0px 0px;
              color: #909399;
              display: block;
              font-size: 12px;
              box-sizing: border-box;
              margin-top: 5px;
            }
          }
          .image_4 {
            width: 50px;
            box-sizing: border-box;
            height: 50px;
          }
        }
      }
      .normal_5 {
        padding: 0px 0px 0px 0px;
        margin: 10px 0px 0px 0px;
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
          .select_2 {
            box-sizing: border-box;
          }
          .select_3 {
            box-sizing: border-box;
          }
          .select_4 {
            box-sizing: border-box;
          }
          .input_1 {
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
  width: 700px;
  box-sizing: border-box;
  .form_1 {
    box-sizing: border-box;
    .select_5 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_6 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_7 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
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
  }
}
.dialog_2 {
  width: 700px;
  box-sizing: border-box;
  .form_2 {
    box-sizing: border-box;
    .select_8 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .input_3 {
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
    .file_upload_1 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
.dialog_3 {
  width: 800px;
  box-sizing: border-box;
  .descriptions_1 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
.dialog_4 {
  width: 900px;
  box-sizing: border-box;
  .normal_6 {
    margin: 0px 0px 20px 0px;
    box-sizing: border-box;
    margin-bottom: 20px;
    .text_15 {
      margin: 0px 0px 15px 0px;
      color: #303133;
      display: block;
      box-sizing: border-box;
      font-size: 16px;
      margin-bottom: 15px;
      font-weight: bold;
    }
    .custom_1 {
      width: 100%;
      box-sizing: border-box;
      height: 350px;
    }
  }
  .descriptions_2 {
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
.dialog_5 {
  width: 1000px;
  box-sizing: border-box;
  .flex_10 {
    margin: 0px 0px 15px 0px;
    flex-wrap: nowrap;
    display: flex;
    gap: 15px;
    box-sizing: border-box;
    margin-bottom: 15px;
    justify-content: flex-start;
    .select_9 {
      width: 150px;
      box-sizing: border-box;
    }
    .select_10 {
      width: 150px;
      box-sizing: border-box;
    }
    .button_1 {
      box-sizing: border-box;
      margin-left: 0px;
    }
  }
  .table_2 {
    width: 100%;
    padding: 0px 0px 0px 0px;
    box-sizing: border-box;
  }
}
</style>
