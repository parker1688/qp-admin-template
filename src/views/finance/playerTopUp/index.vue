<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px] mb-[8px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item class="w-[280px]" label="商户选择">
                    <el-select  placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="user_id" class="w-[280px]" label="玩家ID">
                    <el-input  placeholder="玩家ID" v-model="formData.user_id" clearable />
                </el-form-item>
                <el-form-item prop="channel_code"  class="w-[280px]" label="渠道名称">
                    <el-select  placeholder="渠道名称" v-model="formData.channel_code">
                        <el-option v-for="item in fcPayChannelSumLists" :key="item.channel_code"
                            :label="item.channel_name" :value="item.channel_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="order_sn" class="w-[280px]" label="充值订单号">
                    <el-input  v-model="formData.order_sn" placeholder="充值订单号" clearable />
                </el-form-item>
                <!-- <el-form-item prop="" class="w-[280px]" label="代理id">
                    <el-input  v-model="formData" placeholder="代理id" clearable />
                </el-form-item> -->
                <el-form-item prop="status" class="w-[280px]" label="支付状态">
                    <el-select  v-model="formData.status" placeholder="支付状态">
                        <el-option label="待处理" :value="1" />
                        <el-option label="拒绝" :value="2" />
                        <el-option label="已通过" :value="3" />
                        <el-option label="待支付" :value="7" />
                    </el-select>
                </el-form-item>
                <el-form-item   class="w-[280px]" label="支付类型">
                <el-select  placeholder="支付类型">
                  <el-option label="微信" :value="1" />
                  <el-option label="银行卡" :value="2" />
                  <el-option label="支付宝" :value="3" />
                  <el-option label="钱包" :value="4" />
                  <el-option label="数字人民币" :value="5" />
                  <el-option label="数字货币" :value="6" />
                </el-select>
              </el-form-item>
                <el-form-item class="w-[380px]" label="创建时间">
                    <el-date-picker :shortcuts="shortcuts" type="datetimerange" start-placeholder="创建开始时间" end-placeholder="创建结束时间"
                        v-model="dateRange" @change="handleDateChange"  :disabledDate="(date:Date) => date > new Date(new Date().setHours(23,59,59,999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <el-form-item  class="w-[380px]" label="支付时间">
                    <el-date-picker :shortcuts="shortcuts" type="datetimerange" start-placeholder="支付开始时间" end-placeholder="支付结束时间"
                        v-model="timeRange" @change="handleTimeChange"  :disabledDate="(date:Date) => date > new Date(new Date().setHours(23,59,59,999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        <template #icon>
                            <el-icon>
                                <Search />
                            </el-icon>
                        </template>
                        搜索
                    </el-button>
                    <el-button type="primary" @click="handleRestParams">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        重置
                    </el-button>
                    <!-- <el-button type="primary"  @click="">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button> -->
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="mt-4 !border-none" shadow="never">
            <el-space class="ml-[20px]" wrap>
                <el-text class="mt-1 mr-4">共有数据记录 {{ pager.count }}条</el-text>
                <el-button type="primary" @click="getLists">
                    <template #icon>
                        <el-icon>
                            <RefreshRight />
                        </el-icon>
                    </template>
                    刷新
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table :data="pager.lists" >
                    <el-table-column label="玩家ID" prop="user_id" width="180" />
                    <el-table-column label="用户名" prop="user_name" width="180" />
                    <el-table-column label="订单编号" prop="order_sn" width="200" />
                    <el-table-column label="建立时间" prop="create_time" width="180" />
                    <el-table-column label="付款时间" prop="pay_time" width="180" />
                    <el-table-column label="支付渠道" prop="order_type" :formatter="formatType" width="180" />
                    <el-table-column label="支付类型" prop="order_second_type" :formatter="formatTypeSecond" width="180" />
                    <el-table-column label="渠道名称" prop="channel_code" :formatter="formatName" width="180" />
                    <el-table-column label="支付通道名" prop="payment_name" width="180" />
                    <el-table-column label="支付通道别名" prop="pay_alias_name" width="180" />
                    <el-table-column label="IP" prop="ip" width="180" />
                    <el-table-column label="支付状态" prop="status" :formatter="formatShopNameType" width="180" />
                    <el-table-column label="金额" prop="amount" width="180" />
                    <el-table-column label="实际充值金额" prop="fact_amount" width="180" />
                    <el-table-column label="操作人" prop="auth_by" width="180" />
                    <el-table-column label="审核时间" prop="auth_time" width="180" />
                    <el-table-column label="审核备注" prop="remark" width="180" >
						<template #default="{row}">
						      <div class="no-wrap-cell">{{row.remark}}</div>
						    </template>
					</el-table-column>
                    <el-table-column label="操作" width="150" fixed='right' align="center">
                        <template #default="scope">
                            <el-button size="small" type="warning"  v-perms="['finance:playerTopUp:check']" :disabled="scope.row.status == 2 || scope.row.status == 3 " @click="handleEdit(scope.row)">
                                审核
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
        <el-card class="fixed-card">
            <div class="stats-container">
                <div class="stat-item">
                    <span class="label">已成功人数</span>
                    <span class="value">{{ pager.otherData.success_count || 0 }}</span>
                </div>
                <div class="stat-item">
                    <span class="label">已成功金额</span>
                    <span class="value">￥{{ (pager.otherData.sum_amount || 0).toFixed(2) }}</span>
                </div>
                <div class="stat-item">
                    <span class="label">已成功笔数</span>
                    <span class="value">{{ pager.otherData.transaction_count || 0 }}</span>
                </div>
            </div>
        </el-card>
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import { usePaging } from "@/hooks/usePaging";
import *  as gameManage from "@/api/gameManage";
import *  as payment from "@/api/payment";
import { financeApi, requestGameManageInfo } from "@/api/finance";
import { ref } from 'vue'
import { formatDate,shortcuts } from '@/utils/util';
import EditPopup from "./edit.vue";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const fcPayChannelSumLists = ref<responseDataType[payment.paymentManageApi.fcPayChannelSumFindPage][]>([]);
// const dateRange = ref<[Date | null, Date | null]>([null, null]);
const dateRange = ref<[Date, Date]>([new Date(new Date().setHours(0, 0, 0, 0)), new Date(new Date().setHours(23, 59, 59, 999))]);
const timeRange = ref<[Date, Date]>([null,null]);

// const timeRange = ref<[Date | null, Date | null]>([null, null]);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();


const formData = reactive<requsetDataType[financeApi.fcOrderDepositFindPage]>({
    channel_code: "",//	支付渠道code
    channel_type: undefined,//	支付渠道类型 1:微信 2:银行卡 3:支付宝 4:钱包 5:数字人民币 6: 数字货币
    payment_code: "",//	支付通道 code
    order_sn: "",//	订单号
    user_id: "",//	用户id
    status: undefined,//	1:待处理 2:拒绝 3:已通过 7: 待支付
    merchant_code: "",//	包网商户code
    startAt: formatDate(dateRange.value[0]),//	创建开始时间
    endAt: formatDate(dateRange.value[1]),//	创建结束时间
    last_startAt: "",//	支付开始时间
    last_endAt:"",//	支付结束时间
});


const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(financeApi.fcOrderDepositFindPage, data),
    params: formData,
	pageSize:20,
});
const handleSeach = async () => {
    getLists();
}


const formatShopNameType = (cellValue: any) => {
    switch (cellValue.status) {
        case 1: {
            return '待处理'
        }
        case 2: {
            return '拒绝'
        }
        case 3: {
            return '已通过'
        }
        case 7: {
            return '待支付'
        }
    }
}

const formatType = (cellValue: any) => {
    switch (cellValue.order_type) {
        case 1: {
            return '微信'
        }
        case 2: {
            return '银行卡'
        }
        case 3: {
            return '支付宝'
        }
        case 4: {
            return '钱包'
        }
        case 5: {
            return '数字人民币'
        }
        case 6: {
            return '数字货币'
        }
        case 20: {
            return '人工充值'
        }
    }
}
const formatTypeSecond = (cellValue: any) => {
    switch (cellValue.order_second_type) {
        case 1: {
            return '微信'
        }
        case 2: {
            return '银行卡'
        }
        case 3: {
            return '支付宝'
        }
        case 4: {
            return '钱包'
        }
        case 5: {
            return '数字人民币'
        }
        case 6: {
            return '数字货币'
        }
        case 20: {
            return '人工充值'
        }
    }
}
const formatName = (cellValue: any) => {
    return fcPayChannelSumLists.value.find((item) => item.channel_code == cellValue.channel_code)?.channel_name
}

const handleDateChange = (val: [Date, Date] | null | Event) => {
    if (Array.isArray(val)) {
        formData.startAt = formatDate(val[0]);
        formData.endAt = formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};
const handleTimeChange = (val: [Date, Date] | null | Event) => {
    if (Array.isArray(val)) {
        formData.last_startAt = formatDate(val[0]);
        formData.last_endAt = formatDate(val[1]);
    } else {
        formData.last_startAt = '';
        formData.last_endAt = '';
    }
};

const handleRestParams = async () => {
    formData.channel_code = "";
    formData.channel_type = undefined;
    formData.payment_code = "";
    formData.order_sn = "";
    formData.status = undefined
    formData.merchant_code = "";
    formData.startAt = "";
    formData.endAt = "";
	formData.last_startAt = "";
	formData.last_endAt = "";
    dateRange.value = [null, null];
    timeRange.value = [null, null];
    getLists();
}

const getfcPayChannelSumLists = async () => {
    await payment.requestGameManageInfo(payment.paymentManageApi.fcPayChannelSumFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcPayChannelSumLists.value = res.data;
    })
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}

onMounted(() => {
    getLists();
    getfcPayChannelSumLists();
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