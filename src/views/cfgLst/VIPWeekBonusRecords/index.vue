<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <!-- <el-form-item class="w-[280px]" label="VIP等级">
                    <el-select class="w-[280px]" v-model="formData" placeholder="VIP等级">
                        <el-option label="VIP1" :value="1" />
                        <el-option label="VIP2" :value="2" />
                        <el-option label="VIP3" :value="3" />
                        <el-option label="VIP4" :value="4" />
                        <el-option label="VIP5" :value="5" />
                        <el-option label="VIP6" :value="6" />
                    </el-select>
                </el-form-item> -->
                <el-form-item label="用户ID" prop="user_id" class="w-[280px]">
                    <el-input v-model='formData.user_id' placeholder="请输入用户ID" clearable />
                </el-form-item>
                <!-- <el-form-item  class="w-[380px]" label="时间">
                    <el-date-picker type="datetimerange" start-placeholder="开始时间" end-placeholder="结束时间"
                        v-model="dateRange" @change="handleDateChange"  :disabledDate="(date:Date) => date > new Date(new Date().setHours(23,59,59,999))">
                        <template #range-separator>
                            <el-icon><arrow-right /></el-icon>
                        </template>
</el-date-picker>
</el-form-item> -->
                <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        搜索
                    </el-button>
                    <el-button type="primary" @click="handleRestParams">
                        重置
                    </el-button>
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
                    <el-button v-perms="['cfgLst:VIPWeekBonusRecords:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button>
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="用户ID" prop="user_id" width="" />
                    <el-table-column label="用户名" prop="user_name" width="" />
                    <el-table-column label="VIP名称" prop="vip_name" width="" />
                    <el-table-column label="VIP等级" prop="level" width="" />
                    <el-table-column label="周编号" prop="week" width="" />
                    <el-table-column label="领取金额" prop="bonus_amount_issue" width="" />
                    <el-table-column label="领取时间" sortable prop="create_time" width="" />
                </el-table>
            </div>
            <div class="flex mt-4 justify-end">
                <pagination v-model="pager" @change="getLists" />
            </div>
        </el-card>
    </div>
</template>

<script lang="ts" setup name="admin">
import { usePaging } from "@/hooks/usePaging";
import { addExcel } from "@/hooks/excel";
import { requestGameManageInfo, cfgListApi } from "@/api/cfgList";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const formData = reactive<requsetDataType[cfgListApi.fcVipWeekGiftFindPage]>({
    user_id: "",//	用户编码
    user_name: "",//	用户名
    merchant_code: "",//	用户名
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(cfgListApi.fcVipWeekGiftFindPage, data),
    params: formData,
    pageSize: 20
});

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.user_id = "";
    formData.user_name = "";
    formData.merchant_code = "";
    getLists();
}


const handleDateChange = (val: [Date, Date] | null) => {
    // if (val) {
    //     formData.start_time = formatDate(val[0]);
    //     formData.end_time = formatDate(val[1]);
    // } else {
    //     formData.start_time = '';
    //     formData.end_time = '';
    // }
};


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
    addExcel(selectExportArr.value, '周领取礼金记录', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    vip_name: "vip名称",
    level: "vip等级",
    user_id: "用户编码",
    user_name: "用户名",
    week: "周编号",
    bonus_amount_issue: "领取金额",
    create_time: "领取时间",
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
