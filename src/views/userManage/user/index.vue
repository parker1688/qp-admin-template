<template>
  <div class="admin">
    <el-card class="!border-none" shadow="never">
      <el-form ref="formRef" class="mb-[-16px]" label-width="auto" :model="formData" :inline="true">
        <el-form-item label="用户ID" class="w-[280px]">
          <el-input v-model="formData.user_id" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="手机号" class="w-[280px]">
          <el-input v-model="formData.tel" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="用户名" class="w-[280px]">
          <el-input v-model="formData.user_name" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="IP" class="w-[280px]">
          <el-input v-model="formData.register_ip" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="最后登录IP" class="w-[280px]">
          <el-input v-model="formData.last_login_ip" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label="MAC地址" class="w-[280px]">
          <el-input v-model="formData.regist_visitor_id" placeholder="请输入" clearable />
        </el-form-item>
        <el-form-item label='商户名' class="w-[280px]">
          <el-select placeholder="商馆选择" v-model="formData.merchant_code">
            <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
              :value="item.merchant_code" />
          </el-select>
        </el-form-item>
        <el-form-item label="注册时间" class="w-[380px]">
          <el-date-picker :shortcuts="shortcuts" type="daterange" start-placeholder="开始时间" end-placeholder="结束时间" v-model="dateRange"
            @change="handleDateChange"
            :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
            <template #range-separator>
              <el-icon><arrow-right /></el-icon>
            </template>
          </el-date-picker>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="resetPage">查询</el-button>
          <el-button @click="resetParams">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <el-card v-loading="pager.loading" class="mt-4 !border-none" shadow="never">
      <div class="flex">
        <div class="mt-1 mr-4">共有数据记录 {{ pager.count }}条
          <el-button type="primary" @click="handleRefresh" :loading="isRefreshing">
            <template #icon>
              <el-icon>
                <RefreshRight />
              </el-icon>
            </template>
            刷新
          </el-button>
          <el-button v-perms="['userManage:user:down']" type="primary" @click="deriveExport">
            <template #icon>
              <icon name="el-icon-Plus" />
            </template>
            生成EXCEL
          </el-button>
        </div>
      </div>
      <div class="mt-4">
        <el-table ref="tableRef" :data="pager.lists" style="width: 100%"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" width="55" />
          <el-table-column label="商户名" prop="merchant_code" :formatter="formatShopNameType" width="180" />
          <el-table-column label="用户ID" prop="user_id" width="150" />
          <el-table-column label="手机号" prop="tel" width="150" />
          <el-table-column label="金币余额" prop="ava_amount" width="150" />
          <el-table-column label="用户名" prop="user_name" width="150" />
          <el-table-column label="VIP等级" prop="level" width="150" />
          <el-table-column label="最后登录时间" prop="last_login_time" width="150" />
          <el-table-column label="设备类型" prop="website" width="150" />
          <el-table-column label="注册时间" prop="create_time" width="180" />
          <el-table-column label="IP地址" prop="register_ip" width="180" />
          <el-table-column label="最后登录IP" prop="last_login_ip" width="180" />
          <el-table-column label="可提款" prop="is_withdraw" width="120">
            <template #default="{ row }">
              <el-switch class="ml-2" inline-prompt v-perms="['userManage:user:check']"
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                inactive-text="禁用" :active-value="1" :inactive-value="2" @change="handleSwitchChange(row)"
                v-model="row.is_withdraw" />
            </template>
          </el-table-column>
          <el-table-column label="可领福利" prop="is_bonus" width="120">
            <template #default="{ row }">
              <el-switch class="ml-2" inline-prompt v-perms="['userManage:user:check']"
                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                inactive-text="禁用" :active-value="1" :inactive-value="2" @change="handleSwitchChange(row)"
                v-model="row.is_bonus" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="180" fixed="right" align="center">
            <template #default="{ row }">
              <el-button v-perms="['userManage:user:look']" type="primary" link @click="handleDetails(row)">
                查看
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="flex mt-4 justify-end">
        <pagination v-model="pager" @change="getLists" />
      </div>
    </el-card>
  </div>
</template>

<script lang="ts" setup name="user">
import * as gameManage from "@/api/gameManage";
import { requestGameManageInfo, userManageApi } from "@/api/userManage";
import { USER_KEY } from "@/enums/cacheEnums";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import useUserStore from '@/stores/modules/user';
import cache from "@/utils/cache";
import feedback from "@/utils/feedback";
import { formatDate,shortcuts } from "@/utils/util";
import { useRoute, useRouter } from "vue-router";
const router = useRouter();
const route = useRoute();
const roleArr = ref<string[]>([])
const isInitialized = ref(false);
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

// 表单数据 查询条件
const formData = reactive<requsetDataType[userManageApi.fcUserMaterialFindPage]>({
  user_id: "",//	用户id
  user_name: "",//	用户名字
  tel: "",//	手机号码
  real_name: "",//	支付宝姓名
  last_login_ip: "",//	最后登录IP
  register_ip: "",//	第一次注册IP
  regist_visitor_id: "",//	注册的mac 地址
  merchant_code: "",//	商户code
  startAt: "",//	注册开始时间
  endAt: "",//	注册结束时间
});

const dateRange = ref<[Date | null, Date | null]>([null, null]);


const { pager, getLists, resetPage } = usePaging({
  fetchFun: (data) => requestGameManageInfo(userManageApi.fcUserMaterialFindPage, data),
  params: formData,
});

const handleDetails = async (data: any) => {
  const detailPath = route.path.replace(/\/index$/, '/details');
  router.push({ path: detailPath, query: { id: data.user_id } });
};

const handleDateChange = (val: [Date, Date] | null | Event) => {
  if (!Array.isArray(val) || !val[0] || !val[1]) {
    formData.startAt = "";
    formData.endAt = "";
    return;
  }

  const isSameDay = val[0].toDateString() === val[1].toDateString();
  formData.startAt = formatDate(val[0]);
  formData.endAt = isSameDay
    ? formatDate(new Date(val[1].setHours(23, 59, 59, 999)))
    : formatDate(val[1]);
};

const resetParams = async () => {
  formData.user_id = "";
  formData.user_name = "";
  formData.tel = "";
  formData.real_name = "";
  formData.last_login_ip = "";
  formData.register_ip = "";
  formData.regist_visitor_id = "";
  formData.merchant_code = "";
  formData.startAt = "";
  formData.endAt = "";
  dateRange.value = [null, null]
  getLists();
}


const formatShopNameType = (row: any) => {
  const merchant = fcMerchantLists.value.find((item: any) => item.merchant_code == row.merchant_code);
  return merchant?.merchant_name || row.merchant_code || '';
}

const handleSwitchChange = async (row: any) => {
  if (!isInitialized.value) return;
  try {
    await requestGameManageInfo(
      userManageApi.fcUserMaterialUpdate,
      toRaw(row)
    )
    feedback.msgSuccess("状态更新成功")
    getLists()
  } catch (e) {
    feedback.msgError("状态更新失败")
  }
}

const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[userManageApi.fcUserMaterialFindPage][]) => {
  selectExportArr.value = data;
}

//批量导出xlsx
const deriveExport = async () => {
  const titleArr: string[] = [];
  if (selectExportArr.value.length <= 0) return;
  for (const key of Object.keys(selectExportArr.value[0])) {
    console.log(key)
    titleArr.push(nameWithKey[key] || "");
  }
  addExcel(selectExportArr.value, '支付渠道', titleArr, 'sheetName')
  tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
  user_id: "用户id",
  user_name: "用户名",
  nick_name: "用户名字昵称",
  currency: "货币类型",
  total_amount: "总金额",
  ava_amount: "可用金额",
  fronzen_amount: "冻结金额",
  is_lock: "钱包状态",
  tel: "手机号码",
  parent_id: "上级Id",
  agent_id: "代理Id",
  agent_name: "代理账号",
  sex: "性别",
  email: "电子邮箱",
  qq: "qq号",
  wx: "微信",
  alipay: "支付宝",
  alipay_realname: "支付宝姓名",
  address: "地址信息",
  birthday: "生日",
  level: "用户等级",
  vip: "vip显示",
  avatar: "头像路径",
  last_login_ip: "最后登录IP",
  register_ip: "第一次注册IP",
  visitor_id: "最后登录的mac 地址",
  regist_visitor_id: "注册的mac地址",
  merchant_code: "商户code",
  create_time: "注册创建时间",
  update_time: "修改时间",
}

const isRefreshing = ref(false);

const handleRefresh = async () => {
  isRefreshing.value = true;
  try {
    await getLists();
  } finally {
    isRefreshing.value = false;
  }
};

onMounted(async () => {
  getLists().then(() => {
    isInitialized.value = true;
  });
});
</script>
