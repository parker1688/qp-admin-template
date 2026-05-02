<template>
  <div class='edit-popup'>
    <popup ref='popupRef' :title='popupTitle' :async='true' width='1000px' @confirm='handleSubmit' @close='handleClose'>
      <el-form ref='formRef' :model='formData' label-width='150px' :rules='formRules'>
        <el-row>
          <el-col :span="8">
            <el-form-item label='渠道包ID' prop='username'>
              <el-input v-model='formData.username'  class="w-[180px]"   placeholder='不填/自动生成' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='版本号' prop='username'>
              <el-input v-model='formData.username'   class="w-[180px]"  placeholder='请输入' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='客户端类型' prop='username'>
              <el-select class="w-[280px]" v-model="formData.username">
                <el-option label="H5" value="H5" />
                <el-option label="PC" value="PC" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label='渠道包账号' prop='username'>
              <el-input v-model='formData.username' class="w-[180px]"  placeholder='请输入账号' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='关联渠道' prop='username'>
              <el-input v-model='formData.username' class="w-[180px]"  placeholder='请输入关联渠道' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='关联代理' prop='username'>
              <el-select class="w-[280px]" v-model="formData.username">
                <el-option label="代理1" value="代理1" />
                <el-option label="代理12" value="代理12" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label='渠道包密码' prop='username'>
              <el-input class="w-[280px]" v-model='formData.username'   placeholder='请输入密码' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='增长开关' prop='username'>
              <el-switch v-model="formData.username" active-text="开" inactive-text="关" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label='基础扣量' prop='username'>
              <el-input class="w-[180px]" v-model='formData.username'   placeholder='请输入' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='每天增长量' prop='username'>
              <el-input class="w-[180px]" v-model='formData.username'   placeholder='请输入' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='最终上限量' prop='username'>
              <el-input class="w-[180px]" v-model='formData.username'   placeholder='请输入' clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label='充值保底' prop='username'>
              <el-input class="w-[180px]" v-model='formData.username'   placeholder='请输入' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='税收保底' prop='username'>
              <el-input class="w-[180px]" v-model='formData.username'   placeholder='请输入' clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label='说明' prop='remark'>
          <el-input v-model='formData.remark'  class="w-[760px]" type='textarea' :autosize='{ minRows: 4, maxRows: 6 }' placeholder='请输入备注' maxlength='200' show-word-limit/>
        </el-form-item>
        <el-row v-if="mode == 'add'">
          <el-col :span="8" >
            <el-form-item label='批量创建' prop='username'>
              <el-input class="w-[180px]" v-model='formData.username'   placeholder='请输入数量' clearable />
            </el-form-item>
          </el-col>
        </el-row>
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
  return mode.value == 'edit' ? '编辑渠道包' : '添加渠道包'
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
