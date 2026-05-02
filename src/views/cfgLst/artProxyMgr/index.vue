<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item>
                    <el-select class="w-[280px]" v-model="formData.game_type">
                        <el-option label="全部渠道" value="chess" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-select class="w-[280px]" v-model="formData.game_type">
                        <el-option label="全部通道" value="chess" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        搜索
                    </el-button>
                    <el-button type="primary" @click="handleRestParams">
                        重置
                    </el-button>
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)">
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
                <el-table ref="tableRef" :data="pager.lists" size="large">
                    <el-table-column label="代付渠道" prop="game_type" width="100" :formatter="formatGameType" />
                    <el-table-column label="代付通道" prop="min_bet_amount" width="120" />
                    <el-table-column label="图标" prop="game_name" width="80">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.img_icon" fit="cover" />
                        </template>
                    </el-table-column>
                    <el-table-column label="底图" prop="game_name" width="80">
                        <template #default="scope">
                            <el-image style="width: 100px; height: 100px" :src="scope.row.img_icon" fit="cover" />
                        </template>
                    </el-table-column>
                    <el-table-column label="状态" prop="status" width="180">
                        <template #default="{ row }">
                            <el-switch class="ml-2" inline-prompt
                                style="--el-switch-on-color: #13ce66; --el-switch-off-color: #ff4949" active-text="启用"
                                inactive-text="禁用" :active-value="1" :inactive-value="2" v-model="row.status"
                                @change="handleSwitchChange(row)" />
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="280" fixed="right">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" @click="handleDelete(row.id)">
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
const isInitialized = ref(false);
const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[cfgListApi.fcGameRebateFindPage]>({
    game_type: ""//	游戏类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => new Promise<void>((resolve, reject) => {

    }),
    params: formData
});

const formatGameType = (_row: any, _column: any, cellValue: any) => {
    const gameTypeMap: { [key: string]: string } = {
        "chess": '棋牌',
        "elecgame": '电游',
        "live": '真人',
        "sport": '体育',
        "esport": '电竞',
        "lottery": '彩票',
        "fish": '捕鱼',
    };
    return gameTypeMap[cellValue] || '未知类型';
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
    formData.game_type = "";
    getLists();
}

const handleDelete = async (id: number) => {
    await feedback.confirm("确定要删除？");
    // await requestGameManageInfo(cfgListApi.fcGameRebateDelete, { id: String(id) });
    feedback.msgSuccess("删除成功");
    getLists();
};

const handleSwitchChange = async (row: any) => {
    if (!isInitialized.value) return;
    // try {
    //     await requestGameManageInfo(
    //         paymentManageApi.fcPaymentSumUpdate,
    //         toRaw(row)
    //     )
    //     feedback.msgSuccess("状态更新成功")
    //     getLists()
    // } catch (e) {
    //     // 失败时回滚状态
    //     row.status = row.status == 1 ? 1 : 2;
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
    getLists().then(() => {
        isInitialized.value = true;
    });
});
</script>
