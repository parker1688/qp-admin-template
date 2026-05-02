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
                    <el-button type="primary" v-perms="['cfgLst:AdBannerConfiguration:add']" @click="() => handleAdd(0, {} as any)">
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
                    <el-table-column label="商户名" prop="merchant_code" min-width="100" :formatter="formatShopNameType" />
                    <el-table-column label="广告栏Key" prop="key" min-width="120" />
                    <el-table-column label="广告栏中文名" prop="name" min-width="120" />
                    <el-table-column label="排序" prop="sort" min-width="120" />
                    <!-- <el-table-column label="是否轮播" prop="is_carousel" :formatter="formatStatus"  width="120" /> -->
                    <el-table-column label="状态" prop="status" min-width="180">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['cfgLst:AdBannerConfiguration:edit']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="0" v-model="row.status"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" min-width="280" fixed="right">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" v-perms="['cfgLst:AdBannerConfiguration:edit']"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" v-perms="['cfgLst:AdBannerConfiguration:del']"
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
const formData = reactive<requsetDataType[cfgListApi.adsCarouselFindPage]>({
    merchant_code: ""
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(cfgListApi.adsCarouselFindPage, data),
    params: formData
});

const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantVenueLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const formatStatus = (cellValue: any) => {
    return cellValue.is_carousel == 1 ? '是' : '否';
}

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
    await requestGameManageInfo(cfgListApi.adsCarouselDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            cfgListApi.adsCarouselUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        // 失败时回滚状态
        row.status = row.status == 1 ? 1 : 2;
        feedback.msgError("状态更新失败")
    }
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
    getLists().then(() => {
        isInitialized.value = true;
    });
});
</script>
