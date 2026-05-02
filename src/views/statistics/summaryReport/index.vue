<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop="merchant_code" label="商户" class="w-[280px]"  >
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="日期"  class="w-[400px]">
                    <el-date-picker type="date" placeholder="日期" v-model="dateRange" @change="handleDateChange" />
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
            <el-text class="mx-1">暂无地方第三方游戏记录</el-text>
            <el-button type="primary" @click="getLists">
                <template #icon>
                    <el-icon>
                        <RefreshRight />
                    </el-icon>
                </template>
                刷新
            </el-button>
            <el-button type="primary" @click="deriveExport" v-perms="['statistics:summaryReport:down']">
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
                    <el-table-column label="日期" sortable prop="day" width="120" />
                    <el-table-column label="商户名称" prop="merchant_name" width="120" />
                    <el-table-column label="累计输赢" sortable prop="bet_win" width="120" />
                    <el-table-column label="有效投注" sortable prop="bet_amount" width="120" />
                    <el-table-column label="游戏杀率" sortable prop="game_kill_rate" width="120" />
                    <el-table-column label="投注倍数" sortable prop="bet_multiple" width="120" />
                    <el-table-column label="注册人数" sortable prop="register_num" width="120" />
                    <el-table-column label="首充人数" sortable prop="first_deposit_num" width="120" />
                    <el-table-column label="注册充值率" sortable prop="register_deposit_rate" width="120" />
                    <el-table-column label="充值人数" sortable prop="deposit_num" width="120" />
                    <el-table-column label="充值笔数" sortable prop="deposit_count" width="120" />
                    <el-table-column label="新户充值金额" sortable prop="new_user_deposit_amount" width="150" />
                    <el-table-column label="新户首充金额" sortable prop="first_deposit_amount" width="150" />
                    <el-table-column label="新户充值笔数" sortable prop="new_user_deposit_count" width="150" />
                    <el-table-column label="登录人数" sortable prop="login_num" width="120" />
                    <el-table-column label="提现人数" sortable prop="withdraw_num" width="120" />
                    <el-table-column label="提现汇总" sortable prop="total_withdraw_amount" width="120" />
                    <el-table-column label="充提差" sortable prop="deposit_withdraw_sub_amount" width="120" />
                    <el-table-column label="投注人数" sortable prop="bet_num" width="120" />
                    <el-table-column label="微信充值" sortable prop="wx_deposit_amount" width="120" />
                    <el-table-column label="银行卡充值" sortable prop="bank_deposit_amount" width="120" />
                    <el-table-column label="福利汇总" sortable prop="promotion_amount" width="120" />
                    <el-table-column label="支付宝充值" sortable prop="alipay_deposit_amount" width="120" />
                    <el-table-column label="钱包充值" sortable prop="wallet_deposit_amount" width="120" />
                    <el-table-column label="数字人民币充值" sortable prop="num_cny_deposit_amount" width="120" />
                    <el-table-column label="USDT充值" sortable prop="usdt_deposit_amount" width="120" />
                    <el-table-column label="充值汇总" sortable prop="total_deposit_amount" width="120" />
                    <el-table-column label="支付宝提现" sortable prop="alipay_withdraw_amount" width="120" />
                    <el-table-column label="银行卡提现" sortable prop="bank_withdraw_amount" width="120" />
                    <el-table-column label="钱包提现" sortable prop="wallet_withdraw_amount" width="120" />
                    <el-table-column label="USDT提现" sortable prop="usdt_withdraw_amount" width="120" />
                    <el-table-column label="财务杀率" sortable prop="kill_rate" width="120" />
                    <el-table-column label="累计返水" sortable prop="rebate_amount" width="120" />
                    <el-table-column label="人工存款" sortable prop="admin_deposit_amount" width="120" />
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
            <!-- <el-card class="fixed-card">
                <div class="stats-container">
                    <div class="stat-item">
                        <span class="label">新增返水汇总</span>
                        <span class="value">{{ pager.otherData.success_count || 0 }}</span>
                    </div>
                    <div class="stat-item">
                        <span class="label">新增人工汇款汇总</span>
                        <span class="value">{{ pager.otherData.success_count || 0 }}</span>
                    </div>
                </div>
            </el-card> -->
        </div>
    </div>
</template>

<script lang="ts" setup name="admin">
import * as gameManage from "@/api/gameManage";
import { requestGameManageInfo, statisticsApi } from "@/api/statistics";
import { USER_KEY } from "@/enums/cacheEnums";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import useUserStore from "@/stores/modules/user";
import cache from "@/utils/cache";
import { formatDate } from "@/utils/util";
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const dateRange = ref<Date | null>(new Date());
const selectType = ref(0);
const formData = reactive<requsetDataType[statisticsApi.fcComplexReportFindPage]>({
    merchant_code: "",//	商户code
    day: formatDate(dateRange.value,true),//	日期 ： 年 - 月 - 日
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.fcComplexReportFindPage, data),
    params: formData,
	pageSize:20
});

const resetParams = () => {
    formData.day = "";
    formData.merchant_code = "";
    dateRange.value = null;
    getLists();
}
const handleSeach = async () => {
    getLists();
}

const handleDateChange = (val: Event | Date | null | undefined) => {
    if (!(val instanceof Date)) {
        formData.day = '';
        return;
    }
    formData.day = formatDate(val,true);
}

const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: any) => {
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
    addExcel(selectExportArr.value, '综合报表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    bet_win: "累计输赢",
    bet_amount: "有效投注",
    game_kill_rate: "游戏杀率",
    rebate_amount: "累计返水",
    bet_multiple: "投注倍数",
    register_num: "注册人数",
    first_deposit_num: "首充值人数",
    register_deposit_rate: "注册充值率",
    deposit_num: "充值人数",
    deposit_count: "充值笔数",
    first_deposit_amount: "新户首充金额",
    new_user_deposit_amount: "新户充值金额",
    new_user_first_deposit_amount: "新户首充金额",
    new_user_deposit_count: "新户充值笔数",
    login_num: "登录人数",
    withdraw_num: "提现人数",
    bet_num: "投注人数",
    promotion_amount: "福利汇总",
    alipay_deposit_amount: "支付宝充值",
    wx_deposit_amount: "微信充值",
    bank_deposit_amount: "银行卡充值",
    wallet_deposit_amount: "钱包充值",
    num_cny_deposit_amount: "数字人民币充值",
    usdt_deposit_amount: "USDT充值",
    admin_deposit_amount: "人工存款",
    total_deposit_amount: "充值汇总",
    alipay_withdraw_amount: "支付宝提现",
    bank_withdraw_amount: "银行卡提现",
    wallet_withdraw_amount: "钱包提现",
    usdt_withdraw_amount: "usdt提现",
    total_withdraw_amount: "提现汇总",
    deposit_withdraw_sub_amount: "充提差",
    kill_rate: "财务杀率",
    update_time: "统计时间"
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