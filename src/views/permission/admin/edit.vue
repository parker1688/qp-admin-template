<template>
  <div class='edit-popup'>
    <popup ref='popupRef' :title='popupTitle' :async='true' width='1000px' @confirm='handleSubmit' @close='handleClose'>
      <el-form ref='formRef' :model='formData' label-width='150px' :rules='formRules'>
        <el-row>
          <el-col :span="12">
            <el-form-item label='渠道名称' prop='username'>
              <el-input v-model='formData.username'  class="w-[280px]"   placeholder='请输入渠道名称' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='渠道管理员' prop='username'>
              <el-input v-model='formData.username'   class="w-[280px]"  placeholder='请输入渠道管理员' clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label='渠道分成' prop='username'>
              <el-input v-model='formData.username' class="w-[280px]"  placeholder='请输入渠道分成' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='渠道密码' prop='username'>
              <el-input v-model='formData.username' class="w-[280px]"  placeholder='请输入渠道密码' clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label='后台登录白名单ip' prop='username'>
              <el-input class="w-[280px]" v-model='formData.username'   placeholder='请输入后台登录白名单ip' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='API白名单' prop='username'>
              <el-input class="w-[280px]" v-model='formData.username'  placeholder='请输入API服务器ip' clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label='包网商类型' prop='username'>
              <el-input class="w-[280px]" v-model='formData.username'  placeholder='请输入API/包网商' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='合作方式' prop='username'>
              <el-select class="w-[280px]" v-model="formData.username">
                <el-option label="信用" value="信用" />
                <el-option label="现金" value="现金" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label='扣量比例' prop='username'>
              <el-input class="w-[280px]" v-model='formData.username'  placeholder='请输入扣量比例%' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='谷歌秘钥' prop='username'>
              <el-input class="w-[280px]"  v-model='formData.username'  placeholder='不填自动生成' clearable />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label='上级代理ID' prop='username'>
              <el-input class="w-[280px]" v-model='formData.username'  placeholder='请输入上级代理ID' clearable />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label='是否创建下级' prop='username'>
              <el-select class="w-[280px]" v-model="formData.username">
                <el-option label="是" value="是" />
                <el-option label="否" value="否" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label='说明' prop='remark'>
          <el-input v-model='formData.remark'  class="w-[760px]" type='textarea' :autosize='{ minRows: 4, maxRows: 6 }' placeholder='请输入备注' maxlength='200' show-word-limit/>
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
  return mode.value == 'edit' ? '编辑渠道' : '新增渠道'
})

const formData = reactive({
  id: '',
  username: '',
  nickname: '',
  role: '',
  remark: '',
  password: '',
})

const isRoot = computed(() => {
  return formData.role == '0'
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
