<template>
  <div class='edit-popup'>
    <popup ref='popupRef' :title='popupTitle' :async='true' width='1000px' @confirm='handleSubmit' @close='handleClose'>
      <el-form ref='formRef' :model='formData' label-width='150px' :rules='formRules'>
        <el-row>
          <el-col :span="12">
            <el-form-item label='商户名称' prop='merchant_name'>
              <el-input v-model='formData.merchant_name' class="w-[280px]" :disabled="mode.valueOf() == 'edit'"
                placeholder='请输入商户名称' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='包网code' prop='merchant_code'>
              <el-input class="w-[280px]" :disabled="mode.valueOf() == 'edit'" v-model='formData.merchant_code'
                placeholder='请输入包网code' clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
          </el-col>
          <el-col :span="12">
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label='状态' prop='status'>
              <el-select class="w-[280px]" v-model.number="formData.status">
                <el-option label="开启" :value="1" />
                <el-option label="关闭" :value="2" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <!-- <el-form-item label='扣量比例' prop='split'>
              <el-input class="w-[270px]" placeholder='请输入扣量比例%' clearable />%
            </el-form-item> -->
          </el-col>

        </el-row>
        <el-form-item label='说明'>
          <el-input class="w-[760px]" prop='prefix' v-model="formData.prefix" type='textarea'
            :autosize='{ minRows: 4, maxRows: 6 }' placeholder='请输入备注' maxlength='200' show-word-limit />
        </el-form-item>
      </el-form>
    </popup>
  </div>
</template>
<script lang='ts' setup>
import { gameManageApi, requestGameManageInfo } from "@/api/gameManage";
import Popup from '@/components/popup/index.vue';
import feedback from '@/utils/feedback';
import type { FormInstance } from 'element-plus';
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
  return mode.value == 'edit' ? '编辑商户' : '新增商户'
})

const formData = reactive<requsetDataType[gameManageApi.fcMerchantUpdate]>({
  id: "",//id
  merchant_name: '',
  merchant_code: '',
  status: 1,
  prefix: ''
});

const isRoot = computed(() => {
  // return formData.role == '0'
  return false;
});

const formRules: any = reactive({
  merchant_name: [
    {
      required: true,
      message: '请输入商户名称',
      trigger: ['blur']
    },
    { min: 3, max: 10, message: '商户名称长度在 3 到 10 个字符', trigger: 'blur' },
  ],
  status: [
    {
      required: true,
      message: '请选择状态',
      trigger: ['blur']
    }
  ],
  merchant_code: [
    {
      required: true,
      message: '请输入包网code',
      trigger: ['blur']
    }
  ],
  prefix: [{
    required: true,
    message: '请输入前缀',
    trigger: ['blur']
  }]
});

const handleSubmit = async () => {
  await formRef.value?.validate();
  let res;
  if (mode.value == 'edit') {
    res = await requestGameManageInfo(gameManageApi.fcMerchantUpdate, formData);
  } else {
    res = await requestGameManageInfo(gameManageApi.fcMerchantSave, formData);
  }
  popupRef.value?.close()
  if (res.success) {
    feedback.msgSuccess('操作成功')
    emit('success');
  } else {
    feedback.alertError(res.msg);
    emit('close');
  }
}

const open = (type = 'add') => {
  mode.value = type
  popupRef.value?.open()
}

const setFormData = (data: any) => {
  for (const key in formData) {
    if (data[key] != null && data[key] != undefined) {
      //@ts-ignore
      formData[key] = data[key]
    }
  }
}


const handleClose = () => {
  emit('close')
}

defineExpose({
  open,
  setFormData
})
</script>
