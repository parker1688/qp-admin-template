<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="跑马灯状态" prop="status" class="w-[280px]">
                    <el-select v-model="formData.status">
                        <el-option label="开启" :value="1" />
                        <el-option label="关闭" :value="2" />
                    </el-select>
                </el-form-item>
                <el-form-item label="商户名称" prop="merchant_name" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                        <el-button type="primary" @click="handleAdd" v-perms="['gameManage:ticker:add']">添加</el-button>
                    </div>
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
                <el-table ref="tableRef" :data="pager.lists" @selection-change="">
                    <el-table-column type="selection" width="55" />
                    <el-table-column label="商户名称" prop="merchant_code" :formatter="formatShopNameType" width="120" />
                    <el-table-column label="消息内容" prop="content" width="" />
                    <el-table-column label="喊话频率" prop="frequency" width="">
                        <template #default="{ row }">
                            {{ row.frequency }}s
                        </template>
                    </el-table-column>
                    <!-- <el-table-column label="修改时间" prop="" width="120" /> -->
                    <el-table-column label="状态" prop="status" width="">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['gameManage:ticker:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <!-- <el-table-column label="创建时间" prop="" width="120" /> -->
                    <el-table-column label="操作" width="280" fixed="right" align="center">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" v-perms="['gameManage:ticker:edit']"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" v-perms="['gameManage:ticker:del']"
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
import { requestGameManageInfo, gameManageApi } from "@/api/gameManage"
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const isInitialized = ref(false);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)

const formData = reactive<requsetDataType[gameManageApi.fcSiteNotifyMarqueeFindPage]>({
    merchant_code: "",//	包网商户code
    status: undefined,//	状态 1:开启 2: 关闭
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(gameManageApi.fcSiteNotifyMarqueeFindPage, data),
    params: formData
});


const formatShopNameType = (cellValue: any) => {
    const merchant = fcMerchantLists.value.find((item: any) => item.merchant_code == cellValue.merchant_code);
    return merchant ? merchant.merchant_name : '';
}

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            gameManageApi.fcSiteNotifyMarqueeUpdate,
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


const handleAdd = async () => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add");
}

const handleSeach = async () => {
    getLists();
}

const handleEdit = async (data: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit");
    const rawData = toRaw(data);
    editRef.value?.setFormData(rawData);
};

const handleRestParams = async () => {
    formData.merchant_code = "";
    formData.status = undefined;
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(gameManageApi.fcSiteNotifyMarqueeDelete, { id: String(id) });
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
    getLists().then(() => {
        isInitialized.value = true;
    });
});
</script>
