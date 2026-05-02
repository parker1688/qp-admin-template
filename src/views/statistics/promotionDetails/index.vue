<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop="user_id" class="w-[280px]">
                    <el-input placeholder="用户ID" v-model="formData.user_id" />
                </el-form-item>
                <el-form-item prop="merchant_code" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[400px]">
                    <el-date-picker type="date" placeholder="日期" v-model="dateRange" @change="handleDateChange"  :disabledDate="(date:Date) => date > new Date(new Date().setHours(23,59,59,999))" />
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
            <el-button type="primary" @click="deriveExport">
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
                    <el-table-column label="所属平台" sortable prop="day" width="120" />
                    <el-table-column label="推广ID" prop="merchant_name" width="120" />
                    <el-table-column label="组名" sortable prop="bet_win" width="120" />
                    <el-table-column label="更新时间" sortable prop="bet_amount" width="120" />
                    <el-table-column label="注册人数" sortable prop="game_kill_rate" width="120" />
                    <el-table-column label="充值人数" sortable prop="bet_multiple" width="120" />
                    <el-table-column label="首充人数" sortable prop="register_num" width="120" />
                    <el-table-column label="总充值额" sortable prop="first_deposit_num" width="120" />
                    <el-table-column label="首充金额" sortable prop="register_deposit_rate" width="120" />
                    <el-table-column label="充值笔数" sortable prop="deposit_num" width="120" />
                    <el-table-column label="落地页访问次数" sortable prop="deposit_count" width="120" />
                    <el-table-column label="下载APP次数" sortable prop="new_user_deposit_amount" width="120" />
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
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
const fcMerchantVenueLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([]);
const dateRange = ref<Date | null>(null);
const selectType = ref(0);
const formData = reactive({
    user_id: '',
    merchant_code: '',
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => new Promise<void>((resolve, reject) => {
        
    }),
    params: formData,
});

const resetParams = () => {
    dateRange.value = null;
    getLists();
}
const handleSeach = async () => {
    getLists();
}

const getFcMerchantVenueLists = async () => {
    await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {}).then((res) => {
        fcMerchantVenueLists.value = res.data;
    });
}

const handleDateChange = (val: Event | Date | null | undefined) => {
    // formData.day = formatDate(val, true);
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
    
}

onMounted(() => {
    getLists();
    getFcMerchantVenueLists();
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