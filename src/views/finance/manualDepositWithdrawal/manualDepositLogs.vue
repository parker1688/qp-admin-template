<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop="user_id" class="w-[280px]"  label="角色ID" >
                    <el-input  v-model='formData.user_id' placeholder="角色ID" clearable />
                </el-form-item>
                <el-form-item prop="trs_type" class="w-[280px]" label="汇款类型">
                    <el-select  v-model="formData.trs_type">
                        <el-option label="官方赠送" :value="30" />
                        <el-option label="客服补偿" :value="31" />
                        <el-option label="人工汇款 - 微信" :value="1" />
                        <el-option label="人工汇款 - 银行卡" :value="2" />
                        <el-option label="人工汇款 - 支付宝" :value="3" />
                        <el-option label="人工汇款 - 钱包" :value="4" />
                        <el-option label="人工汇款 - 数字人民币" :value="5" />
                        <el-option label="人工汇款 - 数字货币" :value="6" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[380px]" label="时间">
                    <el-date-picker type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange"  :disabledDate="(date:Date) => date > new Date(new Date().setHours(23,59,59,999))">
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
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleRestParams">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        重置
                    </el-button>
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
                <el-button type="primary" v-perms="['finance:manualDepositWithdrawal:down']" @click="deriveExport">
                    <template #icon>
                        <icon name="el-icon-Plus" />
                    </template>
                    生成EXCEL
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="交易类型" prop="trs_type" width="" :formatter="formatChannelType" />
                    <el-table-column label="交易时间" prop="create_time" width="" />
                    <el-table-column label="角色ID" prop="user_id" width="" />
                    <el-table-column label="交易金额" prop="amount" width="" />
                    <el-table-column label="开始积分" prop="transcation_before" width="" />
                    <el-table-column label="结束积分" prop="transcation_after" width="" />
                    <el-table-column label="操作者" prop="create_by" width="" />
                    <el-table-column label="备注" prop="remarks" width=""  align="center"/>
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

import { financeApi, requestGameManageInfo } from "@/api/finance";
import * as gameManage from "@/api/gameManage";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { useRouter } from "vue-router";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const router = useRouter();
const showEdit = ref(false);
const isInitialized = ref(false);
const selectIndex = ref(0);
const merchant_name = ref("");
const dateRange = ref<[Date | null, Date | null]>([null, null]);

const formData = reactive<requsetDataType[financeApi.fcUserWalletFcOrderManageOptFindPage]>({
    trs_type: undefined,//	交易类型 30 官方赠送 31 客服补偿 1:人工存款-微信 2:人工存款-银行卡 3:人工存款-支付宝 4:人工存款-钱包 5:人工存款-数字人民币 6:人工存款-数字货币U 40 一般扣除 41 福利扣除
    score_type: 1,//	分类型 1 上分 2 下分
    user_id: "",
    merchant_code:""
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(financeApi.fcUserWalletFcOrderManageOptFindPage, data),
    params: formData,
});

const formatChannelType = (_row: any, _column: any, cellValue: number) => {
    switch (cellValue) {
        case 1:
            return '人工存款-微信';
        case 2:
            return '人工存款-银行卡';
        case 3:
            return '人工存款-支付宝';
        case 4:
            return '人工存款-钱包';
        case 5:
            return '人工存款-数字人民币';
        case 6:
            return '人工存款-数字货币U';
        case 40:
            return '一般扣除';
        case 41:
            return '福利扣除';
        case 30:
            return '官方赠送';
        case 31:
            return '客服补偿';
        default:
            return '未知支付类型';
    }
}

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    // if (val) {
    //     formData.last_startAt = formatDate(val[0]);
    //     formData.last_endAt = formatDate(val[1]);
    // } else {
    //     formData.last_startAt = '';
    //     formData.last_endAt = '';
    // }
};

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.trs_type = undefined;
    formData.score_type = 1;
    formData.merchant_code = "";
    getLists();
}


const tableRef = ref()
const selectExportArr = ref<responseDataType[financeApi.fcUserWalletFcOrderManageOptFindPage][]>([])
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
    addExcel(selectExportArr.value, '人工存款记录', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    user_id: "用户id",
    user_name: "用户名",
    opt_type: "操作类型",
    trs_type: "交易类型",
    score_type: "分类型",
    status: "状态",
    amount: "金额",
    transcation_before: "账变前金额",
    transcation_after: "账变后金额",
    flow_multiple: "流水倍数",
    remarks: "备注",
    merchant_code: "商户号",
    create_by: "创建人",
    update_by: "修改人",
    create_time: "创建时间",
    update_time: "修改时间",
}

defineOptions({
    name: "manualDepositLogs"
});

onMounted(async () => {
    getLists();
});
</script>