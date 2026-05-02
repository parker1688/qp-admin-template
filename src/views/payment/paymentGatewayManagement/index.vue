<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item label="代付渠道" class="w-[380px]">
                    <el-select  placeholder="请选择代付渠道名称" v-model="formData.channel_code">
                        <el-option v-for="option in arrayData" :key="option.channel_code" :label="option.channel_name"
                            :value="option.channel_code" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        <template #icon>
                            <el-icon>
                                <Search />
                            </el-icon>
                        </template>
                        搜索
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleRestParams">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        重置
                    </el-button>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="() => handleAdd(0, 0)" v-perms="['payment:paymentGatewayManagement:add']">
                        <template #icon>
                            <el-icon>
                                <RefreshRight />
                            </el-icon>
                        </template>
                        添加
                    </el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card class="mt-4 !border-none" shadow="never">
            <el-space class="ml-[20px]" wrap>
                <el-text class="mt-1 mr-4">共有数据记录 {{ pager.count }}条</el-text>
                <el-button type="primary" @click="getLists">
                    <template #icon>
                        <el-icon>
                            <RefreshRight />
                        </el-icon>
                    </template>
                    刷新
                </el-button>
            </el-space>
            <div class="mt-4">
                <el-table ref="tableRef" :data="pager.lists" >
                    <el-table-column label="代付渠道" prop="channel_name" min-width="180" />
                    <el-table-column label="代付渠道code" prop="channel_code" min-width="180" />
                    <el-table-column label="代付通道名称" prop="payment_name" min-width="180" />
                    <el-table-column label="代付通道code" prop="payment_code" min-width="180" />
                    <el-table-column label="排序号" prop="sort" sortable :sort-method="sortStatus" min-width="100" />
                    <el-table-column label="三方code" prop="third_code" min-width="120" />
                    <el-table-column label="通道状态" prop="status" min-width="100">
                        <template #default="{ row }">
                            <el-switch v-model="row.status" class="ml-2" inline-prompt
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"  v-perms="['payment:paymentGatewayManagement:check']"
                                inactive-text="禁用" @change="handleSwitchChange(row)" :active-value="1"
                                :inactive-value="2" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" min-width="250" fixed="right" align="center" >
                        <template #default="scope">
                            <el-button size="small"  v-perms="['payment:paymentGatewayManagement:edit']" type="primary" @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" v-perms="['payment:paymentGatewayManagement:del']" type="danger" @click="handleDelete(scope.$index, scope.row)">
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

import { paymentManageApi, requestGameManageInfo } from "@/api/payment";
import { usePaging } from "@/hooks/usePaging";
import feedback from "@/utils/feedback";
import { useRouter } from "vue-router";
import EditPopup from "./edit.vue";
const router = useRouter();
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const arrayData = ref<responseDataType[paymentManageApi.fcPayChannelOutFindPage][]>([]);
const showEdit = ref(false);
const isInitialized = ref(false);

const formData = reactive<requsetDataType[paymentManageApi.fcPaymentOutFindPage]>({
    payment_name: "",//	代付通道名称
    payment_code: "",//	代付通道code
    channel_name: "",//	代付渠道名称
    channel_code: "",//	代付渠道code
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(paymentManageApi.fcPaymentOutFindPage, data),
    params: formData
});

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("edit", arrayData.value);
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleAdd = async (index: number, row: number) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", arrayData.value);
}

const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(paymentManageApi.fcPaymentOutDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            paymentManageApi.fcPaymentOutUpdate,
            toRaw(row)
        )
        feedback.msgSuccess("状态更新成功")
        getLists()
    } catch (e) {
        // 失败时回滚状态
        feedback.msgError("状态更新失败")
    }
}



const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.payment_name = "";
    formData.payment_code = "";
    formData.channel_name = "";
    formData.channel_code = "";
    getLists();
}

onMounted(async () => {
    getLists().then((res) => {
        isInitialized.value = true;
    })
    requestGameManageInfo(paymentManageApi.fcPayChannelOutFindPage, {}).then((res) => {
        arrayData.value = res.data;
    })
});

</script>