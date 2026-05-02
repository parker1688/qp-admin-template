<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop="user_id" class="w-[280px]">
                    <el-input placeholder="用户ID" v-model="formData.user_id" />
                </el-form-item>
                <el-form-item class="w-[400px]">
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
                    <el-table-column label="用户ID" sortable prop="day" width="120" />
                    <el-table-column label="注册时间" prop="merchant_name" width="120" />
                    <el-table-column label="登录时间" sortable prop="bet_win" width="120" />
                    <el-table-column label="总充值" sortable prop="bet_amount" width="120" />
                    <el-table-column label="总提现" sortable prop="game_kill_rate" width="120" />
                    <el-table-column label="总返水" sortable prop="bet_multiple" width="120" />
                    <el-table-column label="游戏输赢" sortable prop="register_num" width="120" />
                    <el-table-column label="游戏投注" sortable prop="first_deposit_num" width="120" />
                    <el-table-column label="福利汇总" sortable prop="register_deposit_rate" width="120" />
                    <el-table-column label="充提差" sortable prop="deposit_num" width="120" />
                    <el-table-column label="游戏类型" sortable prop="deposit_count" width="120" />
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
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
const dateRange = ref<Date | null>(null);
const selectType = ref(0);
const formData = reactive({
    user_id: '',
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
    addExcel(selectExportArr.value, '用户日报表', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {

}

onMounted(() => {
    getLists();
});
</script>


<!-- <style scoped>
.fixed-card {
    position: fixed;
    right: 20px;
    margin-top: 10px;
    width: 280px;
    z-index: 1000;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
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
</style> -->