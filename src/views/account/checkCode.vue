<template>
  <div class="login flex flex-col">
    <div class="flex-1 flex items-center justify-center">
      <div class="login-card flex rounded-md">
        <div
          class="login-form bg-body flex flex-col justify-center px-10 py-10 md:w-[400px] w-[375px] flex-none mx-auto">
          <div class="text-center text-3xl font-medium solid">
            请输入6位数验证码
          </div>
          <el-form ref="formRef" :model="formData" size="large" :rules="rules">
            <el-form-item prop="validate_code">
              <el-input v-model="formData.validate_code" placeholder="请输入6位数验证码">
                <template #prepend>
                  <icon name="el-icon-Lock" />
                </template>
              </el-input>
            </el-form-item>
          </el-form>
          <el-button type="success" size="large" @click="handleSubmit">
            提交
          </el-button><br />
          <el-button type="warning" size="large" @click="handleBack">
            取消
          </el-button>
        </div>
      </div>
    </div>
    <layout-footer />
  </div>
</template>

<script setup lang="ts">
import { requestGameManageInfo, userManageApi } from "@/api/userManage";
import { PageEnum } from "@/enums/pageEnum";
import type { InputInstance, FormInstance } from 'element-plus'
import router from '@/router'
const showCode = ref(false);
const secret = ref("");
const qr = ref("");
const formRef = ref<FormInstance>()
const formData = reactive<requsetDataType[userManageApi.mfaValidate]>({
  validate_code: "",//	验证码
})

const rules = {
  validate_code: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    {
      pattern: /^\d{6}$/,
      message: '验证码必须为6位数字',
      trigger: 'blur'
    }
  ]
}


const handleSubmit = async () => {
  try {
    await formRef.value?.validate()
    const res = await requestGameManageInfo(userManageApi.mfaValidate, {
      validate_code: formData.validate_code
    }).then((res) => {
       if (res.msg) {
        ElMessage.error(res.msg);
      } else {
        router.push(PageEnum.INDEX)
      }
    });
  } catch (error) {
    // 处理错误逻辑
    console.error(error)
  }
}

const handleBack = async () => {
  router.push(PageEnum.LOGIN)
}

onMounted(() => {

});
</script>

<style lang="scss" scoped>
.login {
  background-image: url('./images/login_bg.png');
  @apply min-h-screen bg-no-repeat bg-center bg-cover;

  .login-card {
    height: 600px;
  }

  .scrollbar-demo-item {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 50px;
    text-align: center;
    border-radius: 4px;
    background: var(--el-color-primary-light-9);
    color: var(--el-color-primary);
    font-size: 13px;
  }

  .solid {
    border-bottom: #005cc5 1px solid;
    padding-bottom: 20px;
  }
}
</style>