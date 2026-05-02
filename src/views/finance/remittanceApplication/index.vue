<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <!-- <el-form-item label="商户名称">
                    <el-select class="w-[280px]" style="width: 280px;" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item> -->
                <el-form-item label="用户ID" prop="user_id" class="w-[280px]">
                    <el-input v-model='formData.user_id' placeholder='用户ID' clearable />
                </el-form-item>
                <el-form-item label="用户名" prop="user_name" class="w-[280px]">
                    <el-input v-model='formData.user_name' placeholder='用户名' clearable />
                </el-form-item>
                <el-form-item label="查询状态" class="w-[280px]">
                    <el-select placeholder="查询状态" v-model="formData.status">
                        <el-option label="全部" :value="-1" />
                        <el-option label="未打款" :value="0" />
                        <el-option label="已打款" :value="1" />
                        <el-option label="打款中" :value="2" />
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
                <el-form-item label="订单编号" prop="order_sn" class="w-[280px]">
                    <el-input v-model='formData.order_sn' placeholder='订单编号' clearable />
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                    </div>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card v-loading="" class="mt-4 !border-none" shadow="never">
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
                    <el-button v-perms="['finance:remittanceApplication:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" size="large" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="订单编号" prop="order_sn" width="180" />
                    <!-- <el-table-column label="提款单号" prop="order_sn" width="180" /> -->
                    <el-table-column label="用户名" prop="user_name" width="120" />
                    <el-table-column label="角色ID" prop="user_id" width="180" />
                    <el-table-column label="姓名" prop="account_holder" width="180" />
                    <el-table-column label="提现类型" prop="account_bank_type" width="180" />
                    <el-table-column label="提现帐号" prop="account_number" width="180" />
                    <el-table-column label="类型名称" prop="order_type" :formatter="formatShopNameType" width="120" />
                    <el-table-column label="申请时间" prop="create_time" width="120" />
                    <!-- <el-table-column label="三方code" prop="third_code" width="120" /> -->
                    <el-table-column label="审核时间" prop="update_time" width="120" />
                    <el-table-column label="审核人" prop="update_by" width="120" />
                    <el-table-column label="财务输赢" prop="deposit_withdraw_sub_amount" width="120" />
                    <el-table-column label="备注" prop="remark" width="120" />
                    <el-table-column label="申请提现金额" prop="withdraw_amount" width="120" />
                    <el-table-column label="实际打款金额" prop="amount" width="120" />
                    <el-table-column label="审核状态" prop="status" width="120">
                        <template #default="scope">
                            <span :style="getStatusStyle(scope.row.status)">
                                {{ formatNameType(scope.row) }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="打款状态" prop="withdraw_status" width="120">
                        <template #default="scope">
                            <span :style="getStatusPayStyle(scope.row.withdraw_status)">
                                {{ formatStausType(scope.row) }}
                            </span>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column label="审核状态" prop="status" :formatter="formatNameType" width="120" /> -->
                    <el-table-column label="操作" width="150" fixed='right' align="center">
                        <template #default="scope">
                            <el-button
                                v-if="scope.row.withdraw_status.valueOf() == 0 && scope.row.status.valueOf() != 2 && scope.row.status.valueOf() != 3"
                                size="small" type="primary" @click="handleEdit(scope.row)">
                                编辑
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
import { list, detail } from "@/api/user";
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import { toRaw } from 'vue';
import { addExcel } from "@/hooks/excel";
import { formatter } from "element-plus";
import * as gameManage from "@/api/gameManage";
import { formatDate,shortcuts } from '@/utils/util'
import { requestGameManageInfo, financeApi } from "@/api/finance";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

const formData = reactive<requsetDataType[financeApi.fcOrderWithdrawPaymentOutFindPage]>({
    startAt: "",//	申请时间开始
    endAt: "",//	申请时间结束
    order_sn: "",//	提款单号
    user_name: "",//	用户名
    user_id: "",//	用户编码
    id: "",//	代付单号
    order_type: "",//	订单类型 1 银行卡 3 虚拟币 4 支付宝微信提款
    status: -1,//	查询状态（0 未打款；1 已打款；2 打款中；-1 无（默认）
});


const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(financeApi.fcOrderWithdrawPaymentOutFindPage, data),
    params: formData
});

const handleDateChange = (val: [Date, Date] | null | Event) => {
    if (Array.isArray(val)) {
        formData.startAt = formatDate(val[0]);
        formData.endAt = formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};

const formatShopNameType = (cellValue: any) => {
    switch (cellValue.order_type) {
        case 1:
            return '银行卡';
        case 3:
            return '虚拟币';
        case 4:
            return '支付宝';
        default:
            return '未知';
    }
}
const formatNameType = (cellValue: any) => {
    switch (cellValue.status) {
        case 0:
            return '待下发';
        case 1:
            return '打款中';
        case 2:
            return '财务退回';
        case 3:
            return '打款成功';
        default:
            return '未知';
    }
}


// 添加获取状态样式的方法
const getStatusStyle = (status: number) => {
    switch (status) {
        case 0: // 待审核
            return { color: 'pink' };
        case 2: // 审核退回(未通过)
            return { color: 'red' };
        case 3: // 已完成(已审核)
            return { color: 'green' };
        default:
            return {};
    }
};

// 添加获取状态样式的方法
const getStatusPayStyle = (status: number) => {
    switch (status) {
        case 0: // 待审核
        case 2: // 待审核
            return { color: 'red' };
        case 1: // 审核退回(未通过)
        case 3: // 审核退回(未通过)
            return { color: 'green' };
        default:
            return {};
    }
};

const formatStausType = (cellValue: any) => {
    switch (cellValue.withdraw_status) {
        case 0:
            return '未打款';
        case 1:
            return '已打款';
        case 2:
            return '人工未打款';
        case 3:
            return '人工已打款';
        default:
            return '未知';
    }
}

const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}


const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.startAt = "";
    formData.endAt = "";
    formData.order_sn = "";
    formData.user_name = "";
    formData.user_id = "";
    formData.id = "";
    formData.order_type = "";
    formData.status = -1;
    dateRange.value = [null, null];
    getLists();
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
    addExcel(selectExportArr.value, '财务汇款申请', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    user_name: "用户名",
    user_id: "用户编码",
    order_sn: "提款单号",
    id: "代付单号",
    create_time: "申请时间",
    deposit_withdraw_sub_amount: "财务输赢",
    remark: "备注",
    order_type: "订单类型",
    apply_amount: "提款申请金额",
    amount: "代付金额",
    status: "代付状态",
    third_code: "三方cod",
    update_time: "更新时间",
    update_by: "更新人",
    withdraw_amount: "提款金额",
    withdraw_status: "打款状态",
    audit_status: "审核状态",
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
    formData.endAt = formatDate(new Date(new Date().setHours(23, 59, 59, 999)));
    formData.startAt = formatDate(new Date(new Date().setHours(0, 0, 0, 0)));
    formData.status = -1;
    getLists();
});
</script>
