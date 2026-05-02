<template>
  <div class="flex items-center px-2">
      <div class="mr-8">
        <el-dropdown  size="large" @command="dropdown">
          <el-button type="primary">
            {{ langName }}<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="zhCn">中文</el-dropdown-item>
              <el-dropdown-item command="en">English</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
      <div>
        信用额度：{{uStore?.Limit[0]}}/{{uStore?.Limit[1]}}
      </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import useAppStore from '@/stores/modules/app';
import useUserStore from '@/stores/modules/user'
// 获取当前应用程序的语言环境（locale）
const { locale } = useI18n();
const uStore = useUserStore()
const userStore =useAppStore()
const  langName= computed(() => (userStore as any).language=='zhCn'?'中文':'English');

const dropdown = (res:any) =>{
  locale.value = res;
  // 把实际所选中的语言存到store的app里
  userStore.setLanguage(locale.value);

}
</script>
