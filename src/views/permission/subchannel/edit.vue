<template>
  <div class='edit-popup'>
    <popup ref='popupRef' :title='popupTitle' :async='true' width='600px' @confirm='handleSubmit' @close='handleClose'>
      <el-form ref='formRef' :model='formData' label-width='150px' :rules='formRules'>
        <el-form-item label='说明' >
           <div>添加子账号</div>
        </el-form-item>
        <el-form-item label='说明' >
          <div>请输入更新的数据，关联渠道包用英文，逗号，分隔</div>
        </el-form-item>
        <el-form-item label='子账号' prop='username'>
          <el-input v-model='formData.username'  class="w-[300px]"   placeholder='请输入' clearable />
        </el-form-item>
        <el-form-item label='子账号' prop='username'>
          <el-input v-model='formData.username'  class="w-[300px]"   placeholder='请输入' clearable />
        </el-form-item>
        <el-form-item label='秘密' prop='username'>
          <el-input v-model='formData.username'  class="w-[300px]"   placeholder='请输入' clearable />
        </el-form-item>
        <el-form-item label='说明' prop='username'>
          <el-input v-model='formData.username'  class="w-[300px]"   placeholder='请输入' clearable />
        </el-form-item>
        <el-form-item label='关联渠道包' prop='username'>
          <el-input v-model='formData.username'  class="w-[300px]"   placeholder='请输入' clearable />
        </el-form-item>
      </el-form>
    </popup>
  </div>
</template>
<script lang='ts' setup>
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { add  ,edit, detail ,list } from '@/api/user'
import feedback from '@/utils/feedback'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
  return mode.value == 'edit' ? '编辑子渠道' : '添加子渠道'
})

const formData = reactive({
  id: '',
  username: '',
  nickname: '',
  remark: '',
  password: '',
})

const formRules = reactive({
  username: [
    {
      required: true,
      message: '请输入渠道',
      trigger: ['blur']
    }
  ],
  nickname: [
    {
      required: true,
      message: '请输入渠道',
      trigger: ['blur']
    }
  ],
})
const handleSubmit = async () => {
  await formRef.value?.validate()
  mode.value == 'edit' ? await (edit as any)(formData) : await (add as any)(formData)
  popupRef.value?.close()
  feedback.msgSuccess('操作成功')
  emit('success')
}

const open = (type = 'add') => {
  mode.value = type
  console.log(type)
  popupRef.value?.open()
}

const setFormData = async (row: any) => {
  const data = await (detail as any)({
    id: row.id
  })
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
