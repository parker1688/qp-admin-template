<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="类型" prop="bulletin_type" class="w-[280px]">
                    <el-select v-model="formData.bulletin_type">
                        <el-option label="常规" :value="1" />
                        <el-option label="临时维护" :value="2" />
                        <el-option label="节日定时" :value="3" />
                        <el-option label="活动" :value="4" />
                        <el-option label="其他" :value="5" />
                    </el-select>
                </el-form-item>
                <el-form-item label="优先级" prop="" class="w-[280px]">
                    <el-select>
                        <el-option label="高" :value="1" />
                        <el-option label="中" :value="2" />
                        <el-option label="低" :value="3" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商户名称" prop="merchant_code" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">查询</el-button>
                    <el-button type="primary" @click="handleRestParams">重置</el-button>
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)" v-perms="['activity:notice:add']">添加</el-button>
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
                    <el-button v-perms="['activity:notice:down']" type="primary" @click="deriveExport">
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
                    <el-table-column label="公告名称" prop="title" width="" />
                    <el-table-column label="公告内容" prop="content" width="" />
                    <el-table-column label="商户名" prop="merchant_code" :formatter="formatGameType" width="" />
                    <el-table-column label="公告类型" prop="bulletin_type" :formatter="formatActivityType" width="" />
                    <!-- <el-table-column label="开始时间" prop="start_time" width="180" />
                    <el-table-column label="结束时间" prop="end_time" width="180" /> -->
                    <el-table-column label="排序号" prop="sort" width="" align="center" />
                    <!-- <el-table-column label="状态" prop="is_display" width="120" :formatter="formatDisplayStatus" /> -->
                    <el-table-column label="状态" prop="is_display" width="" align="center">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['activity:notice:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="显示"
                                inactive-text="隐藏" :active-value="1" :inactive-value="2" v-model="row.is_display"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="200" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" v-perms="['activity:notice:edit']" size="small"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" v-perms="['activity:notice:del']" size="small"
                                @click="handleDelete(row.id)">
                                删除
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
import { requestGameManageInfo, activityApi } from "@/api/activity";
import * as gameManage from "@/api/gameManage";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
const isInitialized = ref(false);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = ref<responseDataType[gameManage.gameManageApi.fcMerchantFindPage][]>([])

const formData = reactive<requsetDataType[activityApi.fcBulletinFindPage]>({
    bulletin_type: undefined,//	公告类型 1:常规 2:临时维护 3:节日定时 4:活动 5: 其它
    merchant_code: "",//	商户code
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(activityApi.fcBulletinFindPage, data),
    params: formData
});

const getFcMerchantLists = async () => {
    const res = await gameManage.requestGameManageInfo(gameManage.gameManageApi.fcMerchantFindPage, {
        current: 1,
        pageSize: 500
    })
    fcMerchantLists.value = res?.data || []
}


const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            activityApi.fcBulletinUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        // 失败时回滚状态
        feedback.msgError("状态更新失败")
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
    addExcel(selectExportArr.value, '后台角色管理', titleArr, 'sheetName')
    tableRef.value.clearSelection()//清除缓存
}

const nameWithKey: Record<string, string> = {

}

const formatGameType = (cellValue: any) => {
    const merchant = fcMerchantLists.value.find((item:any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : cellValue.merchant_code;
}
const formatActivityType = (cellValue: any) => {
    const activityTypes: { [key: number]: string } = {
        1: '常规',
        2: '临时维护',
        3: '节日定时',
        4: '活动',
        5: '其它'
    };
    return activityTypes[cellValue.bulletin_type] || '';
}

const formatDisplayStatus = (cellValue: any) => {
    return cellValue.is_display == 1 ? '显示' : '不显示';
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleSeach = async () => {
    getLists();
}
const handleRestParams = async () => {
    formData.bulletin_type = undefined;
    formData.merchant_code = "";
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(activityApi.fcBulletinDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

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
    getFcMerchantLists()
    getLists().then(() => {
        isInitialized.value = true;
    });
});
</script>

<style scoped>
.button-group-spacing {
    margin-left: 26px;
    /* 设置间距 */
}
</style>