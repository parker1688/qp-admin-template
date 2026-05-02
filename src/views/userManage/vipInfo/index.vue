<template>
  <div class="vipInfo">
    <el-card class="!border-none" shadow="never">
      <el-form class="mb-[-16px]" :model="formData" :inline="true">
        <el-form-item label="用户ID">
          <el-input class="w-[380px]" v-model="formData.user_id" placeholder="请输入用户ID" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="getUserInfoBut">查询</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card class="!border-none" shadow="never" v-if="userId && formData.user_id">
      <div class="title mb-[4px]">封停/解封</div>
      <el-form class="mb-[-8px]" label-width="auto" :model="formData" :inline="true">
        <el-form-item label="用户ID">
          {{ userId }}
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="formData.login_status">
            <el-radio border v-for="item in list1" :key="item.value" :label="item.value">{{ item.name }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <br />
        <el-form-item label="说明">
          <el-input class="w-[380px]" v-model="formData.remark" type="textarea" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="() => updateUserStatusBut(0)" v-perms="['userManage:vipInfo:check']">保存</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card class="!border-none" shadow="never" v-if="userId && formData.user_id">
      <div class="title mb-[4px]">补/扣设定</div>
      <el-form class="mb-[-8px]" label-width="auto" :model="amountData" :inline="true">
        <el-form-item label="类型">
          <el-radio-group v-model="amountData.opt_type">
            <el-radio border v-for="item in list2" :key="item.value" :label="item.value">{{ item.name }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <br />
        <el-form-item label="金额">
          <el-input class="w-[380px]" v-model="amountData.amount" type="number" placeholder="请输入金额" clearable />
        </el-form-item>
        <el-form-item label="流水倍数">
          <el-input class="w-[380px]" v-model="amountData.flow_multiple" type="number" placeholder="请输入流水倍数"
            clearable />
        </el-form-item>
        <!--          <el-form-item label="类型">-->
        <!--            <el-select class="w-[380px]" v-model="formData.currency">-->
        <!--              <el-option label="1" value="1" class="w-[380px]"/>-->
        <!--            </el-select>-->
        <!--          </el-form-item>-->
        <el-form-item label="说明">
          <!--            <el-select class="w-[380px]" v-model="amountData.remark">-->
          <!--              <el-option  label="1" value="1" />-->
          <!--            </el-select>-->
          <el-input class="w-[380px]" v-model="amountData.remark" type="textarea" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="moneyBut" v-perms="['userManage:vipInfo:check']"  >保存</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <!--      <el-card class="!border-none" shadow="never">-->
    <!--        <div class="title mb-[4px]">道具补/扣</div>-->
    <!--        <el-form  class="mb-[-8px]" label-width="auto" :model="formData" :inline="true">-->
    <!--          <el-form-item label="类型">-->
    <!--            <el-radio-group  v-model="formData.radio4">-->
    <!--              <el-radio border v-for="item in list3" :key="item.value"  :label="item.value">{{ item.name }}</el-radio>-->
    <!--            </el-radio-group>-->
    <!--          </el-form-item>-->
    <!--          <br/>-->
    <!--          <el-form-item label="数量">-->
    <!--            <el-input class="w-[380px]" v-model="formData.user_id" placeholder="请输入用户ID" clearable/>-->
    <!--          </el-form-item>-->
    <!--          <el-form-item label="道具类型">-->
    <!--            <el-input class="w-[380px]" v-model="formData.user_id" placeholder="请输入用户ID" clearable/>-->
    <!--          </el-form-item>-->
    <!--          <el-form-item label="说明">-->
    <!--            <el-input  class="w-[380px]" v-model="formData.textarea" type="textarea" />-->
    <!--          </el-form-item>-->
    <!--          <el-form-item>-->
    <!--            <el-button type="primary" @click="resetPage">保存</el-button>-->
    <!--          </el-form-item>-->
    <!--        </el-form>-->
    <!--      </el-card>-->
  </div>
</template>

<script lang="ts" setup>
import { getUserInfo, updateUserInfoStatus, userFcUserWalletManagerOpt } from "@/api/user";
import feedback from "@/utils/feedback";
const userId = ref('')
const userInfo = ref({})
const formData = reactive({
  user_id: '',
  remark: '',
  login_status: '',
});
const amountData = reactive({
  amount: '',
  opt_type: '',//金额类型
  flow_multiple: '', //流水倍数
  currency: '',  //类型
  remark: '',
});
const updateUserStatusBut = async (num: number) => {
  await feedback.confirm(+formData.login_status == 0 ? "是否解封用户" : "是否禁用用户？");
  await updateUserInfoStatus({
    is_free: (userInfo.value as any).is_free,
    merchant_code: (userInfo.value as any).merchant_code,
    ...formData
  });
  feedback.msgSuccess("保存成功");
  getUserInfoBut();
}

const moneyBut = async () => {
  amountData.amount = String(+amountData.amount)
  amountData.flow_multiple = String(+amountData.flow_multiple)
  await userFcUserWalletManagerOpt({
    user_id: formData.user_id,
    ...amountData
  })
  feedback.msgSuccess("保存成功");
  getUserInfoBut();
}


const getUserInfoBut = () => {
  let data = {
    user_id: formData.user_id
  }
  getUserInfo(data).then(res => {
    userInfo.value = res.data ? res.data[0] : ({} as any)
    userId.value = (userInfo.value as any).user_id ?? '0'
    formData.login_status = (userInfo.value as any).login_status
    formData.remark = (userInfo.value as any).remark
  })
}
const list1 = ref([
  { name: '封停', value: 1 },
  { name: '解封', value: 0 }
])
const list2 = ref([
  // {name:'补偿游戏币',value:1},
  // {name:'扣除游戏币',value:2},
  { name: '用户金额上分下分', value: 3 }
])
const list3 = ref([
  { name: '补偿道具', value: 1 },
  { name: '扣除道具', value: 2 },
])
onMounted(() => {
  userId.value = '0'
});
</script>

<style lang="scss">
.title {
  width: 100%;
  padding: 10px;
  font-weight: 600;
  background: rgb(197.7, 225.9, 255)
}

.vipInfo {
  .el-input {
    width: 380px !important;
  }
}
</style>
