<template>
  <div class="login flex flex-col">
    <div class="flex-1 flex items-center justify-center">
      <div class="login-card flex rounded-md">
        <div class="login-form bg-body flex flex-col justify-center px-10 py-10 md:w-[400px] w-[375px] flex-none mx-auto">
          <div class="flex justify-center text-center text-3xl font-medium mb-2">
            <img style="width:200px; height: 50px" src="./images/loginLogo.jpg"/>
          </div>
          <div class="text-center text-3xl font-medium mb-8">{{ config.webName }}</div>
          <el-form ref="formRef" :model="formData" size="large" :rules="rules">
            <el-form-item prop="userName">
              <el-input v-model.trim="formData.userName" placeholder="请输入账号" @keyup.enter="handleEnter">
                <template #prepend>
                  <icon name="el-icon-User" />
                </template>
              </el-input>
            </el-form-item>
            <el-form-item prop="password">
              <el-input ref="passwordRef" v-model="formData.password" show-password placeholder="请输入密码" @keyup.enter="handleEnter">
                <template #prepend>
                  <icon name="el-icon-Lock" />
                </template>
              </el-input>
            </el-form-item>
          </el-form>
<!--          <div class="mb-5">-->
<!--            <el-checkbox v-model="remAccount" label="记住账号"></el-checkbox>-->
<!--          </div>-->
          <el-button type="primary" size="large" :loading="isLock" @click="lockLogin">
            登录
          </el-button>
        </div>
      </div>
    </div>
    <layout-footer />
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive, ref, shallowRef } from 'vue'
import type { InputInstance, FormInstance } from 'element-plus'
import LayoutFooter from '@/layout/components/footer.vue'
import useAppStore from '@/stores/modules/app'
import useUserStore from '@/stores/modules/user'
import cache from '@/utils/cache'
import { ACCOUNT_KEY } from '@/enums/cacheEnums'
import { PageEnum } from '@/enums/pageEnum'
import { useLockFn } from '@/hooks/useLockFn'
const passwordRef = shallowRef<InputInstance>()
const formRef = shallowRef<FormInstance>()
const appStore = useAppStore()
const userStore = useUserStore()
const route = useRoute()
const router = useRouter()
const remAccount = ref(false)
const config = computed(() => appStore.config)
// const formData = reactive({
//   userName: 'admin/admin1',
//   password: '1234qwer',
//   key:'037908'
// })
const formData = reactive({
  userName: '',
  password: '',
  key:''
})
const rules = {
  userName: [
    {
      required: true,
      message: '请输入账号',
      trigger: ['blur']
    }
  ],
  password: [
    {
      required: true,
      message: '请输入密码',
      trigger: ['blur']
    }
  ]
}
// 回车按键监听
const handleEnter = () => {
  if (!formData.password) {
    return passwordRef.value?.focus()
  }
  handleLogin()
}
// 登录处理
const handleLogin = async () => {
  await formRef.value?.validate()
  // 记住账号，缓存
  cache.set(ACCOUNT_KEY, {
    remember: remAccount.value,
    userName: remAccount.value ? formData.userName : ''
  })
  await userStore.login(formData)
  const {
    query: { redirect }
  } = route
  const path = typeof redirect === 'string' ? redirect : PageEnum.INDEX
  router.push(path)
}
const { isLock, lockFn: lockLogin } = useLockFn(handleLogin)

onMounted(() => {
  const value = cache.get(ACCOUNT_KEY)
  if (value?.remember) {
    remAccount.value = value.remember
    formData.userName = value.userName
  }
})
</script>

<style lang="scss" scoped>
.login {
  background-image: url('./images/login_bg.png');
  @apply min-h-screen bg-no-repeat bg-center bg-cover;
  .login-card {
    height: 500px;
  }
}
</style>
