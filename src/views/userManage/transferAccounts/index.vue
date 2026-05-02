<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef"  :model="formData" :inline="true">
                <el-form-item label="状态">
                    <el-select placeholder="状态选择" v-model='formData.status' style="width: 280px">
                        <el-option label="全部状态" value="-1" />
                        <el-option label="处理中" value="0" />
                        <el-option label="成功" value="1" />
                        <el-option label="失败" value="2" />
                    </el-select>
                </el-form-item>
                 <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                 <el-form-item label="用户ID" prop="user_id" class="w-[280px]">
                    <el-input  v-model='formData.user_id' placeholder="请输入用户ID" clearable />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">查询</el-button>
                    <el-button @click="handleRestParams">重置</el-button>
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
                    <el-button v-perms="['userManage:transferAccounts:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="订单号" prop="order_sn" width="" />
                    <el-table-column label="场馆编码" prop="venue_code" width="" />
                    <el-table-column label="用户名" prop="user_name" width="" />
                    <el-table-column label="商户编码" prop="merchant_code" width="" />
                    <el-table-column label="金额" prop="amount" width="" />
                    <el-table-column label="转账类型" width="" >
                        <template #default="{ row }">
                            <span :style="{
                                color: row.opt_type === 1 ? '#67C23A' : '#E6A23C',
                                fontWeight: '500'
                            }">
                                {{ row.opt_type === 1 ? '转入' : '转出' }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="状态" prop="status" width="">
                        <template #default="{ row }">
                            <span :class="{
                                'transfer-continue': row.status === 0,
                                'transfer-success': row.status === 1,
                                'transfer-false': row.status === 2
                            }">
                                {{ formatStatus(null, null, row.status) }}
                            </span>
                        </template>
                    </el-table-column>
                    <el-table-column label="创建时间" prop="create_time" width="" />
                    <!-- <el-table-column label="操作" width="240" fixed="right" align="center">
                        <template #default="{ row }">
                            <template v-if="row.status == 0">
                                <el-button  v-perms="['userManage:transferAccounts:check']"  type="danger" size="small" @click="handleStatusChange(row, 2)">
                                    {{ row.opt_type == 1 ? "转入" : "转出" }}失败
                                </el-button>
                                <el-button v-perms="['userManage:transferAccounts:check']" type="primary" size="small" @click="handleStatusChange(row, 1)">
                                    {{ row.opt_type == 1 ? "转入" : "转出" }}成功
                                </el-button>
                            </template>
                        </template>
                    </el-table-column> -->
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
    </div>
</template>

<script lang="ts" setup name="admin">
import * as userManage from "@/api/userManage";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const formData = reactive<requsetDataType[userManage.userManageApi.fcVenueTransferFindPage]>({
    status: "-1",//	-1 全部,状态： 0 处理中， 1 成功 ，2 失败
    merchant_code: "",
    user_id: "",
});
const { pager, getLists } = usePaging({
    fetchFun: (data) => userManage.requestGameManageInfo(userManage.userManageApi.fcVenueTransferFindPage, data),
    params: formData,
	pageSize:20
});


const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[userManage.userManageApi.fcVenueTransferFindPage][]) => {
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
    addExcel(selectExportArr.value, '转账列表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    order_sn: "订单号",
    status: "状态",
    venue_code: "场馆code",
    user_name: "用户名",
    amount: "金额",
    opt_type: "转账类型",
    create_time: "创建时间",
    merchant_code: "商户编码",
}

const handleStatusChange = async (row: any, status: number) => {
    switch (row.opt_type) {
        case 1:
            if (status == 1) {
                await userManage.requestGameManageInfo(userManage.userManageApi.fcVenueTransferDepositYes, { id: row.id })
            } else {
                await userManage.requestGameManageInfo(userManage.userManageApi.fcVenueTransferDepositNo, { id: row.id })
            }
            break;
        case 2:
            if (status == 1) {
                await userManage.requestGameManageInfo(userManage.userManageApi.fcVenueTransferWithdrawYes, { id: row.id })
            } else {
                await userManage.requestGameManageInfo(userManage.userManageApi.fcVenueTransferWithdrawNo, { id: row.id })
            }
            break;
    }
    getLists();
}

const formatStatus = (_row: any, _column: any, cellValue: number) => {
    switch (cellValue) {
        case 0:
            return '处理中';
        case 1:
            return '成功';
        case 2:
            return '失败';
        default:
            return '未知支付类型';
    }
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.status = "-1";
    formData.user_id = "";
    formData.merchant_code = "";
    getLists();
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
</script>

<style scoped>
.transfer-success {
    color: #67C23A;
    font-weight: 500;
}

.transfer-false {
    color: #E6A23C;
    font-weight: 500;
}

.transfer-continue {
    color: #3ccde6;
    font-weight: 500;
}
</style>