<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <!-- <el-form-item label="推广" class="w-[280px]">
                    <el-tree-select placeholder="推广分组列表" v-model="value" :data="data" :render-after-expand="false"
                        show-checkbox multiple />
                </el-form-item> -->
                <el-form-item label="广告时间" class="w-[400px]">
                    <el-date-picker type="datetimerange" start-placeholder="广告启用开始时间" end-placeholder="广告启用结束时间"
                        v-model="dateRange" @change="handleDateChange">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
                    </el-date-picker>
                </el-form-item>
                <!-- <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item> -->
                <el-form-item label="分组" prop="group_name" class="w-[280px]">
                    <el-input v-model='formData.group_name' placeholder="请输入分组" clearable />
                </el-form-item>
                <el-form-item label="天数" prop="days" class="w-[280px]">
                    <el-select placeholder="天数" v-model="formData.days">
                        <!-- <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" /> -->
                        <el-option label="1天" :value="1" />
                        <el-option label="3天" :value="3" />
                        <el-option label="7天" :value="7" />
                        <el-option label="20天" :value="20" />
                        <el-option label="30天" :value="30" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleDetails"
                        v-perms="['statistics:promotionReport:look']">推广分组</el-button>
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
            <el-button type="primary" v-perms="['statistics:promotionReport:down']" @click="deriveExport">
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
                    <!-- <el-table-column label="商户名" prop="merchant_code" :formatter="formatGameType" width="100" /> -->
                    <el-table-column label="推广ID" prop="invite_code" width="" />
                    <el-table-column label="组名" prop="group_name" width="" />
                    <el-table-column label="注册人数" prop="regist_count" width="" />
                    <el-table-column label="充值人数" prop="pay_player_num" width="" />
                    <el-table-column label="首充人数" prop="first_pay_player_num" width="" />
                    <el-table-column label="总充值额" prop="pay_money" width="" />
                    <el-table-column label="首充金额" prop="first_pay_money" width="" />
                    <el-table-column label="充值笔数" prop="pay_count" width="" />
                    <el-table-column label="落地页访问次数" prop="visit_count" width="" />
                    <el-table-column label="下载APP次数" prop="download_count" width="" />
                    <el-table-column label="详情" width="" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" v-perms="['statistics:promotionReport:look']"
                                @click="handleUserDetails(row.invite_code)">
                                详情
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <div class="flex mt-4 justify-end">
                    <!-- <pagination v-model="pager" @change="getLists" /> -->
                </div>
            </el-card>
            <!-- <el-card class="fixed-card">
                <div class="stats-container">
                    <div class="stat-item">
                        <span class="label">返水累计</span>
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
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { formatDate } from "@/utils/util";
import { useRouter } from "vue-router";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const router = useRouter();
const fcMerchantVenueLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const dateRange = ref<[Date, Date]>([new Date(new Date().setHours(0, 0, 0, 0)), new Date(new Date().setHours(23, 59, 59, 999))]);
const formData = reactive<requsetDataType[statisticsApi.fcAgentReportFindAgentReport]>({
    start_at: formatDate(dateRange.value[0]),//	开始时间
    end_at: formatDate(dateRange.value[1]),//	结束时间
    days: 1,//	开启天数
    merchant_code: "",
    group_name: "",
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.fcAgentReportFindAgentReport, data),
    params: formData,
	pageSize:20
});


const handleDetails = async (data: any) => {
    router.push({ path: '/statistics/merchantGroupTable' });
};

const handleUserDetails = async (id: any) => {
    router.push({ path: '/statistics/promotionIDReport', query: { id: id, start: formData.start_at, end: formData.end_at } });
};

const resetParams = () => {
    dateRange.value = [new Date(new Date().setHours(0, 0, 0, 0)), new Date(new Date().setHours(23, 59, 59, 999))];
    formData.start_at = formatDate(dateRange.value[0]);
    formData.end_at = formatDate(dateRange.value[1]);
    formData.days = 1;
    formData.merchant_code = "";
    formData.group_name = "";
    getLists();
}
const handleSeach = async () => {
    getLists();
}

// const getFcMerchantVenueLists = async () => {
//     await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, { current: 1, pageSize: 100 }).then((res) => {
//         fcMerchantVenueLists.value = res.data;
//     });
// }

// const formatGameType = (cellValue: any) => {
//     const merchant = fcMerchantVenueLists.value.find((item) => item.merchant_code == cellValue.merchant_code);
//     return merchant ? merchant.merchant_name : '';
// }

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    if (Array.isArray(val) && val[0] && val[1]) {
        formData.start_at = formatDate(val[0]);
        let changTime = new Date(val[1].setHours(23, 59, 59, 999));
        formData.end_at = formatDate(changTime);
        dateRange.value[1] = changTime;
    } else {
        // 当清空时间选择时，重置为当天时间范围
        const defaultStart = new Date(new Date().setHours(0, 0, 0, 0));
        const defaultEnd = new Date(new Date().setHours(23, 59, 59, 999));
        dateRange.value = [defaultStart, defaultEnd];
        formData.start_at = formatDate(defaultStart);
        formData.end_at = formatDate(defaultEnd);
    }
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
    addExcel(selectExportArr.value, '推广报表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    id: "id",
    merchant_code: "商户code",
    invite_code: "邀请码",
    group_name: "推广分组名",
    regist_count: "注册数量",
    first_pay_player_num: "首冲人数",
    pay_player_num: "首冲人数",
    first_pay_money: "首冲金额",
    pay_money: "充值金额",
    pay_count: "充值笔数",
    visit_count: "访问次数",
    download_count: "下载次数",
}

onMounted(() => {
    getLists();
    // getFcMerchantVenueLists();
});

const value = ref()
const data = [
    {
        value: '1',
        label: 'Level one 1',
        children: [
            {
                value: '1-1',
                label: 'Level two 1-1',
                children: [
                    {
                        value: '1-1-1',
                        label: 'Level three 1-1-1',
                    },
                ],
            },
        ],
    }
]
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