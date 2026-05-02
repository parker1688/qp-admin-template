<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="类型" class="w-[280px]">
                    <el-select class="w-[280px]" v-model="selectType">
                        <el-option label="分组" :value="0" />
                        <el-option label="用户ID" :value="1" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商户名称" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择" @change="getPlayingGorupList">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item v-if="formData.merchant_code && selectType.valueOf() == 0" label="分组名称" class="w-[280px]">
                    <el-select v-model="formData.group_name" placeholder="名称选择">
                        <el-option v-for="item in playGroupLists" :key="item.id" :label="item.group_name"
                            :value="item.group_name" />
                    </el-select>
                </el-form-item>
                <el-form-item v-if="selectType.valueOf() == 1" prop="user_id" label="用户ID" class="w-[280px]">
                    <el-input placeholder="用户ID" v-model="formData.user_id"
                        @input="getNameWithMerchant(formData.user_id)" />
                </el-form-item>
                <!-- 
                <el-form-item prop='user_id'>
                    <el-input v-if="selectType === 0" class="w-[180px]" v-model="formData.user_id" placeholder="请输入玩家ID"
                        clearable />
                </el-form-item> -->
                <el-form-item class="w-[400px]" label="时间">
                    <el-date-picker :shortcuts="shortcuts" type="daterange" start-placeholder="开始时间" end-placeholder="结束时间" v-model="dateRange"
                        @change="handleDateChange"
						:disabled-date="disabledDate"
                       >
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">搜索</el-button>
                </el-form-item>
                <el-form-item>
                    <el-button @click="resetParams">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-space class="mt-[20px] ml-[20px]" wrap>
            <el-text class="mx-1">共有用户账目记录{{ pager.count || 0 }}条</el-text>
            <el-button type="primary" @click="getLists">
                <template #icon>
                    <el-icon>
                        <RefreshRight />
                    </el-icon>
                </template>
                刷新
            </el-button>
            <el-button type="primary" @click="deriveExport" v-perms="['statistics:playerAccountsReport:down']">
                <template #icon>
                    <icon name="el-icon-Plus" />
                </template>
                生成EXCEL
            </el-button>
        </el-space>
        <div class="mt-4">
            <el-card class="!border-none" shadow="never">
                <el-table :ref="tableRef" :data="pager.lists" height="auto" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户名称" prop="merchant_code" :formatter="formatShopNameType" width="" />
                    <el-table-column label="用户id" sortable prop="user_id" width="" />
                    <el-table-column label="充值累计" sortable prop="recharge_amount" width="" />
                    <el-table-column label="累计提现" sortable prop="withdrawal_amount" width="" />
                    <el-table-column label="累计返水" sortable prop="rebate_amount" width="" />
                    <el-table-column label="充提差" sortable prop="sub_recharge_with_draw" width="" />
                    <el-table-column label="财务杀率" sortable prop="fd_odds" width="" />
                    <el-table-column label="下注倍数" sortable prop="bet_multiple" width="" />
                    <el-table-column label="福利累计" sortable prop="promotion_amount" width="" />
                    <el-table-column label="累计输赢" sortable prop="win_amount" width="" />
                    <el-table-column label="有效投注" sortable prop="valid_betamount" width="" />
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
            <el-card class="fixed-card">
                <div class="stats-container">
                    <div class="stat-item">
                        <span class="label">有效投注</span>
                        <span class="value">{{ pager.otherData.sumValidBetAmount || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">游戏收益</span>
                        <span class="value">{{ pager.otherData.sumWinAmount || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">充值累计</span>
                        <span class="value">{{ pager.otherData.sumRechargeAmount || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">累计提现</span>
                        <span class="value">{{ pager.otherData.sumWithdrawalAmount || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">福利累计</span>
                        <span class="value">{{ pager.otherData.sumPromotionAmount || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">返水累计</span>
                        <span class="value">{{ pager.otherData.sumRebateAmount || 0 }}</span>
                    </div>
                </div>
            </el-card>
        </div>
    </div>
</template>

<script lang="ts" setup name="admin">
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import useUserStore from "@/stores/modules/user";
import feedback from "@/utils/feedback";
import { formatDate,shortcuts } from "@/utils/util";
import * as activity from "@/api/activity"
const dateRange = ref<[Date | null, Date | null]>([new Date(new Date().setHours(0, 0, 0, 0)), new Date(new Date().setHours(23, 59, 59, 999))]);
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const playGroupLists = ref<responseDataType[statisticsApi.userGroupFindPage][]>([]);
const selectType = ref(1);
const formData = reactive<requsetDataType[statisticsApi.fcUserReportFindPage]>({
    user_id: "",//	用户id
    merchant_code: "",//	商户code
    startAt: formatDate(dateRange.value[0]),//	注册开始时间
    endAt: formatDate(dateRange.value[1]),//	注册结束时间
    group_name: ""
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.fcUserReportFindPage, data),
    params: formData,
	pageSize:20
});
// 3. 禁用不符合条件的日期
const disabledDate = (time) => {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  const timeMonth = time.getMonth();
  const timeYear = time.getFullYear();
  
  // 只允许选择当月或前一个月
  return !(
    (timeYear === currentYear && timeMonth === currentMonth) || // 当月
    (timeYear === currentYear && timeMonth === currentMonth - 1) || // 前一个月（同一年）
    (currentMonth === 0 && timeYear === currentYear - 1 && timeMonth === 11) // 前一个月（跨年）
  );
};
const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantVenueLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}


const getNameWithMerchant = async (uid: string) => {
    if (uid.length < 9) return;
    await activity.requestGameManageInfo(activity.activityApi.fcUserMaterialMerchant, { user_id: uid }).then((res) => {
        if (res.msg) {
            feedback.msgError(res.msg);
        } else {
            let _info = res.data as any as responseDataType[activity.activityApi.fcUserMaterialMerchant];
            formData.merchant_code = _info.merchant_code;
        }
    });
}

const getPlayingGorupList = async (value: any) => {
    formData.group_name = "";
    await requestGameManageInfo(statisticsApi.userGroupFindPage, { merchant_code: value }).then(res => {
        playGroupLists.value = res.data;
    });
}

const resetParams = () => {
    formData.user_id = "";
    formData.merchant_code = "";
    formData.startAt = "";
    formData.endAt = "";
    dateRange.value = [null, null];
    getLists();
}
const handleSeach = async () => {
    getLists();
}

const handleDateChange = (val: [Date, Date] | null | Event) => {
      if (!Array.isArray(val)) {
	    // 防止清空选择
	    dateRange.value = [new Date(), new Date()];
	    return;
	  }
	   const [start, end] = val;
	    
	    // 如果跨月，则自动调整为开始日期所在月的最后一天
	    if (start.getMonth() !== end.getMonth() || start.getFullYear() !== end.getFullYear()) {
	      const lastDayOfMonth = new Date(start.getFullYear(), start.getMonth() + 1, 0);
	      dateRange.value = [start, lastDayOfMonth];
	    }
    const isSameDay = val[0].toDateString() === val[1].toDateString();
    formData.startAt = formatDate(val[0]);
    formData.endAt = isSameDay
        ? formatDate(new Date(val[1].setHours(23, 59, 59, 999)))
        : formatDate(val[1]);
}

const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[statisticsApi.fcBetRecordFindPage][]) => {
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
    addExcel(selectExportArr.value, '玩家账目报表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    user_id: "用户id",
    user_name: "用户名",
    recharge_amount: "充值累计",
    withdrawal_amount: "累计提现",
    valid_betamount: "有效投注",
    win_amount: "输赢累计",
    promotion_amount: "福利累计",
    rebate_amount: "累计返水",
    sub_recharge_with_draw: "充提差",
    fd_odds: "财务杀率",
    bet_multiple: "下注倍数",
    merchant_code: "商户code",
    create_time: "注册创建时间",
    update_time: "修改时间",
}

onMounted(() => {
    getLists();
});
</script>

<style scoped>
.fixed-card {
    position: sticky;
    top: 20px;
    margin-top: 10px;
    width: 280px;
    z-index: 1000;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    max-height: calc(100vh - 100px);
    overflow-y: auto;
    float: right;
}

.stats-container {
    padding: 12px;
}

.stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 8px 0;
    font-size: 14px;
}

.label {
    color: #606266;
    margin-right: 15px;
}

.value {
    color: #409eff;
    font-weight: 600;
    width: 80px;
    text-align: right;
}
</style>