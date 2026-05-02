<template>
    <div class="admin">
        <el-card class="!border-none" shadow="never">
            <el-form class="mb-[-16px]" :model="formData" :inline="true">
                <el-form-item class="w-[280px]" label="游戏类型">
                    <el-select v-model="formData.game_type" placeholder="游戏类型">
                        <el-option label="棋牌" value="chess" />
                        <el-option label="电游" value="elecgame" />
                        <el-option label="真人" value="live" />
                        <el-option label="体育" value="sport" />
                        <el-option label="电竞" value="esport" />
                        <el-option label="彩票" value="lottery" />
                        <el-option label="捕鱼" value="fish" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="handleSeach">
                        搜索
                    </el-button>
                    <el-button type="primary" @click="handleRestParams">
                        重置
                    </el-button>
                    <el-button type="primary" @click="() => handleAdd(0, {} as any)" v-perms="['cfgLst:washCode:add']">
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
                    <el-table-column label="游戏类型" prop="game_type" min-width="100" :formatter="formatGameType" />
                    <el-table-column label="最小流水" prop="min_bet_amount" min-width="120" />
                    <el-table-column label="最大流水" prop="max_bet_amount" min-width="120" />
                    <el-table-column label="返水比(小数)" prop="bonus_rate" min-width="120" />
                    <el-table-column label="操作" min-width="280" fixed="right">
                        <template #default="{ row }">
                            <el-button type="primary" size="small" v-perms="['cfgLst:washCode:edit']"
                                @click="handleEdit(row)">
                                编辑
                            </el-button>
                            <el-button type="danger" size="small" v-perms="['cfgLst:washCode:del']"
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

const showEdit = ref(false);
const editRef = shallowRef<InstanceType<typeof EditPopup>>();
const formData = reactive<requsetDataType[cfgListApi.fcGameRebateFindPage]>({
    game_type: ""//	游戏类型 chess 棋牌, elecgame 电游, live 真人, sport 体育, esport 电竞, lottery 彩票, fish
});

const { pager, getLists } = usePaging({
    fetchFun: (data) => requestGameManageInfo(cfgListApi.fcGameRebateFindPage, data),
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
    await requestGameManageInfo(cfgListApi.fcGameRebateDelete, { id: String(id) });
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
    getLists();
});
</script>
