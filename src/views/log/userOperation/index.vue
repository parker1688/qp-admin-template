<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
              <el-form-item label="商户"  class="w-[180px]">
                <el-select placeholder="商馆选择" v-model="formData.merchant_code">
                  <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                             :value="item.merchant_code" />
                </el-select>
              </el-form-item>
              <el-form-item label="用户ID">
                 <el-input class="w-[180px]" v-model="formData.user_name" placeholder="请输入用户名" clearable />
              </el-form-item>
              <el-form-item label="操作人">
                <el-input class="w-[180px]" v-model="formData.user_name" placeholder="请输入用户名" clearable />
              </el-form-item>
              <el-form-item label="菜单查询">
                <el-input class="w-[180px]" v-model="formData.user_name" placeholder="请输入用户名" clearable />
              </el-form-item>
              <el-form-item label="时间">
                 <daterange-picker :shortcuts="shortcuts" class="w-[280px]" v-model:startTime="formData.startAt" v-model:endTime="formData.endAt" />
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
<!--                    <el-button v-perms="['log:alarmMonitoring:down']" type="primary" @click="deriveExport">-->
<!--                        <template #icon>-->
<!--                            <icon name="el-icon-Plus" />-->
<!--                        </template>-->
<!--                        生成EXCEL-->
<!--                    </el-button>-->
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" size="large" @selection-change="handleSelectionChange">
                    <el-table-column type="selection"  />
                    <el-table-column label="一级菜单" prop="user_name" />
                    <el-table-column label="二级菜单" prop="user_name" />
                    <el-table-column label="操作页面" prop="user_name" />
                    <el-table-column label="操作内容" prop="user_name" />
                    <el-table-column label="操作ip" prop="user_name" />
                    <el-table-column label="操作时间" prop="create_time" />
                    <el-table-column label="用户名" prop="user_name" />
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
import * as log from "@/api/log";
import { addExcel } from "@/hooks/excel";
import { formatDate ,shortcuts} from "@/utils/util";
import useUserStore from "@/stores/modules/user";
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const formData = reactive<requsetDataType[log.logApi.logUserLoginFindPage] & { merchant_code: string }>({
    merchant_code: "",
    user_name: "",//	账号
    ip: "",//	IP
    startAt: "",//	IP
    endAt: "",//	IP
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => log.requestGameManageInfo(log.logApi.logUserLoginFindPage, data),
    params: formData
});


const tableRef = ref()
const selectExportArr = ref<any>([])
//选择功能
const handleSelectionChange = (data: responseDataType[log.logApi.logUserLoginFindPage][]) => {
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
    addExcel(selectExportArr.value, '后台登录日志', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {
    user_name: "用户名",
    ip: "IP",
    create_time: "时间",
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.ip = "";
    formData.startAt = "";
    formData.endAt = "";
    formData.user_name = "";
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