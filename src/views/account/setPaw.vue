<template>
  <div class="login flex flex-col">
    <div class="flex-1 flex items-center justify-center">
      <div class="login-card flex rounded-md">
        <div class="login-form bg-body flex flex-col justify-center px-10 py-10 md:w-[500px] w-[475px] flex-none mx-auto">
          <div class="text-center text-3xl font-medium mb-8">修改密码</div>
          <el-form ref="formRef" :model="formData" size="large" label-width="70" :rules="rules">
            <el-form-item prop="old_password" label="初始密码">
              <el-input v-model="formData.old_password" show-password   placeholder="请输入初始密码">
                <template #prepend>
                  <icon name="el-icon-Lock" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="new_password"  label="新密码">
              <el-input  v-model="formData.new_password" show-password maxlength="12" placeholder="密码由6-12位数字和字母组合">
                <template #prepend>
                  <icon name="el-icon-Lock" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="confirm_password"  label="确认密码">
              <el-input  v-model="formData.confirm_password" show-password maxlength="12"  placeholder="请再次输入新密码">
                <template #prepend>
                  <icon name="el-icon-Lock" />
                </template>
              </el-input>
            </el-form-item>
          </el-form>
          <el-button type="primary" size="large"  @click="handleSubmit">
            提交
          </el-button>
        </div>
      </div>
    </div>
    <layout-footer />
  </div>
</template>

<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import {updataPassword } from "@/api/user";
import feedback from '@/utils/feedback'
import cache from '@/utils/cache'
import {USER_KEY} from "@/enums/cacheEnums";
import router from "@/router";
import {PageEnum} from "@/enums/pageEnum";
const formRef = ref<FormInstance>()

// 表单数据
const formData = reactive({
 // userName:'',
  old_password: '', // 当前密码
  new_password: '', // 新的密码
  confirm_password: '' // 确定密码
})
const regs = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,12}$/
const oldPasswordRules = (rule: object, value: string, callback: any) => {
  if (!value) callback(new Error('请输入当前密码'))
    callback()
  }
const newPasswordRules =  (rule: object, value: string, callback: any) => {
  try {
    if (!value){
      return callback(new Error('请输入新的密码'))
    } else if(!regs.test(value)) {
      return callback(new Error('密码由6-12位数字和字母的组合'));
    } else if (value === formData.old_password) {
      return callback(new Error('新密码不能与旧密码相同'));
    } else {
      callback()
    }
  }catch (e) {

  }
}
const confirmPasswordRules = (rule: object, value: string, callback: any) => {
    if (!value) callback(new Error('请再次输入密码'))
    if (value !== formData.new_password) callback(new Error('两次输入密码不一致!'))
    callback()
}
// 表单校验规则
const rules = reactive<object>({
  old_password: [
    {
      validator:oldPasswordRules,
      trigger: ['blur']
    }
  ],
  new_password: [
    {
      validator:newPasswordRules,
      trigger: ['blur']
    }
  ],
  confirm_password: [
    {
      validator: confirmPasswordRules,
      trigger: ['blur']
    }
  ]
})
// 设置个人设置
const  handleSubmit= async () => {

   await formRef.value?.validate()

  updataPasswordBut()
}

const updataPasswordBut=async()=>{
  await updataPassword(formData)
  feedback.msgSuccess('保存成功')
  router.push(PageEnum.LOGIN)
}

onMounted(() => {
 // const data= cache.get(USER_KEY)
 // formData.old_password=data?.password || ''
});
</script>

<style lang="scss" scoped>
.login {
  background-image: url('./images/login_bg.png');
  @apply min-h-screen bg-no-repeat bg-center bg-cover;
  .login-card {
    height: 450px;
  }
}
</style>
