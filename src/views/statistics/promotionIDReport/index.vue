<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="推广ID" class="w-[280px]">
                    <el-input placeholder="推广ID" v-model="formData.invite_code" disabled />
                </el-form-item>
                <el-form-item class="w-[400px]" label="时间">
                    <el-date-picker type="daterange" disabled start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">搜索</el-button>
                </el-form-item>
                <!-- <el-form-item>
                    <el-button @click="resetParams">重置</el-button>
                </el-form-item> -->
            </el-form>
        </el-card>
        <el-space class="mt-[20px] ml-[20px]" wrap>
            <el-text class="mx-1">暂无地方第三方游戏记录</el-text>
            <el-button type="primary" @click="getLists">
                <template #icon>
                    <el-icon>
                        <RefreshRight />
                    </el-icon>
                </template>
                刷新
            </el-button>
            <!-- <el-button type="primary" @click="deriveExport">
                <template #icon>
                    <icon name="el-icon-Plus" />
                </template>
                生成EXCEL
            </el-button> -->
        </el-space>
        <div class="mt-4">
            <el-card class="!border-none" shadow="never">
                <el-table :ref="tableRef" :data="pager.lists" height="auto" @selection-change="handleSelectionChange">
                    <!-- <el-table-column type="selection" width="55" /> -->
                    <!-- <el-table-column label="商户名称" prop="" :formatter="formatShopNameType" width="180" /> -->
                    <el-table-column label="用户id" prop="user_id" width="180" />
                    <el-table-column label="充值累计" prop="recharge_amount" width="120" />
                    <el-table-column label="累计提现" prop="withdrawal_amount" width="120" />
                    <el-table-column label="累计返水" prop="rebate_amount" width="120" />
                    <el-table-column label="充提差" prop="sub_recharge_withdraw" width="120" />
                    <!-- <el-table-column label="财务杀率" prop="" width="120" />
                    <el-table-column label="下注倍数" prop="" width="120" /> -->
                    <el-table-column label="福利累计" prop="promotion_amount" width="120" />
                    <el-table-column label="累计输赢" prop="win_amount" width="120" />
                    <el-table-column label="有效投注" prop="valid_betamount" width="120" />
                </el-table>
                <div class="flex mt-4 justify-end">
                    <!-- <pagination v-model="pager" @change="getLists" /> -->
                </div>
            </el-card>
            <!-- <el-card class="fixed-card">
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
            </el-card> -->
        </div>
    </div>
</template>

<script lang="ts" setup name="admin">
import * as gameManage from "@/api/gameManage";
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { formatDate } from "@/utils/util";
const route = useRoute()
const dateRange = ref<[Date | null, Date | null]>([new Date(route.query.start?.toString() ?? ""), new Date(route.query.end?.toString() ?? "")]);
const fcMerchantVenueLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const formData = reactive<requsetDataType[statisticsApi.fcAgentReportFindAgentReportDetail]>({
    invite_code: Number(route.query.id?.toString()) || 0,// 邀请码
    start_at: route.query.start?.toString() ?? "",// 注册开始时间
    end_at: route.query.end?.toString() ?? ""// 注册结束时间
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.fcAgentReportFindAgentReportDetail, data),
    params: formData,
});

const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantVenueLists.value.find((item) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const resetParams = () => {
    getLists();
}
const handleSeach = async () => {
    getLists();
}

const getFcMerchantVenueLists = async () => {
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcMerchantVenueLists.value = res.data;
    });
}

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    if (!Array.isArray(val) || !val[0] || !val[1]) {
        return;
    }
    formData.start_at = formatDate(val[0]);
    formData.end_at = formatDate(val[1]);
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

}

onMounted(() => {
    getLists();
    // getFcMerchantVenueLists();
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