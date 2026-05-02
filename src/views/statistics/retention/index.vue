<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true" label-width="auto">
                <el-form-item prop='merchant_code' label="商户" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item prop='invite_code' label="推广ID" class="w-[280px]">
                    <el-input v-model="formData.invite_code" placeholder="用户id" clearable />
                </el-form-item>
                <el-form-item class="w-[400px]" label="时间">
                    <el-date-picker :shortcuts="shortcuts" type="daterange" start-placeholder="开始时间" end-placeholder="结束时间" v-model="dateRange"
                        @change="handleDateChange"
                        :disabledDate="(date: Date) => date > new Date(new Date().setHours(23, 59, 59, 999))">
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
            <el-text class="mx-1">暂无地方第三方游戏记录</el-text>
            <el-button type="primary" @click="getLists">
                <template #icon>
                    <el-icon>
                        <RefreshRight />
                    </el-icon>
                </template>
                刷新
            </el-button>
            <el-button type="primary" @click="deriveExport" v-perms="[]">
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
                    <el-table-column label="日期" prop="date" width="" />
                    <el-table-column label="注册人数" prop="regnum" width="" />
                    <el-table-column label="次日留存" prop="day2" width="" />
                    <el-table-column label="3日留存" prop="day3" width="" />
                    <el-table-column label="7日留存" prop="day7" width="" />
                    <el-table-column label="14日留存" prop="day14" width="" />
                    <el-table-column label="30日留存" prop="day30" width="" />
                    <el-table-column label="60日留存" prop="day60" width="" />
                    <el-table-column label="90日留存" prop="day90" width="" />
                </el-table>
                <div class="flex mt-4 justify-end">
                    <pagination v-model="pager" @change="getLists" />
                </div>
            </el-card>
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
import { formatDate,shortcuts } from "@/utils/util";
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const fcVenueLists = ref<responseDataType[gameManage.gameManageApi.fcVenueFindPage][]>([]); // 新增变量
const formData = reactive<requsetDataType[statisticsApi.analysisRetentionFindByKey]>({
    merchant_code: "",//	商户code
    invite_code: "",//	推广码
    startAt: "",//	开始时间
    endAt: "",//	结束时间
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(statisticsApi.analysisRetentionFindByKey, data),
    params: formData,
});

const resetParams = () => {
    formData.merchant_code = "";
    formData.invite_code = "";
    dateRange.value = [null, null];
    getLists();
}
const handleSeach = async () => {
    // 检查时间范围是否选择
    if (!dateRange.value || !dateRange.value[0] || !dateRange.value[1]) {
        ElMessage.warning('请选择时间范围')
        return
    }
    getLists();
}

const getFcVenueLists = async () => { // 新增函数
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcVenueFindPage, { current: 1, pageSize: 100 }).then((res) => {
        fcVenueLists.value = res.data;
    });
}

const handleDateChange = (val: Event | [Date, Date] | null | undefined) => {
    if (Array.isArray(val) && val[0] && val[1]) {
        const isSameDay = val[0].toDateString() === val[1].toDateString();
        formData.startAt = formatDate(val[0]);
        formData.endAt = isSameDay
            ? formatDate(new Date(val[1].setHours(23, 59, 59, 999)))
            : formatDate(val[1]);
    } else {
        formData.startAt = '';
        formData.endAt = '';
    }
};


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
    addExcel(selectExportArr.value, '留存统计', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    date: "日期",
    day2: "次日留存",
    day3: "3日留存",
    day7: "7日留存",
    day14: "14日留存",
    day30: "30日留存",
    day60: "60日留存",
    day90: "90日留存",
}

onMounted(() => {
    // getLists();
    getFcVenueLists();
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