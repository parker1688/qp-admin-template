<script setup lang="ts">
import { useDark, useWindowSize, useThrottleFn } from "@vueuse/core";
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import en from "element-plus/es/locale/lang/en";
import useAppStore from "./stores/modules/app";
import { ScreenEnum } from "./enums/appEnums";
const appStore = useAppStore();
const elConfig = ref({
  zIndex: 3000,
  locale:  computed(() => appStore.language === 'zhCn'?zhCn:en) ,
});
const isDark = useDark();
onMounted(async () => {

});
const { width } = useWindowSize();
watch(
  width,
  useThrottleFn((value) => {
    if (value > ScreenEnum.SM) {
      appStore.setMobile(false);
      appStore.toggleCollapsed(false);
    } else {
      appStore.setMobile(true);
      appStore.toggleCollapsed(true);
    }
    if (value < ScreenEnum.MD) {
      appStore.toggleCollapsed(true);
    }
  }),
  {
    immediate: true,
  }
);
</script>

<template>
  <el-config-provider :locale="elConfig.locale" :z-index="elConfig.zIndex">
    <router-view />
  </el-config-provider>
</template>

<style></style>
