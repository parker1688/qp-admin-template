<template>
    <div class="main">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item prop="payment_name" label="名称" class="w-[380px]">
                    <el-input  v-model="formData.payment_name" placeholder="请输入名称" clearable />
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
                    <el-button type="primary" @click="handleAdd(1)"  v-perms="['payment:bankCard:add']">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        添加钱包
                    </el-button>
                    <el-button type="primary" @click="handleAdd(2)" v-perms="['payment:bankCard:add']">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        添加支付宝
                    </el-button>
                    <el-button type="primary" @click="handleAdd(3)" v-perms="['payment:bankCard:add']">
                        <template #icon>
                            <icon name="el-icon-Plus" />
                        </template>
                        添加银行卡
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
                <el-table :data="pager.lists" >
                    <el-table-column label="渠道" prop="channel_name" min-width="100" />
                    <el-table-column label="通道/银行卡名称" prop="payment_name" min-width="100" />
                    <el-table-column label="code" prop="payment_code" sortable :sort-method="sortStatus"
                        min-width="100" />
                    <el-table-column label="排序" prop="sort" min-width="100" />
                    <el-table-column label="图标" prop="icon" min-width="180">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.icon" fit="cover" />
                        </template>
                    </el-table-column>
                    <el-table-column label="底图" prop="img" min-width="180">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.img" fit="cover" />
                        </template>
                    </el-table-column>
                    <el-table-column label="状态" prop="status" min-width="100">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt v-perms="['payment:bankCard:check']"
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" min-width="200" fixed="right"  align="center"  >
                        <template #default="scope">
                            <el-button size="small" v-perms="['payment:bankCard:edit']"  type="primary" @click="handleEdit(scope.$index, scope.row)">
                                编辑
                            </el-button>
                            <el-button size="small" v-perms="['payment:bankCard:del']" type="danger" @click="handleDelete(scope.$index, scope.row)">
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
import { PayType } from "@/utils/constant";
import feedback from "@/utils/feedback";
import EditPopup from "./edit.vue";
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const showEdit = ref(false);
const isInitialized = ref(false);

const formData = reactive<requsetDataType[paymentManageApi.fcChannelBankImgFindPage]>({
    payment_name: "",//	通道名称
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(paymentManageApi.fcChannelBankImgFindPage, data),
    params: formData,
});

const sortStatus = (a: any, b: any) => {
    return b.sort - a.sort;
}

const handleEdit = async (index: number, row: any) => {
    showEdit.value = true;
    await nextTick();

    let _index: number = 1;
    switch (row.channel_code) {
        case PayType.Virtual:
            _index = 1;
            break;
        case PayType.AliPay:
            _index = 2;
            break;
        case PayType.Bank:
            _index = 3;
            break;
    }

    editRef.value?.open("edit", _index);
    const rawData = toRaw(row);
    editRef.value?.setFormData(rawData);
}

const handleAdd = async (index: number) => {
    showEdit.value = true;
    await nextTick();
    editRef.value?.open("add", index);
}


const handleDelete = async (index: number, row: any) => {
    await feedback.confirm("确定要删除？");
    await requestGameManageInfo(paymentManageApi.fcChannelBankImgDelete, { id: row.id });
    feedback.msgSuccess("删除成功");
    getLists();
}

const formatChannelType = (_row: any, _column: any, cellValue: number) => {
    switch (cellValue) {
        case 1:
            return '微信';
        case 2:
            return '银行卡';
        case 3:
            return '支付宝';
        case 4:
            return '钱包';
        case 5:
            return '数字人民币';
        case 6:
            return '数字货币';
        default:
            return '未知支付类型';
    }
}



const handleSeach = async () => {
    getLists();
}

const handleRestParams = async () => {
    formData.payment_name = "";
    getLists();
}

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    try {
        await requestGameManageInfo(
            paymentManageApi.fcChannelBankImgUpdate,
            toRaw(row)
        ).then((res) => {
            feedback.msgSuccess("状态更新成功")
            getLists();
        });
    } catch (e) {
        // 失败时回滚状态
        row.status = row.status == 1 ? 1 : 2;
        feedback.msgError("状态更新失败")
    }
}

onMounted(() => {
    getLists().then(() => {
        isInitialized.value = true;
    });
});

</script>