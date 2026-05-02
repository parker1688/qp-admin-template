<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label='商户名' class="w-[280px]">
                    <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item class="w-[280px]" label="平台">
                    <el-select v-model="formData" placeholder="VIP等级">
                        <el-option label="H5" :value="1" />
                        <el-option label="PC" :value="2" />
                        <el-option label="IOS" :value="3" />
                        <el-option label="Android" :value="4" />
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
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" size="large" @selection-change="handleSelectionChange">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户名" prop="user_id" width="100" />
                    <el-table-column label="平台名" prop="user_name" width="120" />
                    <el-table-column label="包名" prop="vip_name" width="120" />
                    <el-table-column label="版本号" prop="level" width="120" />
                    <el-table-column label="更新时间" prop="week" width="120" />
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
    params: formData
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
    addExcel(selectExportArr.value, '后台角色管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {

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
    // getLists();
});
</script>
