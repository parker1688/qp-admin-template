<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px] mb-[8px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item>
                    <tableList :list="tableTypeList" v-model="selectIndex" @tabChange="selectedChange" />
                </el-form-item>
                <br />
                <el-form-item prop="merchant_code" label='商户名' class="w-[280px]">
                    <el-select class="w-[200px]" placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="user_id" label="用户ID" class="w-[280px]">
                    <el-input placeholder="用户ID" v-model="formData.user_id" clearable />
                </el-form-item>
                <el-form-item prop="user_name" label="用户名" class="w-[280px]">
                    <el-input placeholder="用户名" v-model="formData.user_name" clearable />
                </el-form-item>
                <el-form-item prop="order_sn" label="订单号" class="w-[280px]">
                    <el-input v-model="formData.order_sn" placeholder="订单号" clearable />
                </el-form-item>
                <el-form-item label="订单状态" class="w-[280px]">
                    <el-select placeholder="订单状态" v-model="formData.status">
                        <el-option label="全部" :value="-1" />
                        <el-option label="待审核" v-if="selectIndex == 0" :value="0" />
                        <!-- <el-option label="等待出款" v-if="selectIndex == 0" :value="1" /> -->
                        <el-option label="审核未通过" :value="2" />
                        <!-- <el-option label="已完成" :value="3" />
                        <el-option label="取消订单" :value="4" /> -->
                    </el-select>
                </el-form-item>
                <!-- <el-form-item label="代付状态" class="w-[280px]">
                    <el-select placeholder="代付状态" v-model="formData.another_pay_status">
                        <el-option label="无代付" :value="0" />
                        <el-option label="代付失败" :value="2" />
                        <el-option label="代付成功" :value="3" />
                    </el-select>
                </el-form-item> -->
                <el-form-item v-if="selectIndex == 0" label="订单类型" class="w-[280px]">
                    <el-select placeholder="订单类型" v-model="formData.order_type">
                        <el-option label="银行卡" :value="1" />
                        <el-option label="虚拟币" :value="3" />
                        <el-option label="支付宝" :value="4" />
                    </el-select>
                </el-form-item>
                <el-form-item label="时间" class="w-[380px]">
                    <el-date-picker :shortcuts="shortcuts" type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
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
                    <!-- <el-button type="primary" v-if="selectIndex.valueOf() != 0" @click="">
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
                <el-table :data="pager.lists" size="large">
                    <el-table-column label="订单号" prop="order_sn" width="200" />
                    <!-- <el-table-column label="提款单号" prop="order_sn" width="200" /> -->
                    <el-table-column label="角色id" prop="user_id" width="180" />
                    <el-table-column label="用户名" prop="user_name" width="100" />
                    <el-table-column label="姓名" prop="account_holder" width="100" />
                    <el-table-column label="提现类型" prop="account_bank_type" width="100" />
                    <el-table-column label="提现帐号" prop="account_number" width="100" />
                    <el-table-column label="类型" prop="order_type" :formatter="formatType" width="100" />
                    <el-table-column label="申请时间" prop="create_time" width="180" />
                    <el-table-column label="人工审核时间" prop="update_time" width="180" />
                    <el-table-column label="人工审核人" prop="update_by" width="180" />
                    <el-table-column label="人工备注" prop="remark" width="180" />
                    <!-- <el-table-column label="系统审核时间" prop="auth_time" width="180" />
                    <el-table-column label="系统审核人" prop="auth_by" width="180" />
                    <el-table-column label="系统备注" prop="callback_remark" width="180" /> -->
                    <el-table-column label="财务输赢" prop="deposit_withdraw_sub_amount" width="100">
                        <template #default="scope">
                            <span :style="{ color: scope.row.deposit_withdraw_sub_amount > 0 ? 'green' : 'red' }">
                                {{ scope.row.deposit_withdraw_sub_amount }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="申请提现金额" prop="amount" width="120" />
                    <el-table-column label="实际打款金额" prop="pre_amount" width="120" />
                    <el-table-column label="审核状态" prop="status" width="120">
                        <template #default="scope">
                            <span :style="getStatusStyle(scope.row.status)">
                                {{ formatShopNameType(scope.row) }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="打款状态" prop="withdraw_status" :formatter="formatNameType" width="100" />
                    <el-table-column label="操作" v-if="showOperationColumn" width="150" fixed='right' align="center">
                        <template #default="scope">
                            <el-button size="small" v-if="scope.row.status == 1 || scope.row.status == 0"
                                v-perms="['finance:withdrawal:check']" type="warning" @click="handleEdit(scope.row)">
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
        <edit-popup v-if="showEdit" ref="editRef" @success="getLists" @close="showEdit = false" />
    </div>
</template>

<script lang="ts" setup name="admin">
import tableList from '@/components/table-list/index.vue'
import { usePaging } from "@/hooks/usePaging";
import { useRouter } from "vue-router";
import EditPopup from "./edit.vue";
import *  as gameManage from "@/api/gameManage";
import { financeApi, requestGameManageInfo } from "@/api/finance";
import { ref } from 'vue'
import { formatDate,shortcuts } from '@/utils/util';
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const router = useRouter();
const selectIndex = ref(0);
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();


const formData = reactive<requsetDataType[financeApi.fcOrderWithdrawFindPage]>({
    status: -1,//	状态 0: 待审核 1:等待出款 2:拒绝 3:已完成 4: 取消订单 - 1：历史订单
    startAt: "",//	申请时间开始
    endAt: "",//	申请时间结束
    order_sn: "",//	提款单号
    user_name: "",//	用户名
    user_id: "",//	用户编码
    order_type: "",//	订单类型 1 银行卡 3 虚拟币 4 支付宝微信提款
    another_pay_status: undefined,//0 无代付 1 代付中 2 代付失败 3 代付成功
    merchant_code: ""
});

const tableTypeList = ref([
    { label: '提现管理', value: 0 },
    { label: '银行卡下发记录', value: 1 },
    { label: '虚拟币下发记录', value: 3 },
    { label: '支付宝下发记录', value: 4 }
])

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(financeApi.fcOrderWithdrawFindPage, data),
    params: formData,
});

const handleSeach = async () => {
    getLists();
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}


const formatShopNameType = (cellValue: any) => {
    switch (cellValue.status) {
        case 0: {
            return '待审核'
        }
        case 1: {
            return '审核通过'
        }
        case 2: {
            return '审核退回'
        }
    }
}

// 添加获取状态样式的方法
const getStatusStyle = (status: number) => {
    switch (status) {
        case 0: // 待审核
            return { color: 'pink' };
        case 2: // 审核退回(未通过)
            return { color: 'red' };
        case 1: // 已完成(已审核)
            return { color: 'green' };
        default:
            return {};
    }
};

const formatNameType = (cellValue: any) => {
    switch (cellValue.withdraw_status) {
        case 0: {
            return '未打款'
        }
        case 1: {
            return '已打款'
        }
    }
}


const showOperationColumn = computed(() => selectIndex.value === 0)


const formatType = (cellValue: any) => {
    switch (cellValue.order_type) {
        case 1: {
            return '银行卡'
        }
        case 3: {
            return '虚拟币'
        }
        case 4: {
            return '支付宝'
        }
    }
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

const handleRestParams = async () => {
    formData.status = undefined;
    formData.merchant_code = undefined;
    formData.startAt = "";
    formData.endAt = "";
    formData.order_sn = "";
    formData.user_name = "";
    formData.user_id = "";
    formData.order_type = "";
    formData.another_pay_status = undefined;
    dateRange.value = [null, null];
    getLists();
}


const selectedChange = async (it: any) => {
    await nextTick();
    if (selectIndex.value != 0) {
        formData.status = -1;
    } else {
        formData.status = 0;
    }
    formData.order_type = tableTypeList.value[selectIndex.value].value.toString();
    formData.endAt = formatDate(new Date(new Date().setHours(23, 59, 59, 999)));
    formData.startAt = formatDate(new Date(new Date().setHours(0, 0, 0, 0)));
    getLists();
}

onMounted(() => {
    formData.endAt = formatDate(new Date(new Date().setHours(23, 59, 59, 999)));
    formData.startAt = formatDate(new Date(new Date().setHours(0, 0, 0, 0)));
    formData.status = -1;
    getLists();
});

</script>