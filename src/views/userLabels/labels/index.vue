<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]" label="商户选择">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.merchant_code" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="seachInfo">查询</el-button>
                    <el-button @click="handleRestParams">重置</el-button>
                    <el-button @click="() => handleAdd(0, {} as any)">添加</el-button>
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
                    <!-- <el-button v-perms="['userManage:userDdetails:down']" type="primary" @click="deriveExport">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        生成EXCEL
                    </el-button> -->
                </div>
            </div>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" style="width: 100%" @selection-change="">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="标签名称" prop="merchant_code" min-width="150" />
                    <el-table-column label="用户数量" prop="id" min-width="150" />
                    <el-table-column label="创建日期" prop="user_id" min-width="150" />
                    <el-table-column label="更新日期" prop="user_name" min-width="150" />
                    <el-table-column label="状态" prop="is_display" min-width="100" align="center">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['activity:notice:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="显示"
                                inactive-text="隐藏" :active-value="1" :inactive-value="2" v-model="row.is_display"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                     <el-table-column label="操作" min-width="200" fixed="right" align="center">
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

<script lang="ts" setup name="user">
import { userFcTranscation } from "@/api/user";
import { addExcel } from "@/hooks/excel";
import { usePaging } from "@/hooks/usePaging";
import { formatDate } from "@/utils/util";
import useUserStore from "@/stores/modules/user";
import EditPopup from "./edit.vue";
import { financeApi, requestGameManageInfo } from "@/api/finance";
import feedback from "@/utils/feedback";
const isInitialized = ref(false);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();

const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

const dateRange = ref<[Date | null, Date | null]>([null, null]);
// 表单数据 查询条件
const formData = reactive<any>({
  
});


const { pager, getLists, resetPage } = usePaging({
    fetchFun: (data) => new  Promise((resolve) => {
}),
    params: formData
});

const seachInfo = async () => {
    getLists();
}


const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}


const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    // await requestGameManageInfo(activityApi.fcBulletinDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};



const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}


const handleRestParams = async () => {
    getLists();
}



const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    // try {
    //     await requestGameManageInfo(
    //         activityApi.fcBulletinUpdate,
    //         toRaw(row)
    //     )
    //     feedback.msgSuccess("状态更新成功")
    //     getLists()
    // } catch (e) {
    //     // 失败时回滚状态
    //     feedback.msgError("状态更新失败")
    // }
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
        isInitialized.value = true;
});

defineExpose({
})
</script>

<style scoped>

</style>