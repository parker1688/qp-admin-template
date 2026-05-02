<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop='merchant_code' label="商户" class="w-[280px]">
                    <el-select v-model="formData.merchant_code" placeholder="商户选择">
                        <el-option v-for="item in fcMerchantVenueLists" :key="item.id" :label="item.merchant_name"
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
                    <el-button type="primary" v-perms="['cfgLst:appLoadingInterface:add']" @click="() => handleAdd(0, {} as any)">
                        新增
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
                <el-table ref="tableRef" :data="pager.lists" >
                    <el-table-column label="商户名" prop="merchant_name" min-width="100" />
                    <!-- <el-table-column label="logo" prop="game_name" width="150">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.img_icon" fit="cover" />
                        </template>
                    </el-table-column>
                    <el-table-column label="banner" prop="game_name" width="150">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.img_icon" fit="cover" />
                        </template>
                    </el-table-column> -->
                    <el-table-column label="底图" prop="screen_img" min-width="150">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.screen_img" fit="cover" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" min-width="280" fixed="right">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" v-perms="['cfgLst:appLoadingInterface:edit']"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" v-perms="['cfgLst:appLoadingInterface:del']"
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
import EditPopup from "./edit.vue";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { toRaw } from 'vue';
import { requestGameManageInfo, cfgListApi } from "@/api/cfgList";
import useUserStore from "@/stores/modules/user";
const fcMerchantVenueLists = computed(() => (useUserStore() as any).merchantLists)
const isInitialized = ref(false);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[cfgListApi.splashScreenFindPage]>({
    merchant_code: ""
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(cfgListApi.splashScreenFindPage, data),
    params: formData
});

const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}
const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.merchant_code = "";
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(cfgListApi.splashScreenDelete, { id: String(id) });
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
    // getLists().then(() => {
    //     isInitialized.value = true;
    // });
});
</script>
