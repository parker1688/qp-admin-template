<template>
  <div class="details">
    <tableList :list="tableTypeList" @tabChange="tabChange"></tableList>
    <div v-if="tableType == 'userInfo'">
      <UserInfo ref="UserInfoRef"></UserInfo>
    </div>
    <div v-if="tableType == 'loginInfo'">
      <login-info ref="loginRef"></login-info>
    </div>
    <div v-if="tableType == 'records'">
      <records ref="recordsRef"></records>
    </div>
  </div>
</template>

<script lang="ts" setup name="userDetails">
import tableList from '@/components/table-list/index.vue';
import { onMounted, ref } from 'vue';
import LoginInfo from './detail/loginInfo.vue';
import Records from './detail/records.vue';
import UserInfo from './detail/userInfo.vue';
const loginRef = shallowRef<InstanceType<typeof LoginInfo>>();
const recordsRef = shallowRef<InstanceType<typeof Records>>();
const UserInfoRef = shallowRef<InstanceType<typeof UserInfo>>();
const route = useRoute()
const tableType = ref('userInfo')
const userId = ref(route.query.id)
const tableTypeList = ref([
  { label: '用户信息', value: 'userInfo' },
  { label: '登录信息', value: 'loginInfo' },
  { label: '账变记录', value: 'records' }
])

const tabChange = async (it: any) => {
  tableType.value = it.value
  await nextTick();
  tableTypeBut(it.value)
}
const tableTypeBut = (it: any = tableType.value) => {
  if (it == 'loginInfo') {
    loginRef.value?.open(userId.value);
  } else if (it == 'records') {
    recordsRef.value?.open(userId.value);
  } else {
    UserInfoRef.value?.open(userId.value);
  }
}
onMounted(() => {
  tableTypeBut()
});
</script>

<style scoped></style>
