<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]" label="商户选择">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label='交易类型' class="w-[260px]">
                    <el-select v-model="formData.funding_type">
                        <el-option v-for="(its, index) in fundingTypeList" :key="index" :label="its.name"
                            :value="its.type" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="user_id" class="w-[280px]" label="玩家ID">
                    <el-input placeholder="玩家ID" v-model="formData.user_id" clearable />
                </el-form-item>
                <el-form-item prop="user_name" class="w-[280px]" label="用户账号">
                    <el-input placeholder="用户账号" v-model="formData.user_name" clearable />
                </el-form-item>
                <el-form-item class="w-[380px]" label="时间">
                    <el-date-picker :shortcuts="shortcuts" type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="seachInfo">查询</el-button>
                    <el-button type="primary" @click="handleRestParams">重置</el-button>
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
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  style="width: 100%" @selection-change="">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户名称" prop="merchant_code" :formatter="formatShopNameType" width="" />
                    <el-table-column label="交易ID" prop="id" width="" />
                    <el-table-column label="用户ID" prop="user_id" width="" />
                    <el-table-column label="用户账号" prop="user_name" width="" />
                    <el-table-column label="交易类型" prop="funding_type" :formatter="getFundingType" width="" />
                    <!-- <el-table-column label="支付类型" prop="user_name" width="150" /> -->
                    <el-table-column label="交易子类型" prop="funding_subtype" width="" />
                    <el-table-column label="交易时间" prop="create_time" width="" />
                    <el-table-column label="交易金额" prop="amount" width="" />
                    <el-table-column label="初始金额" prop="transcation_before" width="" />
                    <el-table-column label="结束金额" prop="transcation_after" width="" />
                    <!-- <el-table-column label="拉单时间" prop="amount" width="180" /> -->
                    <el-table-column label="完成时间" prop="create_time" width="" />
                    <!-- <el-table-column label="支付状态" prop="amount" width="180" /> -->
                    <!-- <el-table-column label="管理员" prop="update_by" width="180" /> -->
                    <el-table-column label="备注" prop="remark" width="" >
						
						<template #default="{row}">
						      <div class="no-wrap-cell">{{row.remark}}</div>
						    </template>
					</el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
        <el-card v-if="pager.otherData.quotaCovertStatis" class="fixed-card">
            <div class="stats-container">
                <span class="label">额度转换:</span>
                <div class="stats-columns">
                    <div class="stat-column">
                        <div class="column-title">转入</div>
                        <div v-for="item in pager.otherData.quotaCovertStatis.depositItems" :key="item.name"
                            class="stat-item">
                            <span class="value">{{ item.name }}:{{ item.value || 0 }}</span>
                        </div>
                        <div class="stat-total">
                            总转入额:{{ pager.otherData.quotaCovertStatis.depositSumAmount || 0 }}
                        </div>
                    </div>
                    <div class="stat-column">
                        <div class="column-title">转出</div>
                        <div v-for="item in pager.otherData.quotaCovertStatis.withdrawItems" :key="item.name"
                            class="stat-item">
                            <span class="value">{{ item.name }}:{{ item.value || 0 }}</span>
                        </div>
                        <div class="stat-total">
                            总转出额:{{ pager.otherData.quotaCovertStatis.withdrawSumAmount || 0 }}
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card v-if="pager.otherData.onlineDepositStatis" class="fixed-card1">
            <div class="stats-container">
                <span class="label">在线存款:</span>
                <div class="stats-columns">
                    <div class="stat-column">
                        <div v-for="item in pager.otherData.onlineDepositStatis.items" :key="item.name"
                            class="stat-item">
                            <span class="value">{{ item.name }}:{{ item.value || 0 }}</span>
                        </div>
                        <div class="stat-total">
                            总在线存款:{{ pager.otherData.onlineDepositStatis.sumAmount || 0 }}
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card v-if="pager.otherData.manualDepositStatis" class="fixed-card1">
            <div class="stats-container">
                <span class="label">手动存款:</span>
                <div class="stats-columns">
                    <div class="stat-column">
                        <div v-for="item in pager.otherData.manualDepositStatis.items" :key="item.name"
                            class="stat-item">
                            <span class="value">{{ item.name }}:{{ item.value || 0 }}</span>
                        </div>
                        <div class="stat-total">
                            总手动存款:{{ pager.otherData.manualDepositStatis.sumAmount || 0 }}
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card v-if="pager.otherData.wthdrawStatis" class="fixed-card1">
            <div class="stats-container">
                <span class="label">提款:</span>
                <div class="stats-columns">
                    <div class="stat-column">
                        <div v-for="item in pager.otherData.wthdrawStatis.items" :key="item.name" class="stat-item">
                            <span class="value">{{ item.name }}:{{ item.value || 0 }}</span>
                        </div>
                        <div class="stat-total">
                            总提款:{{ pager.otherData.wthdrawStatis.sumAmount || 0 }}
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card v-if="pager.otherData.promotionStatis" class="fixed-card1">
            <div class="stats-container">
                <span class="label">优惠:</span>
                <div class="stats-columns">
                    <div class="stat-column">
                        <div v-for="item in pager.otherData.promotionStatis.items" :key="item.name" class="stat-item">
                            <span class="value">{{ item.name }}:{{ item.value || 0 }}</span>
                        </div>
                        <div class="stat-total">
                            总优惠:{{ pager.otherData.promotionStatis.sumAmount || 0 }}
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
        <el-card v-if="pager.otherData.rebateStatis" class="fixed-card1">
            <div class="stats-container">
                <span class="label">反水:</span>
                <div class="stats-columns">
                    <div class="stat-column">
                        <div v-for="item in pager.otherData.rebateStatis.items" :key="item.name" class="stat-item">
                            <span class="value">{{ item.name }}:{{ item.value || 0 }}</span>
                        </div>
                        <div class="stat-total">
                            总反水:{{ pager.otherData.rebateStatis.sumAmount || 0 }}
                        </div>
                    </div>
                </div>
            </div>
        </el-card>
    </div>
</template>

<script lang="ts" setup name="user">
import { userFcTranscation } from "@/api/user";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { formatDate,shortcuts } from "@/utils/util";
import useUserStore from "@/stores/modules/user";
import { financeApi, requestGameManageInfo } from "@/api/finance";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

const dateRange = ref<[Date | null, Date | null]>([new Date(new Date().setHours(0, 0, 0, 0)), new Date(new Date().setHours(23, 59, 59, 999))]);
// 表单数据 查询条件
const formData = reactive<requsetDataType[financeApi.fcTranscationCashflow]>({
    merchant_code: "",//	商户code
    funding_type: "",//	交易类型
    user_id: "",//	玩家ID
    user_name: "",//	用户账号
    startAt: formatDate(dateRange.value[0]),//	开始时间
    endAt: formatDate(dateRange.value[1]),//	结束时间
});

const fundingTypeList = ref([
    { name: '公司入款', type: 1 },       // 加款
    { name: '在线存款', type: 2 },        // 加款
    { name: '手动存款', type: 3 },        // 加款
    { name: '提款', type: 4 },            // 扣款
    { name: '优惠', type: 5 },            // 加款
    { name: '返水', type: 6 },            // 加款
    { name: '手续费', type: 7 },          // 扣款
    { name: '管理员添加', type: 8 },      // 加款
    { name: '管理员扣除', type: 9 },      // 扣款
    { name: '额度转换', type: 10 },       // 加/扣（平台转入为加，转出为扣）
    { name: '提款拒绝', type: 11 },       // 加款（退回）
    { name: '代理充值', type: 12 },       // 加款
    { name: '单一钱包投注', type: 13 },   // 扣款
    { name: '单一钱包输赢', type: 14 },   // 加/扣
    { name: '单一钱包转入游戏', type: 15 },  // 扣款
    { name: '单一钱包转出游戏', type: 16 },  // 加款
    { name: '单一钱包二次结算', type: 17 },  // 加/扣（修正）
    { name: '单一钱包注单取消', type: 18 },  // 加款
    { name: '单一钱包取消回滚', type: 19 },  // 扣款
    { name: '单一钱包结算回滚', type: 20 },  // 扣款
    { name: '单一钱包人工加减款', type: 21 }, // 加/扣
])

const { pager, getLists, resetPage } = usePaging({
    fetchFun: (data) => requestGameManageInfo(financeApi.fcTranscationCashflow, data),
    params: formData,
    pageSize: 20
});

const seachInfo = async () => {
    getLists();
}


const open = (id: any) => {
    formData.user_id = id;
    getLists();
}

const handleRestParams = async () => {
    formData.merchant_code = "";
    formData.funding_type = "";
    formData.user_id = "";
    formData.user_name = "";
    formData.startAt = "";
    formData.endAt = "";
    dateRange.value = [null, null];
    getLists();
}

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    if (Array.isArray(val) && val[0] && val[1]) {
        formData.startAt = formatDate(val[0]);
        formData.endAt = formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};

const getFundingType = (item: any) => {
    let data = fundingTypeList.value.find(it => it.type == item.funding_type)
    return data ? data.name : '';
}

const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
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

onMounted(() => {
    getLists();
});

defineExpose({
    open
})
</script>

<style scoped>
	
.fixed-card {
    position: sticky;
    top: 20px;
    margin-top: 10px;
    width: 320px;
    /* 增加宽度以适应两列布局 */
    z-index: 1000;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    max-height: calc(100vh - 100px);
    overflow-y: auto;
    float: right;
    margin-left: 20px;
}

.fixed-card1 {
    position: sticky;
    top: 20px;
    margin-top: 10px;
    width: 180px;
    /* 增加宽度以适应两列布局 */
    z-index: 1000;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    max-height: calc(100vh - 100px);
    overflow-y: auto;
    float: right;
    margin-left: 20px;
}

.stats-container {
    padding: 12px;
}

.stats-columns {
    display: flex;
    /* 使用flex布局实现两列并行 */
    gap: 20px;
    /* 列间距 */
}

.stat-column {
    flex: 1;
    /* 每列平均分配宽度 */
    min-width: 140px;
    /* 最小宽度 */
}

.column-title {
    font-weight: bold;
    margin-bottom: 8px;
    color: #303133;
    border-bottom: 1px solid #eee;
    padding-bottom: 4px;
}

.stat-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 6px 0;
    /* 减小行间距 */
    font-size: 12px;
    /* 减小字体大小 */
}

.stat-total {
    margin-top: 8px;
    padding-top: 6px;
    border-top: 1px dashed #dcdfe6;
    font-weight: 600;
    font-size: 12px;
}

.label {
    color: #606266;
    margin-right: 15px;
    display: block;
    margin-bottom: 10px;
    font-weight: bold;
}

.value {
    min-width: 40px;
    /* 固定值宽度 */
    text-align: right;
}
</style>