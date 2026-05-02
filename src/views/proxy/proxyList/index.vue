<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form ref="formRef" class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="商户名称" class="w-[280px]">
                    <el-select placeholder="商户选择" v-model="formData.merchant_code">
                        <el-option v-for="item in fcMerchantLists" :key="item.id" :label="item.merchant_name"
                            :value="item.merchant_code" />
                    </el-select>
                </el-form-item>
                <el-form-item label="推广ID" prop="invite_code" class="w-[280px]">
                    <el-input v-model='formData.invite_code' placeholder='推广ID' clearable />
                </el-form-item>
                <el-form-item>
                    <div class="button-group-spacing">
                        <el-button type="primary" @click="handleSeach">查询</el-button>
                        <el-button type="primary" @click="handleRestParams">重置</el-button>
                        <el-button type="primary" @click="() => handleAdd(0, {})" v-perms="['proxy:proxyList:add']">新增</el-button>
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
                <el-table ref="tableRef" :data="pager.lists"  @selection-change="">
                    <el-table-column label="商户名" width="" prop="merchant_name" />
                    <el-table-column label="推广ID" width="" prop="invite_code" />
                    <el-table-column label="创建人" width="" prop="update_by" />
                    <el-table-column label="创建时间" width="" prop="create_time" />
                    <el-table-column label="开启状态" width="" prop="status">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['proxy:proxyList:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchState(row)" />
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
import * as gameManage from "@/api/gameManage";
import { formatDate } from '@/utils/util'
import { requestGameManageInfo, proxyApi } from "@/api/proxy";
import { USER_KEY } from "@/enums/cacheEnums";
import cache from "@/utils/cache";
import useUserStore from "@/stores/modules/user";
const dateRange = ref<[Date | null, Date | null]>([null, null]);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const fcMerchantLists = computed(() => (useUserStore() as any).merchantLists)
const isInitialized = ref(false);

const formData = reactive<requsetDataType[proxyApi.fcAgentFindPage]>({
    merchant_code: "",//	包网商户code
    status: undefined,//	状态 1:开启 2: 关闭
    invite_code: undefined//	推广码
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(proxyApi.fcAgentFindPage, data),
    params: formData
});


const handleAdd = async (_index: number, _row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", fcMerchantLists.value);
}

const handleEdit = async (row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", fcMerchantLists.value);
    const data = toRaw(row);
    editRef.value?.setFormData(data);
}

const handleSwitchState = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        isInitialized.value = false;
        await requestGameManageInfo(proxyApi.fcAgentUpdate, toRaw(row)).then(() => {
            feedback.msgSuccess("状态更新成功")
            getLists().then(() => {
                isInitialized.value = true;
            });
        })
    } catch (e) {
        // 失败时回滚状态
        row.status = row.status == 1 ? 1 : 2;
        feedback.msgError("状态更新失败")
    }
}

const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    dateRange.value = [null, null];
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(proxyApi.fcAgentDelete, { id: String(id) });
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
