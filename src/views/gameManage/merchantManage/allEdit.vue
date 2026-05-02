<template>
  <div class='edit-popup'>
    <popup ref='popupRef' :title='popupTitle' :async='true' width='600px' @confirm='handleSubmit' @close='handleClose'>
      <el-form ref='formRef' :model='formData' label-width='150px' :rules='formRules'>
        <el-form-item label='管理员账号' prop='username'>
          <el-input v-model='formData.username' class="w-[300px]" placeholder='' clearable />
        </el-form-item>
        <el-form-item label='商户绑定' prop='username'>
          <el-select class="w-[280px]" v-model="formData.username">
            <el-option label="商户1" value="商户1" />
            <el-option label="商户2" value="商户2" />
          </el-select>
        </el-form-item>
      </el-form>
    </popup>
  </div>
</template>
<script lang='ts' setup>
import type { FormInstance } from 'element-plus'
import Popup from '@/components/popup/index.vue'
import { add, edit, detail, list } from '@/api/user'
import feedback from '@/utils/feedback'
const emit = defineEmits(['success', 'close'])
const formRef = shallowRef<FormInstance>()
const popupRef = shallowRef<InstanceType<typeof Popup>>()
const mode = ref('add')
const popupTitle = computed(() => {
  return mode.value == 'edit' ? '关联后台账号' : '关联后台账号'
})

const formData = reactive({
  id: '',
  username: '',
  nickname: '',
  remark: '',
  password: '',
  deptId: '',
  postId: ''
})

const formRules = reactive({
  username: [
    {
      required: true,
      message: '请输入渠道',
      trigger: ['blur']
    }
  ],
  password: [],
  passwordConfirm: []
})

const passwordConfirmValidator = (_rule: object, _value: string, callback: (error?: Error) => void) => {
  callback()
}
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
      //后端返回string类型做处理
      if (key === 'role') {
        //@ts-ignore
        formData[key] = Number(data[key])
        return
      }
      //@ts-ignore
      formData[key] = data[key]
    }
    Number(formData.deptId) == 0 && (formData.deptId = '')
    Number(formData.postId) == 0 && (formData.postId = '')
  }
  formRules.password = []
  formRules.passwordConfirm = [
    {
      validator: passwordConfirmValidator,
      trigger: 'blur'
    }
  ]
}

const handleClose = () => {
  emit('close')
}

defineExpose({
  open,
  setFormData
})
</script>
