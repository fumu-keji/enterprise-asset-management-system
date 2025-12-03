<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <flex-component id="flex_1" ref="flex_1" class="flex_1">
        <text-component
          id="text_1"
          ref="text_1"
          class="text_1"
          text="员工资产门户"
        />
        <flex-component id="flex_2" ref="flex_2" class="flex_2">
          <input-component
            ref="input_1"
            id="input_1"
            class="input_1"
            placeholder="搜索我的资产"
            v-model="modelOption.input_1"
          />
          <button-component
            id="button_1"
            ref="button_1"
            class="button_1"
            icon="Bell"
            buttonText="消息通知"
          />
        </flex-component>
      </flex-component>
      <flex-component id="flex_3" ref="flex_3" class="flex_3">
        <flex-component id="flex_4" ref="flex_4" class="flex_4">
          <flex-component id="flex_5" ref="flex_5" class="flex_5">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              text="我的资产总数"
            />
            <text-component id="text_3" ref="text_3" class="text_3" text="12" />
          </flex-component>
          <image-component
            id="image_1"
            ref="image_1"
            class="image_1"
            fit=""
            src="8293837581582374.png"
          />
        </flex-component>
        <flex-component id="flex_6" ref="flex_6" class="flex_6">
          <flex-component id="flex_7" ref="flex_7" class="flex_7">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              text="待处理事项"
            />
            <text-component id="text_5" ref="text_5" class="text_5" text="3" />
          </flex-component>
          <image-component
            id="image_2"
            ref="image_2"
            class="image_2"
            fit=""
            src="8293837839532070.png"
          />
        </flex-component>
        <flex-component id="flex_8" ref="flex_8" class="flex_8">
          <flex-component id="flex_9" ref="flex_9" class="flex_9">
            <text-component
              id="text_6"
              ref="text_6"
              class="text_6"
              text="本月申请数"
            />
            <text-component id="text_7" ref="text_7" class="text_7" text="8" />
          </flex-component>
          <image-component
            id="image_3"
            ref="image_3"
            class="image_3"
            fit=""
            src="8293837581582374.png"
          />
        </flex-component>
        <flex-component id="flex_10" ref="flex_10" class="flex_10">
          <flex-component id="flex_11" ref="flex_11" class="flex_11">
            <text-component
              id="text_8"
              ref="text_8"
              class="text_8"
              text="待归还资产"
            />
            <text-component id="text_9" ref="text_9" class="text_9" text="2" />
          </flex-component>
          <image-component
            id="image_4"
            ref="image_4"
            class="image_4"
            fit=""
            src="8293837839532070.png"
          />
        </flex-component>
      </flex-component>
      <card-component
        id="card_4"
        class="card_4"
        shadow="always"
        title="我的资产列表"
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
            max-height="400px"
          >
            <!-- 表格列 -->
            <el-table-column
              prop="image"
              label="资产图片"
              width="120px"
              minWidth=""
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="name"
              label="资产名称"
              width=""
              minWidth="150px"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="code"
              label="资产编号"
              width=""
              minWidth="120px"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="category"
              label="资产类别"
              width=""
              minWidth="100px"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="receiveDate"
              label="领用日期"
              width=""
              minWidth="120px"
              align="center"
              :fixed="false"
              :show-overflow-tooltip="true"
            >
            </el-table-column>
            <el-table-column
              prop="status"
              label="使用状态"
              width=""
              minWidth="100px"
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
              fixed="right"
              label="操作"
              type="operateButton"
              width="300"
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
                    buttonText="报修"
                  />
                  <button-component
                    icon=""
                    type="info"
                    :style="{ 'margin-left': '10px' }"
                    plain
                    compSize="default"
                    buttonText="退库"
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
            plain
            type="primary"
            icon="Refresh"
            compSize="default"
            buttonText="刷新"
          />
        </template>
      </card-component>
      <flex-component id="flex_16" ref="flex_16" class="flex_16">
        <card-component
          id="card_5"
          class="card_5"
          shadow="always"
          title="最近申请记录"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_2" ref="normal_2" class="normal_2">
            <flex-component id="flex_17" ref="flex_17" class="flex_17">
              <normal-component id="normal_3" ref="normal_3" class="normal_3">
              </normal-component>
              <normal-component id="normal_4" ref="normal_4" class="normal_4">
                <flex-component id="flex_18" ref="flex_18" class="flex_18">
                  <text-component
                    id="text_10"
                    ref="text_10"
                    class="text_10"
                    text="领用申请"
                  />
                  <text-component
                    id="text_11"
                    ref="text_11"
                    class="text_11"
                    text="2024-01-15"
                  />
                </flex-component>
                <flex-component id="flex_19" ref="flex_19" class="flex_19">
                  <text-component
                    id="text_12"
                    ref="text_12"
                    class="text_12"
                    text="申请资产："
                  />
                  <text-component
                    id="text_13"
                    ref="text_13"
                    class="text_13"
                    text="ThinkPad X1 笔记本电脑"
                  />
                </flex-component>
                <flex-component id="flex_20" ref="flex_20" class="flex_20">
                  <text-component
                    id="text_14"
                    ref="text_14"
                    class="text_14"
                    text="审批状态："
                  />
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="success"
                    tagText="已批准"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
            <flex-component id="flex_21" ref="flex_21" class="flex_21">
              <normal-component id="normal_5" ref="normal_5" class="normal_5">
              </normal-component>
              <normal-component id="normal_6" ref="normal_6" class="normal_6">
                <flex-component id="flex_22" ref="flex_22" class="flex_22">
                  <text-component
                    id="text_15"
                    ref="text_15"
                    class="text_15"
                    text="报修申请"
                  />
                  <text-component
                    id="text_16"
                    ref="text_16"
                    class="text_16"
                    text="2024-01-10"
                  />
                </flex-component>
                <flex-component id="flex_23" ref="flex_23" class="flex_23">
                  <text-component
                    id="text_17"
                    ref="text_17"
                    class="text_17"
                    text="报修资产："
                  />
                  <text-component
                    id="text_18"
                    ref="text_18"
                    class="text_18"
                    text="办公椅 - 液压杆故障"
                  />
                </flex-component>
                <flex-component id="flex_24" ref="flex_24" class="flex_24">
                  <text-component
                    id="text_19"
                    ref="text_19"
                    class="text_19"
                    text="处理状态："
                  />
                  <tag-component
                    id="tag_2"
                    ref="tag_2"
                    class="tag_2"
                    type="warning"
                    tagText="维修中"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
            <flex-component id="flex_25" ref="flex_25" class="flex_25">
              <normal-component id="normal_7" ref="normal_7" class="normal_7">
              </normal-component>
              <normal-component id="normal_8" ref="normal_8" class="normal_8">
                <flex-component id="flex_26" ref="flex_26" class="flex_26">
                  <text-component
                    id="text_20"
                    ref="text_20"
                    class="text_20"
                    text="退库申请"
                  />
                  <text-component
                    id="text_21"
                    ref="text_21"
                    class="text_21"
                    text="2024-01-08"
                  />
                </flex-component>
                <flex-component id="flex_27" ref="flex_27" class="flex_27">
                  <text-component
                    id="text_22"
                    ref="text_22"
                    class="text_22"
                    text="退库资产："
                  />
                  <text-component
                    id="text_23"
                    ref="text_23"
                    class="text_23"
                    text="项目专用手机"
                  />
                </flex-component>
                <flex-component id="flex_28" ref="flex_28" class="flex_28">
                  <text-component
                    id="text_24"
                    ref="text_24"
                    class="text_24"
                    text="审批状态："
                  />
                  <tag-component
                    id="tag_3"
                    ref="tag_3"
                    class="tag_3"
                    type="info"
                    tagText="审批中"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
            <flex-component id="flex_29" ref="flex_29" class="flex_29">
              <normal-component id="normal_9" ref="normal_9" class="normal_9">
              </normal-component>
              <normal-component
                id="normal_10"
                ref="normal_10"
                class="normal_10"
              >
                <flex-component id="flex_30" ref="flex_30" class="flex_30">
                  <text-component
                    id="text_25"
                    ref="text_25"
                    class="text_25"
                    text="领用申请"
                  />
                  <text-component
                    id="text_26"
                    ref="text_26"
                    class="text_26"
                    text="2024-01-05"
                  />
                </flex-component>
                <flex-component id="flex_31" ref="flex_31" class="flex_31">
                  <text-component
                    id="text_27"
                    ref="text_27"
                    class="text_27"
                    text="申请资产："
                  />
                  <text-component
                    id="text_28"
                    ref="text_28"
                    class="text_28"
                    text="会议室投影仪"
                  />
                </flex-component>
                <flex-component id="flex_32" ref="flex_32" class="flex_32">
                  <text-component
                    id="text_29"
                    ref="text_29"
                    class="text_29"
                    text="审批状态："
                  />
                  <tag-component
                    id="tag_4"
                    ref="tag_4"
                    class="tag_4"
                    type="danger"
                    tagText="已驳回"
                  />
                </flex-component>
              </normal-component>
            </flex-component>
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="primary"
              icon="More"
              compSize="default"
              buttonText="查看全部"
            />
          </template>
        </card-component>
        <card-component
          id="card_6"
          class="card_6"
          shadow="always"
          title="待办提醒"
          headerColor="#000"
          :headerShow="true"
        >
          <normal-component id="normal_11" ref="normal_11" class="normal_11">
            <normal-component id="normal_12" ref="normal_12" class="normal_12">
              <flex-component id="flex_33" ref="flex_33" class="flex_33">
                <text-component
                  id="text_30"
                  ref="text_30"
                  class="text_30"
                  text="资产盘点通知"
                />
                <tag-component
                  id="tag_5"
                  ref="tag_5"
                  class="tag_5"
                  type="danger"
                  tagText="紧急"
                />
              </flex-component>
              <text-component
                id="text_31"
                ref="text_31"
                class="text_31"
                text="请在2024年1月20日前完成本月资产盘点，核对您名下的所有资产信息。"
              />
              <text-component
                id="text_32"
                ref="text_32"
                class="text_32"
                text="截止时间：2024-01-20"
              />
            </normal-component>
            <normal-component id="normal_13" ref="normal_13" class="normal_13">
              <flex-component id="flex_34" ref="flex_34" class="flex_34">
                <text-component
                  id="text_33"
                  ref="text_33"
                  class="text_33"
                  text="资产归还提醒"
                />
                <tag-component
                  id="tag_6"
                  ref="tag_6"
                  class="tag_6"
                  type="warning"
                  tagText="待处理"
                />
              </flex-component>
              <text-component
                id="text_34"
                ref="text_34"
                class="text_34"
                text="您领用的项目专用平板电脑将于3天后到期，请及时办理归还手续。"
              />
              <text-component
                id="text_35"
                ref="text_35"
                class="text_35"
                text="到期时间：2024-01-18"
              />
            </normal-component>
            <normal-component id="normal_14" ref="normal_14" class="normal_14">
              <flex-component id="flex_35" ref="flex_35" class="flex_35">
                <text-component
                  id="text_36"
                  ref="text_36"
                  class="text_36"
                  text="报修进度更新"
                />
                <tag-component
                  id="tag_7"
                  ref="tag_7"
                  class="tag_7"
                  tagText="信息"
                />
              </flex-component>
              <text-component
                id="text_37"
                ref="text_37"
                class="text_37"
                text="您提交的办公椅报修申请已完成维修，请验收确认资产状态。"
              />
              <text-component
                id="text_38"
                ref="text_38"
                class="text_38"
                text="更新时间：2024-01-15 14:30"
              />
            </normal-component>
            <normal-component id="normal_15" ref="normal_15" class="normal_15">
              <flex-component id="flex_36" ref="flex_36" class="flex_36">
                <text-component
                  id="text_39"
                  ref="text_39"
                  class="text_39"
                  text="审批通过通知"
                />
                <tag-component
                  id="tag_8"
                  ref="tag_8"
                  class="tag_8"
                  type="success"
                  tagText="已完成"
                />
              </flex-component>
              <text-component
                id="text_40"
                ref="text_40"
                class="text_40"
                text="您的笔记本电脑领用申请已通过审批，请到资产管理处办理领用手续。"
              />
              <text-component
                id="text_41"
                ref="text_41"
                class="text_41"
                text="通知时间：2024-01-15 10:00"
              />
            </normal-component>
          </normal-component>
          <template #operateButtonBox>
            <button-component
              plain
              type="danger"
              icon="Bell"
              compSize="default"
              buttonText="全部已读"
            />
          </template>
        </card-component>
      </flex-component>
      <dialog-component
        id="dialog_1"
        class="dialog_1"
        width="700px"
        title="新建领用申请"
        confirmButtonText="提交申请"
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
              ref="select_1"
              id="select_1"
              class="select_1"
              label-width="140px"
              label="资产分类"
              prop="select_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择资产分类',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择资产分类"
                  :compReadonly="false"
                  v-model="modelOption.select_1"
                  :optionItem="select1OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="select_2"
              id="select_2"
              class="select_2"
              label-width="140px"
              label="具体资产"
              prop="select_2"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择具体资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择具体资产"
                  :compReadonly="false"
                  v-model="modelOption.select_2"
                  :optionItem="select2OptionItemsList"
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
                  placeholder="请详细说明领用原因"
                  rows="4"
                  v-model="modelOption.textarea_1"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="date_range_picker_1"
              id="date_range_picker_1"
              class="date_range_picker_1"
              label-width="140px"
              label="预计使用时间"
              prop="date_range_picker_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择预计使用时间',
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
                  v-model:value="modelOption.date_range_picker_1"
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
        title="提交报修申请"
        confirmButtonText="提交报修"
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
              ref="select_3"
              id="select_3"
              class="select_3"
              label-width="140px"
              label="故障资产"
              prop="select_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择故障资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择故障资产"
                  :compReadonly="false"
                  v-model="modelOption.select_3"
                  :optionItem="select3OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_2"
              id="textarea_2"
              class="textarea_2"
              label-width="140px"
              label="故障描述"
              prop="textarea_2"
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
                  placeholder="请详细描述故障情况"
                  rows="4"
                  v-model="modelOption.textarea_2"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_1"
              id="radio_1"
              class="radio_1"
              label-width="140px"
              label="紧急程度"
              prop="radio_1"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择紧急程度',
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
              ref="file_upload_1"
              id="file_upload_1"
              class="file_upload_1"
              label-width="140px"
              label="故障图片"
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
        width="700px"
        title="申请退库归还"
        confirmButtonText="提交申请"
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
              ref="select_4"
              id="select_4"
              class="select_4"
              label-width="140px"
              label="退库资产"
              prop="select_4"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请选择退库资产',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <select-component
                  style="width: 100%"
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请选择退库资产"
                  :compReadonly="false"
                  v-model="modelOption.select_4"
                  :optionItem="select4OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_3"
              id="textarea_3"
              class="textarea_3"
              label-width="140px"
              label="退库原因"
              prop="textarea_3"
              required
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
              :rules="[
                {
                  trigger: ['blur', 'change'],
                  message: '请输入退库原因',
                  required: true,
                },
              ]"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="请说明退库原因"
                  v-model="modelOption.textarea_3"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="radio_2"
              id="radio_2"
              class="radio_2"
              label-width="140px"
              label="资产状态"
              prop="radio_2"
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
                  v-model="modelOption.radio_2"
                  :optionItem="radio2OptionItemsList"
                />
              </template>
            </web-form-item-component>
            <web-form-item-component
              ref="textarea_4"
              id="textarea_4"
              class="textarea_4"
              label-width="140px"
              label="备注"
              prop="textarea_4"
              :formDisabled="formDisabled"
              :formReadonly="formReadonly"
            >
              <template v-slot="{ formItemDisabled, formItemReadonly }">
                <textarea-component
                  :formItemReadonly="formItemReadonly"
                  :formItemDisabled="formItemDisabled"
                  placeholder="其他需要说明的信息"
                  v-model="modelOption.textarea_4"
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
import mixin from "./employeePortal";
import mixinConfig from "./employeePortalConfig";
export default {
  mixins: [mixin, mixinConfig],
  name: "employeePortal",
  components: {},
  data() {
    return {
      modelOption: {
        select_2: "",
        select_1: "",
        textarea_3: "",
        textarea_4: "",
        textarea_1: "",
        textarea_2: "",
        date_range_picker_1: "",
        radio_2: "",
        radio_1: "",
        file_upload_1: "[]",
        select_4: "",
        select_3: "",
        input_1: "",
      },
      dialog3Flag: false,
      dialog2Flag: false,
      dialog1Flag: false,
      table1List: [
        {
          image:
            "https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-30/8321892985339938.jpg",
          code: "NB-2024-001",
          receiveDate: "2024-01-10",
          name: "ThinkPad X1 笔记本电脑",
          id: "sMclLo",
          category: "电子设备",
          status: "使用中",
        },
        {
          image:
            "https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-30/8321892920328226.webp",
          code: "MO-2024-015",
          receiveDate: "2024-01-10",
          name: "Dell显示器27英寸",
          id: "evYzsK",
          category: "办公设备",
          status: "使用中",
        },
        {
          image:
            "https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-30/8321892710613026.webp",
          code: "KB-2024-023",
          receiveDate: "2024-01-12",
          name: "机械键盘",
          id: "nOSXov",
          category: "办公设备",
          status: "使用中",
        },
        {
          image:
            "https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-30/8321892605755426.jpg",
          code: "CH-2024-088",
          receiveDate: "2024-01-05",
          name: "办公椅",
          id: "ZNsWFl",
          category: "家具设备",
          status: "报修中",
        },
        {
          image:
            "https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-30/8321892542840866.webp",
          code: "TB-2024-012",
          receiveDate: "2023-12-20",
          name: "项目专用平板电脑",
          id: "AFVRPa",
          category: "电子设备",
          status: "待归还",
        },
      ],
      table1TableRow: {},
      table1PageNumber: 1,
      table1PageSize: 10,
      table1Total: 5,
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
              tagName: "待归还",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "warning",
              text: "",
              value: "待归还",
            },
            {
              insertType: "before",
              icon: "",
              tagName: "报修中",
              textColor: "",
              textFontSize: "",
              tagSize: "default",
              tagType: "info",
              text: "",
              value: "报修中",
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
    padding: 20px 20px 20px 20px;
    background-color: rgba(255, 255, 255, 1);
    overflow-x: auto;
    overflow-y: auto;
    overflow: auto;
    width: 100%;
    box-sizing: border-box;
    height: 100%;
    .flex_1 {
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
      .flex_2 {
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
    .flex_3 {
      margin: 0px 0px 15px 0px;
      flex-wrap: nowrap;
      display: flex;
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 15px;
      justify-content: space-between;
      .flex_4 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f2f9fe, #e6f4fe);
        display: flex;
        width: calc(25% - 11.25px);
        box-sizing: border-box;
        justify-content: space-between;
        height: 120px;
        .flex_5 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          flex-direction: column;
          justify-content: flex-start;
          display: flex;
          .text_2 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: flex;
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
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
      .flex_6 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f4fef2, #e7feee);
        display: flex;
        width: calc(25% - 11.25px);
        box-sizing: border-box;
        justify-content: space-between;
        height: 120px;
        .flex_7 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          flex-direction: column;
          justify-content: flex-start;
          display: flex;
          .text_4 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: flex;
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
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
      .flex_8 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f6f6ff, #ededff);
        display: flex;
        width: calc(25% - 11.25px);
        box-sizing: border-box;
        justify-content: space-between;
        height: 120px;
        .flex_9 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          flex-direction: column;
          justify-content: flex-start;
          display: flex;
          .text_6 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_7 {
            font-size: 28px;
            box-sizing: border-box;
            color: #909399;
            font-weight: bold;
            display: flex;
          }
        }
        .image_3 {
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
      .flex_10 {
        padding: 20px;
        align-items: center;
        border-radius: 8px;
        flex-wrap: nowrap;
        background: linear-gradient(to bottom, #f8fafc, #f1f5f9);
        display: flex;
        width: calc(25% - 11.25px);
        box-sizing: border-box;
        justify-content: space-between;
        height: 120px;
        .flex_11 {
          box-sizing: border-box;
          flex-wrap: nowrap;
          flex-direction: column;
          justify-content: flex-start;
          display: flex;
          .text_8 {
            margin: 0px 0px 10px 0px;
            color: #606266;
            display: flex;
            font-size: 14px;
            box-sizing: border-box;
            margin-bottom: 10px;
          }
          .text_9 {
            font-size: 28px;
            box-sizing: border-box;
            color: #e6a23c;
            font-weight: bold;
            display: flex;
          }
        }
        .image_4 {
          width: 50px;
          box-sizing: border-box;
          height: 50px;
        }
      }
    }
    .card_4 {
      width: 100%;
      margin: 0px 0px 15px 0px;
      box-sizing: border-box;
      margin-bottom: 15px;
      border-radius: 8px;
      .table_1 {
        padding: 0px 0px 0px 0px;
        box-sizing: border-box;
      }
    }
    .flex_16 {
      width: 100%;
      box-sizing: border-box;
      flex-wrap: nowrap;
      justify-content: space-between;
      display: flex;
      .card_5 {
        width: calc(50% - 7.5px);
        box-sizing: border-box;
        border-radius: 8px;
        .normal_2 {
          width: 100%;
          padding: 10px;
          box-sizing: border-box;
          .flex_17 {
            padding: 0px 0px 20px 0px;
            margin: 0px 0px 20px 0px;
            padding-bottom: 20px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 20px;
            border-bottom: 1px solid #ebeef5;
            justify-content: flex-start;
            .normal_3 {
              margin-right: 15px;
              background-color: #409eff;
              margin: 6px 15px 0px 0px;
              border-radius: 50%;
              width: 8px;
              box-sizing: border-box;
              margin-top: 6px;
              height: 8px;
            }
            .normal_4 {
              flex: 1;
              box-sizing: border-box;
              .flex_18 {
                margin: 0px 0px 8px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_10 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
                .text_11 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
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
                .text_12 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_13 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #303133;
                  display: flex;
                }
              }
              .flex_20 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_14 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .tag_1 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
          .flex_21 {
            padding: 0px 0px 20px 0px;
            margin: 0px 0px 20px 0px;
            padding-bottom: 20px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 20px;
            border-bottom: 1px solid #ebeef5;
            justify-content: flex-start;
            .normal_5 {
              margin-right: 15px;
              background-color: #67c23a;
              margin: 6px 15px 0px 0px;
              border-radius: 50%;
              width: 8px;
              box-sizing: border-box;
              margin-top: 6px;
              height: 8px;
            }
            .normal_6 {
              flex: 1;
              box-sizing: border-box;
              .flex_22 {
                margin: 0px 0px 8px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_15 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
                .text_16 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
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
                .text_17 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_18 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #303133;
                  display: flex;
                }
              }
              .flex_24 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_19 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .tag_2 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
          .flex_25 {
            padding: 0px 0px 20px 0px;
            margin: 0px 0px 20px 0px;
            padding-bottom: 20px;
            flex-wrap: nowrap;
            display: flex;
            box-sizing: border-box;
            margin-bottom: 20px;
            border-bottom: 1px solid #ebeef5;
            justify-content: flex-start;
            .normal_7 {
              margin-right: 15px;
              background-color: #e6a23c;
              margin: 6px 15px 0px 0px;
              border-radius: 50%;
              width: 8px;
              box-sizing: border-box;
              margin-top: 6px;
              height: 8px;
            }
            .normal_8 {
              flex: 1;
              box-sizing: border-box;
              .flex_26 {
                margin: 0px 0px 8px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_20 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
                .text_21 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
                }
              }
              .flex_27 {
                margin: 0px 0px 5px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 5px;
                justify-content: flex-start;
                .text_22 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_23 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #303133;
                  display: flex;
                }
              }
              .flex_28 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_24 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .tag_3 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
          .flex_29 {
            box-sizing: border-box;
            flex-wrap: nowrap;
            justify-content: flex-start;
            display: flex;
            .normal_9 {
              margin-right: 15px;
              background-color: #f56c6c;
              margin: 6px 15px 0px 0px;
              border-radius: 50%;
              width: 8px;
              box-sizing: border-box;
              margin-top: 6px;
              height: 8px;
            }
            .normal_10 {
              flex: 1;
              box-sizing: border-box;
              .flex_30 {
                margin: 0px 0px 8px 0px;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 8px;
                justify-content: space-between;
                .text_25 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #303133;
                  font-weight: bold;
                  display: flex;
                }
                .text_26 {
                  font-size: 12px;
                  box-sizing: border-box;
                  color: #909399;
                  display: flex;
                }
              }
              .flex_31 {
                margin: 0px 0px 5px 0px;
                align-items: center;
                flex-wrap: nowrap;
                display: flex;
                box-sizing: border-box;
                margin-bottom: 5px;
                justify-content: flex-start;
                .text_27 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .text_28 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #303133;
                  display: flex;
                }
              }
              .flex_32 {
                box-sizing: border-box;
                align-items: center;
                flex-wrap: nowrap;
                justify-content: flex-start;
                display: flex;
                .text_29 {
                  font-size: 13px;
                  box-sizing: border-box;
                  color: #606266;
                  display: flex;
                }
                .tag_4 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
              }
            }
          }
        }
      }
      .card_6 {
        width: calc(50% - 7.5px);
        box-sizing: border-box;
        border-radius: 8px;
        .normal_11 {
          width: 100%;
          padding: 10px;
          box-sizing: border-box;
          .normal_12 {
            border-left: 4px solid #f56c6c;
            padding: 15px;
            margin: 0px 0px 15px 0px;
            border-radius: 4px;
            background: linear-gradient(to bottom, #fef0f0, #fef5f5);
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_33 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_30 {
                font-size: 14px;
                box-sizing: border-box;
                color: #f56c6c;
                font-weight: bold;
                display: flex;
              }
              .tag_5 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .text_31 {
              margin: 0px 0px 8px 0px;
              color: #606266;
              display: block;
              font-size: 13px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_32 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
          .normal_13 {
            border-left: 4px solid #e6a23c;
            padding: 15px;
            margin: 0px 0px 15px 0px;
            border-radius: 4px;
            background: linear-gradient(to bottom, #fdf6ec, #fef9f0);
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_34 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_33 {
                font-size: 14px;
                box-sizing: border-box;
                color: #e6a23c;
                font-weight: bold;
                display: flex;
              }
              .tag_6 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .text_34 {
              margin: 0px 0px 8px 0px;
              color: #606266;
              display: block;
              font-size: 13px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_35 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
          .normal_14 {
            border-left: 4px solid #409eff;
            padding: 15px;
            margin: 0px 0px 15px 0px;
            border-radius: 4px;
            background: linear-gradient(to bottom, #f0f9ff, #f5fbff);
            box-sizing: border-box;
            margin-bottom: 15px;
            .flex_35 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_36 {
                font-size: 14px;
                box-sizing: border-box;
                color: #409eff;
                font-weight: bold;
                display: flex;
              }
              .tag_7 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .text_37 {
              margin: 0px 0px 8px 0px;
              color: #606266;
              display: block;
              font-size: 13px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_38 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
          .normal_15 {
            border-left: 4px solid #67c23a;
            padding: 15px;
            box-sizing: border-box;
            border-radius: 4px;
            background: linear-gradient(to bottom, #f0fdf4, #f5fef8);
            .flex_36 {
              margin: 0px 0px 10px 0px;
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              margin-bottom: 10px;
              justify-content: space-between;
              .text_39 {
                font-size: 14px;
                box-sizing: border-box;
                color: #67c23a;
                font-weight: bold;
                display: flex;
              }
              .tag_8 {
                box-sizing: border-box;
                display: inline-flex;
              }
            }
            .text_40 {
              margin: 0px 0px 8px 0px;
              color: #606266;
              display: block;
              font-size: 13px;
              box-sizing: border-box;
              margin-bottom: 8px;
            }
            .text_41 {
              font-size: 12px;
              box-sizing: border-box;
              color: #909399;
              display: flex;
            }
          }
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
    .select_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .select_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_1 {
      width: 100%;
      box-sizing: border-box;
    }
    .date_range_picker_1 {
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
    .select_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_1 {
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
  width: 700px;
  box-sizing: border-box;
  .form_3 {
    box-sizing: border-box;
    .select_4 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_3 {
      width: 100%;
      box-sizing: border-box;
    }
    .radio_2 {
      width: 100%;
      box-sizing: border-box;
    }
    .textarea_4 {
      width: 100%;
      box-sizing: border-box;
    }
  }
}
</style>
